import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";

// specialized check for Vite or Standard process environments
const getApiKey = () => {
  // @ts-ignore
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    // @ts-ignore
    return import.meta.env.VITE_API_KEY;
  }
  if (typeof process !== 'undefined' && process.env) {
    return process.env.API_KEY;
  }
  return '';
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

// --- Audio Helper Functions ---

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function createBlob(data: Float32Array): { data: string; mimeType: string } {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      int16[i] = data[i] * 32768;
    }
    return {
      data: encode(new Uint8Array(int16.buffer)),
      mimeType: 'audio/pcm;rate=16000',
    };
}

// --- Live API State ---
let inputContext: AudioContext | null = null;
let outputContext: AudioContext | null = null;
let inputProcessor: ScriptProcessorNode | null = null;
let inputSource: MediaStreamAudioSourceNode | null = null;
let stream: MediaStream | null = null;
let nextStartTime = 0;
let sources = new Set<AudioBufferSourceNode>();
let outputAnalyser: AnalyserNode | null = null;
let sessionActive = false;

// --- Service Methods ---

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

/**
 * Sends a message to the Gemini 3.0 Pro chat model (Text Chat).
 */
export const sendMessageToGemini = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: "You are Aria, an advanced AI receptionist. You are helpful, professional, and efficient. You represent the Aria product, which automates calls, appointments, and CRM updates. Keep responses concise and conversational, suitable for a chat interface.",
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I'm sorry, I didn't catch that.";
  } catch (error) {
    console.error("Error in chat:", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
};

/**
 * Generates speech from text using Gemini 2.5 Flash TTS and plays it (Standard TTS).
 */
export const speakText = async (text: string, onStart?: () => void, onEnd?: () => void): Promise<void> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (!base64Audio) {
      if (onEnd) onEnd();
      return;
    }

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const audioContext = new AudioContextClass({ sampleRate: 24000 });
    
    if (audioContext.state === 'suspended') {
        await audioContext.resume();
    }

    const audioBytes = decode(base64Audio);
    const audioBuffer = await decodeAudioData(audioBytes, audioContext, 24000, 1);
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    
    source.onended = () => {
        if (onEnd) onEnd();
    };

    if (onStart) onStart();
    source.start();

  } catch (error) {
    console.error("Error generating speech:", error);
    if (onEnd) onEnd();
  }
};

/**
 * Starts a Live API session for real-time conversation.
 * @param onVolumeCallback Callback to receive volume levels (0-100) for visualization
 */
export const startLiveSession = async (onVolumeCallback: (volume: number) => void) => {
    // Reset state
    nextStartTime = 0;
    sources.clear();
    sessionActive = true;

    // 1. Setup Audio Contexts
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    inputContext = new AudioContextClass({ sampleRate: 16000 });
    outputContext = new AudioContextClass({ sampleRate: 24000 });
    
    if (outputContext) {
        outputAnalyser = outputContext.createAnalyser();
        outputAnalyser.fftSize = 256;
        outputAnalyser.connect(outputContext.destination);
    }

    // 2. Setup Microphone
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    // 3. Connect to Live API
    const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
            },
            systemInstruction: "You are Aria, a friendly and professional AI receptionist. You are speaking with a potential customer on the phone. Briefly introduce yourself and ask how you can help them today. Keep your responses short, natural, and helpful.",
        },
        callbacks: {
            onopen: () => {
                console.log("Live session connected");
                // Start streaming input
                if (!inputContext || !stream) return;
                
                inputSource = inputContext.createMediaStreamSource(stream);
                inputProcessor = inputContext.createScriptProcessor(4096, 1, 1);
                
                inputProcessor.onaudioprocess = (e) => {
                    if (!sessionActive) return;
                    const inputData = e.inputBuffer.getChannelData(0);
                    const pcmBlob = createBlob(inputData);
                    sessionPromise.then((session) => {
                        session.sendRealtimeInput({ media: pcmBlob });
                    });
                };
                
                inputSource.connect(inputProcessor);
                inputProcessor.connect(inputContext.destination);
            },
            onmessage: async (message: LiveServerMessage) => {
                if (!sessionActive || !outputContext || !outputAnalyser) return;

                const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
                if (base64Audio) {
                    nextStartTime = Math.max(nextStartTime, outputContext.currentTime);
                    
                    const audioBuffer = await decodeAudioData(
                        decode(base64Audio),
                        outputContext,
                        24000,
                        1
                    );

                    const source = outputContext.createBufferSource();
                    source.buffer = audioBuffer;
                    source.connect(outputAnalyser); // Connect to analyser for visualization
                    
                    source.addEventListener('ended', () => {
                        sources.delete(source);
                    });

                    source.start(nextStartTime);
                    nextStartTime += audioBuffer.duration;
                    sources.add(source);
                }

                if (message.serverContent?.interrupted) {
                    sources.forEach(s => s.stop());
                    sources.clear();
                    nextStartTime = 0;
                }
            },
            onclose: () => {
                console.log("Live session closed");
            },
            onerror: (err) => {
                console.error("Live session error:", err);
            }
        }
    });

    // 4. Start Visualization Loop
    const updateVolume = () => {
        if (!sessionActive) return;
        
        if (outputAnalyser) {
            const dataArray = new Uint8Array(outputAnalyser.frequencyBinCount);
            outputAnalyser.getByteFrequencyData(dataArray);
            
            // Calculate average volume
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
                sum += dataArray[i];
            }
            const average = sum / dataArray.length;
            onVolumeCallback(average); // 0-255 typically
        }
        
        requestAnimationFrame(updateVolume);
    };
    updateVolume();
};

export const stopLiveSession = () => {
    sessionActive = false;
    
    // Stop mic stream
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
    
    // Disconnect audio nodes
    if (inputSource) inputSource.disconnect();
    if (inputProcessor) inputProcessor.disconnect();
    if (inputContext) inputContext.close();
    
    // Stop playback
    sources.forEach(s => s.stop());
    sources.clear();
    
    if (outputContext) outputContext.close();

    // Reset variables
    inputContext = null;
    outputContext = null;
    inputProcessor = null;
    inputSource = null;
    outputAnalyser = null;
};
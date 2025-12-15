// ElevenLabs Conversational AI Service

// REPLACE THIS WITH YOUR AGENT ID
const AGENT_ID = 'YOUR_ELEVEN_LABS_AGENT_ID'; 

let socket: WebSocket | null = null;
let audioContext: AudioContext | null = null;
let mediaStream: MediaStream | null = null;
let inputProcessor: ScriptProcessorNode | null = null;
let inputSource: MediaStreamAudioSourceNode | null = null;
let audioQueue: string[] = [];
let isPlaying = false;

// Callback for volume visualization
let onVolumeChange: ((volume: number) => void) | null = null;

export const startElevenLabsSession = async (volumeCallback: (vol: number) => void) => {
  if (socket) return;
  
  onVolumeChange = volumeCallback;

  try {
    // 1. Get Microphone Access
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });

    // 2. Setup Audio Context for recording
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioContext = new AudioContextClass({ sampleRate: 16000 }); // ElevenLabs prefers 16k

    // 3. Connect to WebSocket
    // Note: For production, you might want to proxy this through a backend to hide logic, 
    // but ElevenLabs public agents are designed to work client-side if configured to "Allow Public Access".
    const wsUrl = `wss://api.elevenlabs.io/v1/convai/conversation?agent_id=${AGENT_ID}`;
    socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log('Connected to ElevenLabs');
      
      // Send initial configuration if needed, or just start streaming audio
      // Start recording immediately upon connection
      startRecording();
    };

    socket.onmessage = async (event) => {
      const message = JSON.parse(event.data);

      if (message.type === 'audio') {
        // Queue the audio chunk for playback
        handleAudioOutput(message.audio_event?.audio_base_64);
      } else if (message.type === 'user_transcript') {
        console.log('User:', message.user_transcription_event?.user_transcription);
      } else if (message.type === 'agent_response') {
        console.log('Agent:', message.agent_response_event?.agent_response);
      }
    };

    socket.onerror = (error) => {
      console.error('ElevenLabs Socket Error:', error);
    };

    socket.onclose = () => {
      console.log('ElevenLabs Disconnected');
      stopElevenLabsSession();
    };

  } catch (err) {
    console.error('Failed to start ElevenLabs session:', err);
    stopElevenLabsSession();
  }
};

const startRecording = () => {
  if (!audioContext || !mediaStream || !socket) return;

  inputSource = audioContext.createMediaStreamSource(mediaStream);
  // Buffer size 4096 gives a good balance of latency and performance
  inputProcessor = audioContext.createScriptProcessor(4096, 1, 1);

  inputProcessor.onaudioprocess = (event) => {
    if (socket?.readyState !== WebSocket.OPEN) return;

    const inputData = event.inputBuffer.getChannelData(0);
    
    // Calculate volume for visualization
    let sum = 0;
    for (let i = 0; i < inputData.length; i++) {
        sum += Math.abs(inputData[i]);
    }
    const avg = sum / inputData.length;
    // Normalize roughly to 0-100
    if (onVolumeChange) onVolumeChange(Math.min(100, avg * 5000));

    // Convert Float32 to Base64 PCM (Linear16) for ElevenLabs
    const base64Audio = float32ToBase64(inputData);
    
    socket.send(JSON.stringify({
      user_audio_chunk: base64Audio
    }));
  };

  inputSource.connect(inputProcessor);
  inputProcessor.connect(audioContext.destination);
};

// Helper to handle incoming audio queue
const handleAudioOutput = async (base64Audio: string) => {
  if (!base64Audio) return;
  audioQueue.push(base64Audio);
  if (!isPlaying) {
    playNextChunk();
  }
};

const playNextChunk = async () => {
  if (audioQueue.length === 0) {
    isPlaying = false;
    return;
  }

  isPlaying = true;
  const chunk = audioQueue.shift();
  if (!chunk || !audioContext) {
      isPlaying = false;
      return;
  }

  try {
    const audioData = atob(chunk);
    const arrayBuffer = new ArrayBuffer(audioData.length);
    const view = new Uint8Array(arrayBuffer);
    for (let i = 0; i < audioData.length; i++) {
      view[i] = audioData.charCodeAt(i);
    }
    
    // ElevenLabs sends MP3 by default via websocket usually, but let's try decoding
    // If your agent is configured for PCM, this might need adjustment.
    // Assuming MP3 output from standard ElevenLabs WS.
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
    
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    
    source.onended = () => {
      playNextChunk();
    };
    
    source.start();
    
    // Animate volume during output playback (fake it based on duration or analyze it)
    // For simplicity, we just let the input visualizer handle "active" state or 
    // we could add an analyser node here.
  } catch (e) {
    console.error("Error decoding audio chunk", e);
    isPlaying = false;
    playNextChunk();
  }
};

export const stopElevenLabsSession = () => {
  if (socket) {
    socket.close();
    socket = null;
  }
  
  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop());
    mediaStream = null;
  }

  if (inputSource) {
    inputSource.disconnect();
    inputSource = null;
  }

  if (inputProcessor) {
    inputProcessor.disconnect();
    inputProcessor = null;
  }

  if (audioContext) {
    audioContext.close();
    audioContext = null;
  }

  audioQueue = [];
  isPlaying = false;
  if (onVolumeChange) onVolumeChange(0);
};

// --- Utils ---

function float32ToBase64(float32Array: Float32Array) {
    const int16Array = new Int16Array(float32Array.length);
    for (let i = 0; i < float32Array.length; i++) {
        let s = Math.max(-1, Math.min(1, float32Array[i]));
        int16Array[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    
    let binary = '';
    const bytes = new Uint8Array(int16Array.buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}
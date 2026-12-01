import { useEffect, useRef, useState } from "react";

export default function Recorder({
  isRecording = false,
  onStop,
  onRecordingComplete, // ({ audioBlob, audioUrl, transcript, duration })
  maxDurationSeconds = 120,
}) {
  const [hasPermission, setHasPermission] = useState(null); // null, true, false
  const [errorMessage, setErrorMessage] = useState("");
  const [transcript, setTranscript] = useState("");
  const [audioLevel, setAudioLevel] = useState(20);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);
  const recognitionRef = useRef(null);
  const animFrameRef = useRef(null);
  const audioContextRef = useRef(null);

  // Initialize recording when isRecording turns true
  useEffect(() => {
    let isCancelled = false;

    async function startRecording() {
      try {
        setErrorMessage("");
        audioChunksRef.current = [];

        // 1. Request microphone stream
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });

        if (isCancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        setHasPermission(true);

        // 2. Audio level meter (for visual equalizer animation)
        try {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (AudioContext) {
            const audioCtx = new AudioContext();
            audioContextRef.current = audioCtx;
            const source = audioCtx.createMediaStreamSource(stream);
            const analyser = audioCtx.createAnalyser();
            analyser.fftSize = 64;
            source.connect(analyser);
            const dataArray = new Uint8Array(analyser.frequencyBinCount);

            const checkAudioLevel = () => {
              if (!analyser) return;
              analyser.getByteFrequencyData(dataArray);
              let sum = 0;
              for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
              const avg = sum / dataArray.length;
              setAudioLevel(Math.min(95, Math.max(15, avg * 1.5)));
              animFrameRef.current = requestAnimationFrame(checkAudioLevel);
            };
            checkAudioLevel();
          }
        } catch (e) {
          console.warn("AudioContext visualization failed:", e);
        }

        // 3. MediaRecorder
        const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")
          ? "audio/ogg;codecs=opus"
          : "";

        const options = mimeType ? { mimeType } : undefined;
        const mediaRecorder = new MediaRecorder(stream, options);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const mime = mediaRecorder.mimeType || "audio/webm";
          const blob = new Blob(audioChunksRef.current, { type: mime });
          const url = URL.createObjectURL(blob);
          onRecordingComplete?.({
            audioBlob: blob,
            audioUrl: url,
            transcript: transcriptRef.current,
          });
        };

        mediaRecorder.start(250); // collect in 250ms chunks

        // 4. Speech Recognition for live transcript
        startSpeechRecognition();
      } catch (err) {
        console.error("Mic access or recorder error:", err);
        setHasPermission(false);
        setErrorMessage(
          err.name === "NotAllowedError" || err.name === "PermissionDeniedError"
            ? "Microphone access was denied. Please allow microphone permissions in your browser to record your answer."
            : "Could not initialize audio recording on this browser."
        );
      }
    }

    if (isRecording) {
      startRecording();
    } else {
      cleanupRecorder();
    }

    return () => {
      isCancelled = true;
      cleanupRecorder();
    };
  }, [isRecording]);

  const transcriptRef = useRef("");
  const updateTranscript = (val) => {
    transcriptRef.current = val;
    setTranscript(val);
  };

  const startSpeechRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        let accumulated = "";
        for (let i = 0; i < event.results.length; i++) {
          accumulated += event.results[i][0].transcript + " ";
        }
        updateTranscript(accumulated.trim());
      };

      recognition.onerror = (e) => {
        console.warn("Speech recognition error:", e);
      };

      recognition.start();
      recognitionRef.current = recognition;
    } catch (e) {
      console.warn("Speech recognition start failed:", e);
    }
  };

  const cleanupRecorder = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close().catch(() => {});
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      try {
        mediaRecorderRef.current.stop();
      } catch {}
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* Recording Status Pill & Equalizer */}
      <div className="flex flex-col items-center gap-3">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#778CA5]/40 bg-[#0D1117] px-4 py-1.5 shadow-md">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F3E8B5] opacity-75"></span>
            <span className="relative inline-flex h-3 w-3 rounded-full bg-[#F3E8B5]"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-[#F3E8B5]">
            Live Microphone Recording
          </span>
        </div>

        {/* Dynamic Voice Bars */}
        <div className="flex items-center justify-center gap-1.5 h-12 py-2">
          {[0.6, 0.9, 1.2, 0.8, 1.4, 1.0, 0.7].map((scale, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-[#F3E8B5] transition-all duration-150"
              style={{
                height: `${Math.max(8, Math.min(42, audioLevel * scale))}px`,
                opacity: 0.4 + (audioLevel / 100) * 0.6,
                boxShadow: "0 0 8px rgba(243,232,181,0.4)"
              }}
            />
          ))}
        </div>
      </div>

      {/* Permission or Error Warning */}
      {errorMessage && (
        <div className="mt-4 w-full rounded-2xl border border-red-500/40 bg-red-950/40 p-4 text-center text-xs text-red-200">
          {errorMessage}
        </div>
      )}

      {/* Live Transcript / Response Input on Elevated Card */}
      <div className="mt-6 w-full text-left">
        <div className="mb-2 flex items-center justify-between">
          <label className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
            Spoken Transcript (Live Capture)
          </label>
          <span className="text-xs text-[#9DB0C6]">
            {transcript.split(/\s+/).filter(Boolean).length} words
          </span>
        </div>
        <textarea
          value={transcript}
          onChange={(e) => updateTranscript(e.target.value)}
          placeholder="Your speech is being transcribed live here. You can also type or edit directly..."
          className="min-h-[140px] w-full resize-none rounded-2xl border border-[#778CA5]/30 bg-[#0D1117] p-4 text-sm leading-6 text-[#F3E8B5] outline-none placeholder:text-[#9DB0C6]/50 focus:border-[#778CA5] focus:ring-1 focus:ring-[#778CA5] shadow-inner"
        />
      </div>

      {/* Manual Stop / Finish Early Button */}
      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center gap-2 rounded-full bg-[#778CA5] px-8 py-3.5 text-sm font-bold text-[#F3E8B5] shadow-[0_8px_24px_rgba(119,140,165,0.3)] transition hover:-translate-y-0.5 hover:bg-[#8da2bd] active:translate-y-0 border border-[#9DB0C6]/30"
        >
          <span>Finish & Evaluate Response</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}

import { useState, useRef } from "react";
import { Mic, Square, Volume2, AlertTriangle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const GEMINI_TEXT_URL =
  "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=" +
  GEMINI_API_KEY;

/* ✅ SpeechRecognition types */
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const VoiceAI = () => {
  const navigate = useNavigate();

  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  // 🔥 STRESS DETECTION
  const detectStress = (text: string) => {
    const t = text.toLowerCase();

    if (t.includes("stress") || t.includes("anxious")) return 60;
    if (t.includes("sad") || t.includes("lonely")) return 70;
    if (t.includes("tired") || t.includes("overwhelmed")) return 50;
    if (t.includes("happy") || t.includes("good")) return 10;

    return 30;
  };

  const startRecording = () => {
    setError(null);

    const SpeechRecognitionClass =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setError("Voice recognition not supported.");
      return;
    }

    const recognition = new SpeechRecognitionClass();
    recognitionRef.current = recognition;

    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onresult = async (event: any) => {
      const text = event.results[0][0].transcript;

      setTranscript(text);
      setRecording(false);

      await getAIReply(text);
    };

    recognition.onerror = (event: any) => {
      setRecording(false);
      setError("Voice error. Try again.");
    };

    recognition.onend = () => setRecording(false);

    recognition.start();
    setRecording(true);
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  const speak = (text: string) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    speechSynthesis.speak(utter);
  };

  // 🔥 AI + SAVE DATA
  const getAIReply = async (userText: string) => {
    if (!userText) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(GEMINI_TEXT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text:
                    "You are a caring mental wellness friend. User said: " +
                    userText +
                    ". Respond in a warm, short way."
                }
              ]
            }
          ]
        })
      });

      const data = await res.json();

      const reply =
        data?.candidates?.[0]?.content?.parts
          ?.map((p: any) => p.text)
          .join(" ") || "I'm here for you 💜";

      setAiReply(reply);

      // 🔥 DETECT STRESS
      const stressValue = detectStress(userText);

      const { data: userData } = await supabase.auth.getUser();

      if (userData.user) {
        // ✅ SAVE CHAT
        await supabase.from("chats").insert([
          {
            user_id: userData.user.id,
            role: "user",
            message: userText
          },
          {
            user_id: userData.user.id,
            role: "ai",
            message: reply
          }
        ]);

        // 🔥 SAVE STRESS
        await supabase.from("stress_logs").insert([
          {
            source: "voice",
            stress: stressValue
          }
        ]);
      }

    } catch {
      setError("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 flex flex-col items-center justify-center relative p-6">

      {/* BACK */}
      <button
        onClick={() => navigate("/menu")}
        className="absolute top-6 left-6 flex items-center gap-2"
      >
        <ArrowLeft size={20} /> Back
      </button>

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-purple-700 mb-2">
        Talk it Out 🎙️
      </h1>

      <p className="text-gray-600 mb-6 text-center">
        Speak freely — StressMate listens with empathy.
      </p>

      {/* ERROR */}
      {error && (
        <div className="mb-4 bg-red-100 text-red-700 px-4 py-2 rounded-lg flex gap-2">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* MIC */}
      <button
        onClick={recording ? stopRecording : startRecording}
        className={`p-8 rounded-full shadow-xl ${
          recording ? "bg-red-500" : "bg-purple-600"
        }`}
      >
        {recording ? (
          <Square size={40} className="text-white" />
        ) : (
          <Mic size={40} className="text-white" />
        )}
      </button>

      <p className="mt-3 text-purple-700">
        {recording ? "Listening..." : "Tap to speak"}
      </p>

      {/* TRANSCRIPT */}
      {transcript && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow w-full max-w-md">
          <h2 className="font-semibold text-purple-700">You said:</h2>
          <p>{transcript}</p>
        </div>
      )}

      {/* AI RESPONSE */}
      {aiReply && (
        <div className="mt-4 bg-purple-50 p-4 rounded-xl shadow w-full max-w-md">
          <h2 className="font-semibold text-purple-700">StressMate:</h2>
          <p>{aiReply}</p>

          <button
            onClick={() => speak(aiReply)}
            className="mt-3 bg-purple-600 text-white px-3 py-1 rounded-lg flex items-center gap-2"
          >
            <Volume2 size={18} /> Speak
          </button>
        </div>
      )}

      {loading && <p className="mt-4 animate-pulse">Processing...</p>}
    </div>
  );
};

export default VoiceAI;
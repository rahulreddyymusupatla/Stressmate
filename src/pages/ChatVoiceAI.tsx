import { useState, useRef, useEffect } from "react";
import { Send, Mic } from "lucide-react";

// ✅ API KEY
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// ✅ FINAL WORKING MODEL + ENDPOINT
const API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" +
  API_KEY;

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function ChatVoiceAI() {

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const lastRequestTime = useRef(0);

  // auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // -----------------------------
  // SEND MESSAGE
  // -----------------------------
  const sendMessage = async (text: string) => {

    if (!text.trim() || loading) return;

    const now = Date.now();
    if (now - lastRequestTime.current < 1200) return;

    lastRequestTime.current = now;

    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text }],
            },
          ],
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        console.log("API ERROR:", err);
        throw new Error(err.error?.message);
      }

      const data = await res.json();

      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text;

      setMessages(prev => [
        ...prev,
        {
          role: "ai",
          text: reply || "I'm here for you 💜",
        },
      ]);

    } catch (error) {

      console.log("Error:", error);

      setMessages(prev => [
        ...prev,
        {
          role: "ai",
          text:
            "⚠️ AI is temporarily unavailable. Please try again.",
        },
      ]);
    }

    setLoading(false);
  };

  // -----------------------------
  // VOICE INPUT
  // -----------------------------
  const startVoice = () => {

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Use Chrome for voice support");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (e: any) => {
      const speech = e.results[0][0].transcript;
      sendMessage(speech);
    };

    recognition.onerror = (e: any) => {
      console.log("Voice error:", e.error);
    };

    recognitionRef.current = recognition;
  };

  return (
    <div className="flex h-screen bg-purple-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-white border-r p-4 overflow-y-auto">
        <h2 className="font-bold text-purple-600 mb-4">
          Chat History
        </h2>

        {messages
          .filter(m => m.role === "user")
          .map((m, i) => (
            <div key={i} className="p-2 bg-purple-50 rounded mb-2 text-sm">
              {m.text.slice(0, 30)}...
            </div>
          ))}
      </div>

      {/* CHAT AREA */}
      <div className="flex flex-col flex-1">

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              <h2 className="text-2xl font-semibold mb-2">
                AI Wellness Assistant 🤖
              </h2>
              <p>Talk freely. I'm here for you 💜</p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`max-w-xl p-3 rounded-lg ${
                msg.role === "user"
                  ? "bg-gradient-to-r from-purple-600 to-purple-500 text-white ml-auto"
                  : "bg-white border"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="text-gray-500 text-sm">
              AI is typing...
            </div>
          )}

          <div ref={messagesEndRef}></div>
        </div>

        {/* INPUT */}
        <div className="p-4 border-t bg-white flex gap-3">

          <input
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage(input);
            }}
          />

          <button
            onClick={() => sendMessage(input)}
            className="bg-purple-600 hover:bg-purple-700 text-white p-3 rounded-lg"
          >
            <Send size={18} />
          </button>

          <button
            onClick={startVoice}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
          >
            <Mic size={18} />
          </button>

        </div>
      </div>
    </div>
  );
}
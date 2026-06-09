import { useEffect, useState, useRef } from "react";
import { supabase } from "@/integrations/supabase";
import { ArrowUpCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=" +
  GEMINI_API_KEY;

type Message = {
  role: "user" | "ai";
  message: string;
};

export default function Chat() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 Better: store type instead of text
  const [suggestionType, setSuggestionType] = useState<
    "breathing" | "relax" | "study" | ""
  >("");

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const systemPrompt = `
You are StressMate, an AI mental wellness companion for students.

If the user expresses emotions like sadness, loneliness, stress, anxiety
→ respond like a caring supportive friend.

Keep responses supportive, short, and student friendly.
`;

  // ✅ STRESS DETECTION
  const detectStress = (text: string) => {
    const t = text.toLowerCase();

    if (t.includes("stress") || t.includes("anxious")) return 60;
    if (t.includes("sad") || t.includes("lonely")) return 70;
    if (t.includes("tired") || t.includes("overwhelmed")) return 50;
    if (t.includes("happy") || t.includes("good")) return 10;

    return 30;
  };

  // ✅ FIXED SUGGESTION (NO JOURNAL ❌)
  const detectSuggestion = (text: string) => {
    const t = text.toLowerCase();

    if (t.includes("stress") || t.includes("anxious")) return "breathing";

    if (t.includes("sad") || t.includes("lonely")) return "relax"; // 🔥 FIX

    if (t.includes("study") || t.includes("exam")) return "study";

    return "";
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const getAIResponse = async (text: string) => {
    try {
      const res = await fetch(GEMINI_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: systemPrompt + "\nUser: " + text }]
            }
          ]
        })
      });

      const data = await res.json();

      return (
        data?.candidates?.[0]?.content?.parts
          ?.map((p: any) => p.text)
          .join(" ")
          .trim() || "I'm here with you 💙"
      );
    } catch {
      return "Something went wrong, but I'm here 💙";
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = { role: "user", message: input };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    const stressValue = detectStress(userMsg.message);
    const suggestion = detectSuggestion(userMsg.message);

    setSuggestionType(suggestion);

    const aiText = await getAIResponse(userMsg.message);

    const aiMsg: Message = { role: "ai", message: aiText };

    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);

    const { data } = await supabase.auth.getUser();

    if (data.user) {
      try {
        await supabase.from("chats").insert([
          {
            user_id: data.user.id,
            role: "user",
            message: userMsg.message
          },
          {
            user_id: data.user.id,
            role: "ai",
            message: aiText
          }
        ]);

        // optional stress log
        await supabase.from("stress_logs").insert([
          {
            user_id: data.user.id,
            source: "chat",
            stress: stressValue
          }
        ]);
      } catch (err) {
        console.log("DB error:", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 flex items-center justify-center p-6">

      <button
        onClick={() => navigate("/menu")}
        className="absolute top-6 left-6"
      >
        ← Back
      </button>

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 flex flex-col">

        <h1 className="text-2xl font-bold text-purple-700 text-center mb-4">
          StressMate AI Companion 💬
        </h1>

        <div className="flex-1 overflow-y-auto space-y-3 bg-gray-50 p-4 rounded-lg min-h-[400px] max-h-[500px]">

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`px-4 py-2 rounded-xl max-w-[75%] text-sm ${
                msg.role === "user"
                  ? "ml-auto bg-purple-600 text-white"
                  : "mr-auto bg-white border"
              }`}
            >
              {msg.message}
            </div>
          ))}

          {loading && (
            <div className="bg-gray-200 px-4 py-2 rounded-xl animate-pulse">
              StressMate is thinking...
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* ✅ FIXED SUGGESTION UI */}
        {suggestionType && (
          <div className="mt-4 bg-purple-50 border p-3 rounded-lg flex justify-between items-center">

            <span>
              {suggestionType === "breathing" && "Try a breathing exercise"}
              {suggestionType === "relax" && "Try something relaxing"}
              {suggestionType === "study" && "Open study tools"}
            </span>

            <button
              onClick={() => {
                if (suggestionType === "breathing") navigate("/breathing");
                if (suggestionType === "relax") navigate("/breathing"); // 🔥 FIX
                if (suggestionType === "study") navigate("/study-tools");
              }}
              className="text-purple-600 underline"
            >
              Open
            </button>

          </div>
        )}

        {/* INPUT */}
        <div className="flex gap-2 mt-4">

          <input
            className="flex-1 border rounded-lg px-4 py-2"
            placeholder="Share what's on your mind..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSend();
              }
            }}
          />

          <button
            onClick={handleSend}
            className="bg-purple-600 text-white px-4 rounded-lg"
          >
            <ArrowUpCircle size={22} />
          </button>

        </div>

      </div>
    </div>
  );
}
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StudyBuddy from "./StudyBuddy";
import StudyNudges from "./StudyNudges";

export default function StudyTools() {

  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("buddy");
  const [tip, setTip] = useState("");

  const tips = [
    "📚 Study in 25-minute Pomodoro sessions to stay focused.",
    "📵 Turn off phone notifications while studying.",
    "💧 Drink water regularly — hydration improves concentration.",
    "🧠 Review notes before sleeping to improve memory.",
    "🎯 Start with the hardest subject when your brain is fresh.",
    "📖 Practice active recall instead of rereading notes.",
    "🪑 Keep your study desk clean to reduce distractions."
  ];

  useEffect(() => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setTip(randomTip);
  }, []);

  return (

    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-6 flex flex-col items-center">

      {/* Back Button */}
      <button
        onClick={() => navigate("/menu")}
        className="self-start text-gray-700 hover:text-black mb-4 flex items-center gap-2"
      >
        <span className="text-lg">←</span> Back
      </button>

      <h1 className="text-3xl font-bold text-purple-700 mb-6">
        Study Tools 📚
      </h1>

      {/* Tabs Container */}
      <div className="relative flex bg-white rounded-full shadow p-1 mb-8">

        {/* Sliding Indicator */}
        <div
          className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-purple-600 transition-all duration-300 ${
            activeTab === "buddy" ? "left-1" : "left-1/2"
          }`}
        />

        {/* Study Buddy Tab */}
        <button
          onClick={() => setActiveTab("buddy")}
          className={`relative z-10 px-6 py-2 font-medium ${
            activeTab === "buddy" ? "text-white" : "text-gray-700"
          }`}
        >
          Study Buddy
        </button>

        {/* Study Nudges Tab */}
        <button
          onClick={() => setActiveTab("nudges")}
          className={`relative z-10 px-6 py-2 font-medium ${
            activeTab === "nudges" ? "text-white" : "text-gray-700"
          }`}
        >
          Smart Study Nudges
        </button>

      </div>

      {/* Content Area */}
      <div className="w-full max-w-5xl bg-white rounded-xl shadow p-6 mb-6">

        {activeTab === "buddy" && <StudyBuddy />}

        {activeTab === "nudges" && <StudyNudges />}

      </div>

      {/* Productivity Tips Section */}
      <div className="w-full max-w-5xl bg-white rounded-xl shadow p-6">

        <h2 className="text-lg font-semibold text-purple-700 mb-3">
          ⚡ Productivity Tip
        </h2>

        <p className="text-gray-600">
          {tip}
        </p>

      </div>

    </div>

  );
}
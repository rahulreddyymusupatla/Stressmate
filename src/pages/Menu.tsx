import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase";

export default function Menu() {
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState(false);
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();

      if (data.user) {
        const name =
          data.user.user_metadata?.full_name ||
          data.user.user_metadata?.name ||
          data.user.email?.split("@")[0];

        setUserName(name || "User");
      }
    };

    getUser();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const features = [
    {
      title: "Daily Check-In",
      desc: "How are you feeling right now?",
      icon: "💜",
      iconColor: "text-purple-500",
      link: "/checkin",
    },
    {
      title: "Chat with AI",
      desc: "Talk with AI anytime",
      icon: "💬",
      iconColor: "text-blue-500",
      link: "/chat-ai",
    },
    {
      title: "Talk it Out (Voice AI)",
      desc: "Speak & express your feelings",
      icon: "🎙️",
      iconColor: "text-pink-500",
      link: "/voice",
    },
    {
      title: "AI Wellness Assistant",
      desc: "Chat + Voice AI combined",
      icon: "🤖",
      iconColor: "text-green-500",
      link: "/chat",
    },
    {
      title: "Stress Analysis",
      desc: "Detect stress & burnout",
      icon: "🧠",
      iconColor: "text-orange-500",
      link: "/analysis",
    },
    {
      title: "Relax Hub",
      desc: "Your personal stress relief center",
      icon: "🌿",
      iconColor: "text-blue-400",
      link: "/breathing",
    },
    {
      title: "Study Planner",
      desc: "Study Buddy + Smart Study Nudges",
      icon: "📚",
      iconColor: "text-yellow-500",
      link: "/study-tools",
    },
    {
      title: "Thought Reframing",
      desc: "Turn negative thoughts positive",
      icon: "🧘",
      iconColor: "text-purple-400",
      link: "/reframe",
    },
    {
      title: "Peer Support Community",
      desc: "Share support with others",
      icon: "👥",
      iconColor: "text-green-400",
      link: "/community",
    },
    {
      title: "Sleep Tracker",
      desc: "Track sleep quality",
      icon: "🌙",
      iconColor: "text-indigo-500",
      link: "/sleep",
    },
    {
      title: "Mood Trends",
      desc: "View emotional patterns",
      icon: "📊",
      iconColor: "text-pink-500",
      link: "/mood",
    },
    {
      title: "Reminders",
      desc: "Manage your daily tasks & alerts",
      icon: "⏰",
      iconColor: "text-teal-500",
      link: "/reminders",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-blue-200 px-8 py-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">

        {/* ✅ UPDATED HEADER */}
        <div>
          <h1 className="text-4xl font-bold text-purple-700">
            Hi, {userName} 👋
          </h1>

          <p className="text-gray-600">
            Welcome back to StressMate 🌿
          </p>
        </div>

        <div className="flex items-center gap-4">

          {/* SOS */}
          <button
            onClick={() => navigate("/emergency")}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full shadow"
          >
            🚨 SOS
          </button>

          {/* USER DROPDOWN */}
          <div className="relative">

            <button
              onClick={() => setDropdown(!dropdown)}
              className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition"
            >
              {/* ✅ BETTER AVATAR */}
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg shadow">
                {userName.charAt(0).toUpperCase()}
              </div>

              <span className="text-sm font-medium">{userName}</span>
            </button>

            {dropdown && (
              <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg w-40 overflow-hidden">

                {/* PROFILE */}
                <button
                  onClick={() => {
                    navigate("/profile");
                    setDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  👤 Profile
                </button>

                {/* LOGOUT */}
                <button
                  onClick={() => {
                    logout();
                    setDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                >
                  🚪 Logout
                </button>

              </div>
            )}

          </div>
        </div>

      </div>

      {/* Feature Grid */}
      <div className="grid md:grid-cols-3 gap-6">

        {features.map((feature, i) => (
          <div
            key={i}
            onClick={() => navigate(feature.link)}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <div className={`text-3xl mb-3 ${feature.iconColor}`}>
              {feature.icon}
            </div>

            <h2 className="text-lg font-semibold text-gray-800">
              {feature.title}
            </h2>

            <p className="text-gray-500 text-sm">
              {feature.desc}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}
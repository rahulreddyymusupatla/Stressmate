import { Routes, Route } from "react-router-dom";
import { useEffect } from "react"; // ✅ ADD THIS

// 🌟 Pages
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Menu from "./pages/Menu";
import EmergencySOS from "./pages/EmergencySOS";

import ChatAI from "./pages/Chat";
import Chat from "./pages/ChatVoiceAI";
import Voice from "./pages/VoiceAI";

import CheckIn from "./pages/CheckIn";
import Analysis from "./pages/StressAnalysis";

import StudyTools from "./pages/StudyTools";
import Reframe from "./pages/ThoughtReframe";
import Community from "./pages/Community";

import Sleep from "./pages/SleepTracker";
import Mood from "./pages/MoodTrends";

import Reminders from "./pages/Reminders";

import RelaxHub from "./pages/RelaxHub";

import BreathingExercise from "./pages/BreathingExercise";
import RelaxMusic from "./pages/RelaxMusic";
import StressGame from "./pages/StressGame";
import Exercise from "./pages/Exercise";
import NatureSounds from "./pages/NatureSounds";
import Meditation from "./pages/Meditation";
import Affirmations from "./pages/Affirmations";
import FocusTimer from "./pages/FocusTimer";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";
import ReminderEngine from "./components/ReminderEngine";

function App() {

  // 🔔 REQUEST NOTIFICATION PERMISSION
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission().then((perm) => {
        console.log("Notification permission:", perm);
      });
    }
  }, []);

  // 🔊 UNLOCK AUDIO (VERY IMPORTANT)
  useEffect(() => {
    const unlockAudio = () => {
      const audio = new Audio("/alarm.wav"); // ⚠️ make sure file exists
      audio.play().then(() => {
        audio.pause();
        audio.currentTime = 0;
        console.log("Audio unlocked 🔓");
      }).catch(() => {});
    };

    window.addEventListener("click", unlockAudio, { once: true });

    return () => window.removeEventListener("click", unlockAudio);
  }, []);

  return (
    <>
      {/* 🔥 GLOBAL REMINDER ENGINE */}
      <ReminderEngine />

      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/auth" element={<Auth />} />
        <Route path="/login" element={<Auth />} />

        <Route path="/menu" element={<ProtectedRoute><Menu /></ProtectedRoute>} />
        <Route path="/emergency" element={<ProtectedRoute><EmergencySOS /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />


        <Route path="/chat-ai" element={<ProtectedRoute><ChatAI /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/voice" element={<ProtectedRoute><Voice /></ProtectedRoute>} />

        <Route path="/checkin" element={<ProtectedRoute><CheckIn /></ProtectedRoute>} />
        <Route path="/analysis" element={<ProtectedRoute><Analysis /></ProtectedRoute>} />

        <Route path="/breathing" element={<ProtectedRoute><RelaxHub /></ProtectedRoute>} />

        <Route path="/breathing-exercise" element={<ProtectedRoute><BreathingExercise /></ProtectedRoute>} />
        <Route path="/music" element={<ProtectedRoute><RelaxMusic /></ProtectedRoute>} />
        <Route path="/game" element={<ProtectedRoute><StressGame /></ProtectedRoute>} />
        <Route path="/exercise" element={<ProtectedRoute><Exercise /></ProtectedRoute>} />
        <Route path="/nature" element={<ProtectedRoute><NatureSounds /></ProtectedRoute>} />
        <Route path="/meditation" element={<ProtectedRoute><Meditation /></ProtectedRoute>} />
        <Route path="/affirmations" element={<ProtectedRoute><Affirmations /></ProtectedRoute>} />
        <Route path="/focus" element={<ProtectedRoute><FocusTimer /></ProtectedRoute>} />

        <Route path="/study-tools" element={<ProtectedRoute><StudyTools /></ProtectedRoute>} />
        <Route path="/reframe" element={<ProtectedRoute><Reframe /></ProtectedRoute>} />
        <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />

        <Route path="/sleep" element={<ProtectedRoute><Sleep /></ProtectedRoute>} />
        <Route path="/mood" element={<ProtectedRoute><Mood /></ProtectedRoute>} />

        {/* 🔔 REMINDERS */}
        <Route path="/reminders" element={<ProtectedRoute><Reminders /></ProtectedRoute>} />

      </Routes>
    </>
  );
}

export default App;
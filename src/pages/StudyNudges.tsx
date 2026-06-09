import { useState, useEffect } from "react";
import { Lightbulb, Play, Pause, RotateCcw, Clock } from "lucide-react";

const nudges = [
  "Just start – 2 minutes is enough to break resistance.",
  "Remove your phone from your desk for 25 minutes.",
  "Write your next small step. Small steps remove stress.",
  "Study in silence for 10 minutes. Your brain will adjust.",
  "Drink a sip of water. Your mind needs hydration.",
  "Your future self will thank you for this moment.",
  "Don’t aim for perfect — aim for progress.",
  "You’re capable of more than you think.",
];

const StudyNudges = () => {
  const [timeLeft, setTimeLeft] = useState(1500); // default 25 min
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus"); // focus / short / long
  const [nudge, setNudge] = useState(nudges[0]);

  // Change mode timers
  const setModeTime = (newMode: string) => {
    setMode(newMode);
    setIsRunning(false);

    if (newMode === "focus") setTimeLeft(1500); // 25 min
    if (newMode === "short") setTimeLeft(300); // 5 min break
    if (newMode === "long") setTimeLeft(900); // 15 min break
  };

  // Timer countdown
  useEffect(() => {
    let interval: any;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      setIsRunning(false);
      setNudge("Great job! Take a moment to stretch 🎉");
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Format time (MM:SS)
  const formatTime = (t: number) => {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Progress percentage
  const totalTime =
    mode === "focus" ? 1500 : mode === "short" ? 300 : 900;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 to-purple-100 p-6 flex flex-col items-center">

      <h1 className="text-4xl font-bold text-purple-700 mt-4 flex items-center gap-2">
        <Lightbulb className="text-purple-700" /> Smart Study Nudges
      </h1>

      <p className="text-lg text-purple-600 mb-6 text-center max-w-xl">
        Boost your productivity with focus timers and gentle nudges.
      </p>

      {/* MODE BUTTONS */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setModeTime("focus")}
          className={`px-4 py-2 rounded-full border shadow ${
            mode === "focus"
              ? "bg-purple-600 text-white border-purple-600"
              : "border-purple-400 text-purple-700 hover:bg-purple-100"
          }`}
        >
          25 Min Focus
        </button>

        <button
          onClick={() => setModeTime("short")}
          className={`px-4 py-2 rounded-full border shadow ${
            mode === "short"
              ? "bg-purple-600 text-white border-purple-600"
              : "border-purple-400 text-purple-700 hover:bg-purple-100"
          }`}
        >
          5 Min Break
        </button>

        <button
          onClick={() => setModeTime("long")}
          className={`px-4 py-2 rounded-full border shadow ${
            mode === "long"
              ? "bg-purple-600 text-white border-purple-600"
              : "border-purple-400 text-purple-700 hover:bg-purple-100"
          }`}
        >
          15 Min Break
        </button>
      </div>

      {/* TIMER CIRCLE */}
      <div className="relative flex items-center justify-center">
        <svg width="220" height="220">
          <circle
            cx="110"
            cy="110"
            r="90"
            stroke="#e9d8fd"
            strokeWidth="14"
            fill="none"
          />
          <circle
            cx="110"
            cy="110"
            r="90"
            stroke="#7c3aed"
            strokeWidth="14"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 90}
            strokeDashoffset={(2 * Math.PI * 90 * (100 - progress)) / 100}
            className="transition-all duration-300"
          />
        </svg>

        <div className="absolute text-4xl font-bold text-purple-700">
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* CONTROLS */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="bg-purple-600 text-white p-3 rounded-full shadow hover:bg-purple-700"
        >
          {isRunning ? <Pause size={28} /> : <Play size={28} />}
        </button>

        <button
          onClick={() => setModeTime(mode)}
          className="bg-gray-200 p-3 rounded-full shadow hover:bg-gray-300"
        >
          <RotateCcw size={28} />
        </button>
      </div>

      {/* NUDGE BOX */}
      <div className="mt-8 bg-white p-5 rounded-xl shadow-lg max-w-xl border-l-4 border-purple-500">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
          <Clock className="text-purple-600" /> Nudge for You
        </h2>
        <p className="mt-2 text-gray-700">{nudge}</p>

        <button
          onClick={() =>
            setNudge(nudges[Math.floor(Math.random() * nudges.length)])
          }
          className="mt-3 bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition"
        >
          New Nudge
        </button>
      </div>
    </div>
  );
};

export default StudyNudges;
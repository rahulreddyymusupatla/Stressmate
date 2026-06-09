import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

const StudyBuddy = () => {
  // Default Pomodoro values
  const WORK_TIME = 25 * 60; // 25 minutes
  const BREAK_TIME = 5 * 60; // 5 minutes

  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [onBreak, setOnBreak] = useState(false);

  const percentage = ((WORK_TIME - timeLeft) / WORK_TIME) * 100;

  const motivationalQuotes = [
    "Stay focused, Shivani! You're doing great 💜",
    "Small progress is still progress!",
    "You're smarter than you think ✨",
    "Study now, shine later 🌟",
    "Your future self will thank you.",
  ];

  const randomQuote =
    motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t > 0) return t - 1;

        // Switch to break and reset timer
        if (!onBreak) {
          setOnBreak(true);
          return BREAK_TIME;
        } else {
          setOnBreak(false);
          return WORK_TIME;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, onBreak]);

  const resetTimer = () => {
    setIsRunning(false);
    setOnBreak(false);
    setTimeLeft(WORK_TIME);
  };

  // Format time like MM:SS
  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(
      2,
      "0"
    )}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-200 to-purple-100">
      <h1 className="text-4xl font-bold text-purple-700 mb-6">Study Buddy 📚</h1>
      <p className="text-lg text-purple-600 mb-8">
        Boost your productivity with Pomodoro + motivation ✨
      </p>

      {/* Circle Timer */}
      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#e5e7eb"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#9333ea"
            strokeWidth="10"
            fill="none"
            strokeDasharray="283"
            strokeDashoffset={283 - (283 * percentage) / 100}
            strokeLinecap="round"
            className="transition-all duration-500 ease-in-out"
          />
        </svg>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-purple-800">
            {onBreak ? "Break Time" : "Study Time"}
          </h2>
          <p className="text-4xl font-semibold text-purple-700 mt-2">
            {formatTime(timeLeft)}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition"
        >
          {isRunning ? <Pause /> : <Play />}
          {isRunning ? "Pause" : "Start"}
        </button>

        <button
          onClick={resetTimer}
          className="flex items-center gap-2 bg-gray-300 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-400 transition"
        >
          <RotateCcw /> Reset
        </button>
      </div>

      {/* Motivational Quote */}
      <div className="mt-10 bg-white shadow-xl rounded-2xl p-6 max-w-md text-center border border-purple-200">
        <p className="text-purple-700 font-medium">{randomQuote}</p>
      </div>
    </div>
  );
};

export default StudyBuddy;
import { useState, useEffect } from "react";
import { Flower } from "lucide-react";

export default function Meditation() {

  const [time, setTime] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {

    let timer: any;

    if (running && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timer);

  }, [running, time]);

  const startMeditation = () => {
    setRunning(true);
  };

  const resetMeditation = () => {
    setRunning(false);
    setTime(60);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">

      {/* Title */}
      <div className="flex items-center gap-3 mb-6">
        <Flower className="text-purple-500" size={40} />
        <h1 className="text-4xl font-bold text-purple-700">
          1-Minute Meditation
        </h1>
      </div>

      <p className="text-gray-600 mb-10 text-center max-w-md">
        Close your eyes, relax your body and focus on your breathing.
      </p>

      {/* Timer Circle */}
      <div className="w-52 h-52 rounded-full bg-purple-200 flex items-center justify-center shadow-lg">

        <span className="text-5xl font-bold text-purple-700">
          {time}
        </span>

      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-10">

        <button
          onClick={startMeditation}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          Start
        </button>

        <button
          onClick={resetMeditation}
          className="px-6 py-3 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
        >
          Reset
        </button>

      </div>

      {/* Tips */}
      <div className="mt-12 bg-amber-100 p-6 rounded-xl shadow-md max-w-md">

        <h3 className="text-lg font-semibold mb-3">
          Meditation Tips
        </h3>

        <ul className="text-gray-600 space-y-2">
          <li>• Sit comfortably</li>
          <li>• Focus on your breathing</li>
          <li>• Let thoughts pass without judgment</li>
          <li>• Relax your shoulders</li>
        </ul>

      </div>

    </div>
  );
}
import { useEffect, useState } from "react";
import { Moon, Clock, CheckCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

type SleepLog = {
  id: string;
  date: string;
  sleepTime: string;
  wakeTime: string;
  hours: number;
  quality: string;
  notes: string;
};

const STORAGE_KEY = "stressmate-sleep-logs";

const SleepTracker = () => {

  const navigate = useNavigate();

  const [sleepTime, setSleepTime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [sleepQuality, setSleepQuality] = useState("Good");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState<SleepLog[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as SleepLog[];
      setHistory(parsed);
    } catch {
      // ignore
    }
  }, []);

  const calculateSleepHours = () => {
    if (!sleepTime || !wakeTime) return 0;

    const sleep = new Date(`2000-01-01T${sleepTime}`);
    const wake = new Date(`2000-01-02T${wakeTime}`);

    const diff = wake.getTime() - sleep.getTime();
    const hours = diff / (1000 * 60 * 60);

    return hours > 0 ? hours : hours + 24;
  };

  const totalHours = calculateSleepHours();

  const handleSubmit = () => {

    if (!sleepTime || !wakeTime) {
      alert("Please select both sleep and wake time.");
      return;
    }

    const log: SleepLog = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: new Date().toISOString(),
      sleepTime,
      wakeTime,
      hours: totalHours,
      quality: sleepQuality,
      notes,
    };

    setHistory((prev) => {
      const next = [log, ...prev].slice(0, 14);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });

    setSubmitted(true);
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-8 flex flex-col items-center relative">

      {/* Back Button */}

      <button
        onClick={() => navigate("/menu")}
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-700 hover:text-black"
      >
        <ArrowLeft size={20}/>
        Back
      </button>

      {/* TITLE */}

      <h1 className="text-4xl font-bold text-purple-700 mt-4 flex items-center gap-2">
        <Moon className="text-purple-700" /> Sleep Tracker
      </h1>

      <p className="text-lg text-purple-600 mb-8 text-center max-w-xl">
        Track your sleep and understand your rest patterns.
      </p>

      {/* INPUT CARD */}

      <div className="bg-white p-6 rounded-xl shadow-lg max-w-xl w-full border-l-4 border-purple-500">

        {/* SLEEP TIME */}

        <div className="mb-4">
          <label className="block font-semibold text-gray-700">
            What time did you sleep?
          </label>

          <input
            type="time"
            value={sleepTime}
            onChange={(e) => setSleepTime(e.target.value)}
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          />
        </div>

        {/* WAKE TIME */}

        <div className="mb-4">
          <label className="block font-semibold text-gray-700">
            What time did you wake up?
          </label>

          <input
            type="time"
            value={wakeTime}
            onChange={(e) => setWakeTime(e.target.value)}
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          />
        </div>

        {/* HOURS */}

        {sleepTime && wakeTime && (
          <div className="flex items-center gap-2 mt-3 text-purple-700 font-semibold">
            <Clock /> You slept for: {totalHours.toFixed(1)} hours
          </div>
        )}

        {/* QUALITY */}

        <div className="mt-5">
          <label className="block font-semibold text-gray-700">
            Sleep Quality
          </label>

          <select
            value={sleepQuality}
            onChange={(e) => setSleepQuality(e.target.value)}
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          >
            <option>Excellent</option>
            <option>Good</option>
            <option>Average</option>
            <option>Poor</option>
          </select>
        </div>

        {/* NOTES */}

        <div className="mt-5">
          <label className="block font-semibold text-gray-700">
            Notes (optional)
          </label>

          <textarea
            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
            rows={3}
            placeholder="Did you wake up in the night? Any dreams?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {/* SUBMIT */}

        <button
          onClick={handleSubmit}
          className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition shadow-md"
        >
          Save Sleep Log
        </button>

      </div>

      {/* SUMMARY */}

      {submitted && (
        <div className="bg-green-50 border border-green-300 p-6 mt-8 rounded-xl shadow max-w-xl w-full">

          <h2 className="text-2xl font-bold text-green-700 flex items-center gap-2">
            <CheckCircle className="text-green-700" /> Sleep Summary
          </h2>

          <p className="mt-3 text-gray-800">
            <strong>Total Sleep:</strong> {totalHours.toFixed(1)} hours
          </p>

          <p className="text-gray-800 mt-2">
            <strong>Quality:</strong> {sleepQuality}
          </p>

          {notes && (
            <p className="text-gray-800 mt-2">
              <strong>Notes:</strong> {notes}
            </p>
          )}

        </div>
      )}

      {/* HISTORY */}

      {history.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-lg max-w-xl w-full mt-8 border-l-4 border-purple-500">

          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Recent Sleep Logs
          </h2>

          <div className="space-y-3 max-h-80 overflow-y-auto">

            {history.slice(0,7).map((log)=>{

              const d = new Date(log.date);
              const dateLabel = d.toLocaleDateString();

              return(

                <div
                  key={log.id}
                  className="border border-purple-100 rounded-lg p-3 bg-purple-50/40 text-sm"
                >

                  <div className="flex justify-between text-gray-600 mb-1">
                    <span>{dateLabel}</span>
                    <span>{log.hours.toFixed(1)} hrs</span>
                  </div>

                  <div className="text-gray-800">
                    <strong>Quality:</strong> {log.quality}
                  </div>

                  {log.notes && (
                    <div className="text-gray-700 mt-1">
                      <strong>Notes:</strong> {log.notes}
                    </div>
                  )}

                </div>

              )

            })}

          </div>

        </div>
      )}

    </div>
  );
};

export default SleepTracker;
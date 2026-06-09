import { useState, useEffect } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase";

interface Task {
  id: number;
  title: string;
  date: string;
  time: string;
  completed: boolean;
}

export default function Reminders() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // ✅ FIXED TYPE (IMPORTANT)
  const [activeReminder, setActiveReminder] = useState<any>(null);

  // 🔔 Notification permission
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // 📥 Fetch tasks
  const fetchTasks = async () => {
    const { data } = await supabase
      .from("reminders")
      .select("*")
      .order("id", { ascending: false });

    if (data) setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ➕ Add task
  const addTask = async () => {
    if (!title || !date || !time) {
      alert("Fill all fields");
      return;
    }

    const { error } = await supabase
      .from("reminders")
      .insert([
        {
          title: title.trim(),
          date,
          time,
          completed: false,
        },
      ]);

    if (error) {
      console.log(error);
      alert("Failed to save");
      return;
    }

    setTitle("");
    setDate("");
    setTime("");

    fetchTasks();
  };

  // ✅ DONE button
  const completeTask = async (id: number) => {
    await supabase
      .from("reminders")
      .update({ completed: true })
      .eq("id", id);

    fetchTasks();
  };

  // ❌ Delete
  const deleteTask = async (id: number) => {
    await supabase.from("reminders").delete().eq("id", id);
    fetchTasks();
  };

  // 🔥 Listen for reminder trigger
  useEffect(() => {
    const handler = (e: any) => {
      console.log("📢 Received:", e.detail);
      setActiveReminder(e.detail);
    };

    window.addEventListener("reminderTriggered", handler);

    return () => window.removeEventListener("reminderTriggered", handler);
  }, []);

  // 🛑 STOP ALARM (FIXED)
  const stopAlarm = () => {
    if (activeReminder?.stop) {
      activeReminder.stop(); // ✅ correct stop
    }

    setActiveReminder(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-8">

      {/* BACK */}
      <button
        onClick={() => navigate("/menu")}
        className="flex items-center gap-2 mb-6"
      >
        <ArrowLeft /> Back
      </button>

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center text-purple-700 mb-2">
        Smart Reminders ⏰
      </h1>

      <p className="text-center text-gray-600 mb-6">
        Stay on track & reduce stress 💜
      </p>

      {/* FORM */}
      <div className="bg-white/80 p-6 rounded-xl shadow max-w-xl mx-auto mb-8">

        <input
          type="text"
          placeholder="Enter task"
          className="w-full p-3 mb-4 rounded-lg border"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          className="w-full p-3 mb-4 rounded-lg border"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          className="w-full p-3 mb-4 rounded-lg border"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          onClick={addTask}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <Plus size={18} /> Add Reminder
        </button>
      </div>

      {/* TASK LIST */}
      <div className="max-w-xl mx-auto space-y-4">

        {tasks.length === 0 && (
          <p className="text-center text-gray-500">
            No reminders yet 💡
          </p>
        )}

        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <h3 className={task.completed ? "line-through text-gray-400" : ""}>
                {task.title}
              </h3>

              <p className="text-sm text-gray-500">📅 {task.date}</p>
              <p className="text-sm text-gray-500">⏰ {task.time}</p>
            </div>

            <div className="flex gap-2">
              {!task.completed && (
                <button
                  onClick={() => completeTask(task.id)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Done
                </button>
              )}

              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 POPUP */}
      {activeReminder && (
        <div className="fixed bottom-6 right-6 bg-white shadow-xl p-6 rounded-xl border">
          <h2 className="font-bold text-lg mb-2">⏰ Reminder</h2>
          <p className="mb-4">{activeReminder.title}</p>

          <button
            onClick={stopAlarm}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Stop Alarm
          </button>
        </div>
      )}

    </div>
  );
}
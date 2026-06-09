import { useState, useEffect } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Task {
  id: number;
  title: string;
  time: string;
  completed: boolean;
}

export default function Reminders() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  // ➕ Add Task
  const addTask = () => {
    if (!title || !time) {
      alert("Please enter task and time");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title,
      time,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setTime("");
  };

  // ✅ Mark as complete
  const completeTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: true } : task
    ));
  };

  // 🗑 Delete Task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // 🔔 Reminder Checker
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      tasks.forEach(task => {
        if (!task.completed && new Date(task.time) <= now) {
          alert(`⏰ Reminder: ${task.title}\n\nYou got this 💜 Stay focused!`);
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks]);

  // 💬 Motivation Messages
  const messages = [
    "Small steps lead to big success 🌱",
    "You’re doing better than you think 💜",
    "Don’t stress, just progress ✨",
    "Stay calm and focused 🧘",
  ];

  const randomMessage =
    messages[Math.floor(Math.random() * messages.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-blue-200 p-6">

      {/* 🔙 BACK */}
      <button
        onClick={() => navigate("/menu")}
        className="flex items-center gap-2 text-gray-700 mb-6"
      >
        <ArrowLeft /> Back
      </button>

      {/* 🧠 TITLE */}
      <h1 className="text-3xl font-bold text-center mb-2 text-purple-700">
        Smart Reminders ⏰
      </h1>

      <p className="text-center text-gray-600 mb-6">
        Stay on track & reduce stress 💜
      </p>

      {/* 💬 MOTIVATION */}
      <div className="bg-white/60 backdrop-blur-md p-4 rounded-xl text-center mb-6 shadow">
        {randomMessage}
      </div>

      {/* ➕ ADD TASK */}
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow mb-6 max-w-xl mx-auto">

        <input
          type="text"
          placeholder="Enter task (Assignment, Exam...)"
          className="w-full p-3 mb-4 rounded-lg border"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="datetime-local"
          className="w-full p-3 mb-4 rounded-lg border"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          onClick={addTask}
          className="w-full bg-purple-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-purple-700"
        >
          <Plus size={18} /> Add Reminder
        </button>
      </div>

      {/* 📋 TASK LIST */}
      <div className="max-w-xl mx-auto space-y-4">

        {tasks.length === 0 && (
          <p className="text-center text-gray-500">
            No reminders yet. Add one 💡
          </p>
        )}

        {tasks.map(task => (
          <div
            key={task.id}
            className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <h3 className={`font-semibold ${
                task.completed ? "line-through text-gray-400" : ""
              }`}>
                {task.title}
              </h3>
              <p className="text-sm text-gray-500">
                {new Date(task.time).toLocaleString()}
              </p>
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
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase";

export default function CheckIn() {
  const navigate = useNavigate();

  const [mood, setMood] = useState("");
  const [emotions, setEmotions] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [stressScore, setStressScore] = useState<number | null>(null);
  const [reflection, setReflection] = useState("");

  const moods = [
    { label: "Very Bad", emoji: "😞" },
    { label: "Bad", emoji: "😟" },
    { label: "Okay", emoji: "😐" },
    { label: "Good", emoji: "🙂" },
    { label: "Great", emoji: "😄" },
  ];

  const emotionList = [
    { name: "Stressed", emoji: "😣" },
    { name: "Sad", emoji: "😢" },
    { name: "Tired", emoji: "😴" },
    { name: "Worried", emoji: "😟" },
    { name: "Angry", emoji: "😠" },
    { name: "Lonely", emoji: "🥺" },
    { name: "Happy", emoji: "😊" },
    { name: "Excited", emoji: "🤩" },
    { name: "Calm", emoji: "😌" },
    { name: "Motivated", emoji: "💪" },
  ];

  const toggleEmotion = (emotion: string) => {
    if (emotions.includes(emotion)) {
      setEmotions(emotions.filter((e) => e !== emotion));
    } else {
      setEmotions([...emotions, emotion]);
    }
  };

  // 🔥 STRESS CALCULATION
  const calculateStress = () => {
    let score = 0;

    if (mood === "Very Bad") score += 50;
    if (mood === "Bad") score += 35;
    if (mood === "Okay") score += 20;
    if (mood === "Good") score += 10;

    const negative = ["Stressed", "Sad", "Tired", "Worried", "Angry", "Lonely"];

    const negativeCount = emotions.filter((e) =>
      negative.includes(e)
    ).length;

    score += negativeCount * 8;

    if (score > 100) score = 100;

    setStressScore(score);
    return score;
  };

  // 🔥 AI REFLECTION
  const generateReflection = (score: number) => {
    if (score > 60)
      return "You seem to be experiencing high stress. Try breathing or talking to someone.";

    if (score > 35)
      return "Moderate stress detected. A short break or walk may help.";

    return "You look emotionally balanced today. Keep it up 😊";
  };

  // 🔥 SUBMIT (UPDATED)
  const handleSubmit = async () => {
    if (!mood) {
      alert("Please select a mood");
      return;
    }

    const score = calculateStress();
    const insight = generateReflection(score);

    setReflection(insight);

    const { data } = await supabase.auth.getUser();
    const user = data.user;

    if (!user) {
      alert("User not found");
      return;
    }

    try {
      // ✅ SAVE CHECKIN DATA
      await supabase.from("checkins").insert([
        {
          user_id: user.id,
          mood,
          emotions,
          note,
        },
      ]);

      // 🔥 IMPORTANT: SAVE TO STRESS_LOGS (NEW)
      await supabase.from("stress_logs").insert([
        {
          source: "checkin",
          stress: score,
          user_id: user.id,
        },
      ]);

      setSubmitted(true);

    } catch (err) {
      console.log("❌ Error:", err);
      alert("Failed to save");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-8">

      <button onClick={() => navigate("/menu")} className="mb-6 text-gray-700">
        ← Back
      </button>

      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-purple-700">
          Daily Check-In 🌿
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Reflect on how you're feeling today.
        </p>

        {/* MOOD */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">

          <h2 className="text-lg font-semibold mb-4">
            How are you feeling?
          </h2>

          <div className="flex justify-between">

            {moods.map((m) => (
              <button
                key={m.label}
                onClick={() => setMood(m.label)}
                className={`flex flex-col items-center p-3 rounded-lg w-20 border ${
                  mood === m.label
                    ? "bg-purple-200 border-purple-400"
                    : "bg-gray-50"
                }`}
              >
                <span className="text-3xl">{m.emoji}</span>
                <span className="text-sm">{m.label}</span>
              </button>
            ))}

          </div>

        </div>

        {/* EMOTIONS */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">

          <h2 className="text-lg font-semibold mb-4">
            What emotions describe you?
          </h2>

          <div className="flex flex-wrap gap-3">

            {emotionList.map((emotion) => (
              <button
                key={emotion.name}
                onClick={() => toggleEmotion(emotion.name)}
                className={`px-4 py-2 rounded-full border ${
                  emotions.includes(emotion.name)
                    ? "bg-purple-500 text-white"
                    : "bg-gray-100"
                }`}
              >
                {emotion.emoji} {emotion.name}
              </button>
            ))}

          </div>

        </div>

        {/* NOTE */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">

          <textarea
            className="w-full border rounded-lg p-3"
            rows={4}
            placeholder="Write a short note..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

        </div>

        {/* SUBMIT */}
        <div className="text-center">
          <button
            onClick={handleSubmit}
            className="bg-purple-600 text-white px-6 py-3 rounded-full"
          >
            Submit Check-In
          </button>
        </div>

        {/* RESULT */}
        {submitted && stressScore !== null && (

          <div className="bg-white border border-purple-200 shadow-md p-6 rounded-xl text-center mt-6">

            <h3 className="font-semibold text-lg">
              Today's Stress Score
            </h3>

            <div className="text-3xl font-bold mt-2">
              {stressScore}%
            </div>

            <p className="mt-3 text-gray-700">
              {reflection}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function MoodTrends() {

  const navigate = useNavigate();

  const [todayStress, setTodayStress] = useState(0);
  const [weekly, setWeekly] = useState<any[]>([]);
  const [monthly, setMonthly] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  // 🔥 LOAD ALL STRESS DATA
  const loadData = async () => {

    const { data, error } = await supabase
      .from("stress_logs")
      .select("*")
      .order("created_at", { ascending: false });

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) return;

    if (!data || data.length === 0) {
      setTodayStress(0);
      setWeekly([]);
      setMonthly([]);
      return;
    }

    const now = new Date();

    const todayArr: number[] = [];
    const weeklyArr: any[] = [];
    const monthlyArr: any[] = [];

    data.forEach((item) => {

      const d = new Date(item.created_at);

      // ✅ TODAY
      if (d.toDateString() === now.toDateString()) {
        todayArr.push(item.stress);
      }

      // ✅ WEEK (last 7 days)
      const diffDays =
        (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);

      if (diffDays <= 7) {
        weeklyArr.push({
          day: d.toLocaleDateString("en-US", { weekday: "short" }),
          stress: item.stress,
        });
      }

      // ✅ MONTH (current month)
      if (
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      ) {
        monthlyArr.push({
          day: d.getDate(),
          stress: item.stress,
        });
      }

    });

    // 🔥 TODAY AVG
    const avgToday =
      todayArr.length > 0
        ? Math.round(
            todayArr.reduce((a, b) => a + b, 0) / todayArr.length
          )
        : 0;

    setTodayStress(avgToday);

    // 🔥 SORT DATA (IMPORTANT FOR GRAPH)
    setWeekly(weeklyArr.reverse());
    setMonthly(monthlyArr.reverse());
  };

  const getInsight = () => {
    if (todayStress > 60)
      return "High stress detected. Try relaxation or breathing.";

    if (todayStress > 35)
      return "Moderate stress. Take small breaks.";

    return "You are doing good today 😊";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-8">

      <button onClick={() => navigate("/menu")} className="mb-6">
        ← Back
      </button>

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-purple-700 mb-10">
          Mood Trends 📊
        </h1>

        {/* TODAY */}
        <div className="bg-white rounded-xl shadow p-6 mb-8 text-center">
          <h2 className="text-xl font-semibold mb-2">
            Today's Stress Score
          </h2>
          <div className="text-4xl font-bold">{todayStress}%</div>
        </div>

        {/* WEEKLY */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">

          <h2 className="text-xl font-semibold mb-4">
            Weekly Stress Trend
          </h2>

          {weekly.length === 0 ? (
            <p className="text-center text-gray-500">
              No data available
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weekly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="stress"
                  stroke="#7C3AED"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}

        </div>

        {/* MONTHLY */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">

          <h2 className="text-xl font-semibold mb-4">
            Monthly Stress Trend
          </h2>

          {monthly.length === 0 ? (
            <p className="text-center text-gray-500">
              No data available
            </p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="stress"
                  stroke="#EF4444"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}

        </div>

        {/* INSIGHT */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-3">
            AI Wellness Insight
          </h2>
          <p>{getInsight()}</p>
        </div>

      </div>

    </div>
  );
}
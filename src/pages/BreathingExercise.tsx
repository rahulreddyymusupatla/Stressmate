import { useEffect, useState } from "react";
import { Wind } from "lucide-react";

const Breathing = () => {
  const [phase, setPhase] = useState("Get Ready...");
  const [size, setSize] = useState(180);

  useEffect(() => {
    let interval: any;

    // Breathing cycle: 4s Inhale → 2s Hold → 4s Exhale
    const startBreathing = () => {
      interval = setInterval(() => {
        // INHALE
        setPhase("Breathe In...");
        setSize(240);

        setTimeout(() => {
          // HOLD
          setPhase("Hold...");
          setSize(240);
        }, 4000);

        setTimeout(() => {
          // EXHALE
          setPhase("Breathe Out...");
          setSize(120);
        }, 6000);
      }, 10000); // full cycle 10s
    };

    startBreathing();
    return () => clearInterval(interval);
  }, []);

  return (
<div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-100 to-blue-50 p-6 flex flex-col items-center">
      {/* TITLE */}
      <h1 className="text-4xl font-bold text-purple-700 mt-4 flex items-center gap-2">
        <Wind size={40} className="text-purple-700" />
        Guided Breathing
      </h1>

      <p className="text-lg text-purple-600 mb-8 text-center max-w-lg">
        Follow the circle and breathe with it. A simple minute can calm your mind.
      </p>

      {/* ANIMATED BREATHING CIRCLE */}
      <div
        className="transition-all duration-\[4000ms\] ease-in-out rounded-full bg-purple-400 shadow-xl"
        style={{
          width: size,
          height: size,
          opacity: 0.9,
        }}
      ></div>

      {/* PHASE TEXT */}
      <h2 className="text-3xl font-semibold text-purple-700 mt-8 animate-pulse">
        {phase}
      </h2>

      {/* TIPS CARD */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow-lg max-w-xl border-l-4 border-purple-500">
        <h3 className="text-xl font-semibold text-gray-800">Breathing Tips</h3>
        <ul className="mt-3 text-gray-700 space-y-2">
          <li>• Inhale slowly through your nose</li>
          <li>• Keep your shoulders relaxed</li>
          <li>• Exhale fully through your mouth</li>
          <li>• Follow the rhythm of the circle</li>
        </ul>
      </div>
    </div>
  );
};

export default Breathing;
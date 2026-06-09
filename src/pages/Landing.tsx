import { useState } from "react";
import { supabase } from "@/integrations/supabase";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import stressmateImg from "../assets/stressmate-ai.png.png"; // ✅ ADD THIS

export default function Auth() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        alert(loginError.message);
        setLoading(false);
        return;
      }

      navigate("/menu");
    } else {
      setStep(2);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-300 via-purple-300 to-blue-300 text-white">

      {/* 🌟 GLOW BLOBS */}
      <div className="absolute w-[500px] h-[500px] bg-pink-400 opacity-30 blur-3xl rounded-full top-[-120px] left-[-120px] animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-400 opacity-30 blur-3xl rounded-full bottom-[-100px] right-[-100px] animate-pulse"></div>

      {/* 🔝 TOP RIGHT LOGIN */}
      {step === 0 && (
        <button
          onClick={() => setStep(1)}
          className="absolute top-6 right-6 text-white/80 hover:text-white transition"
        >
          Log in
        </button>
      )}

      {/* 🔙 BACK */}
      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition"
        >
          <ArrowLeft size={20} /> Back
        </button>
      )}

      {/* 💎 MAIN LAYOUT */}
      <div className="grid md:grid-cols-2 items-center min-h-screen px-6">

        {/* 🟣 LEFT SIDE IMAGE */}
        <div className="hidden md:flex justify-center items-center">
          <img
            src={stressmateImg}
            alt="StressMate AI"
            className="w-[350px] md:w-[450px] drop-shadow-2xl rounded-2xl hover:scale-105 transition duration-500"
          />
        </div>

        {/* 🟪 RIGHT SIDE CONTENT */}
        <div className="flex items-center justify-center text-center">

          {/* 🟣 LANDING */}
          {step === 0 && (
            <div>
              <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
                StressMate 🌿
              </h1>

              <p className="text-lg opacity-90 mb-10 max-w-md">
                Your AI companion who understands you.
                <br />
                Always here to listen, support, and guide you through stress.
              </p>

              <button
                onClick={() => setStep(1)}
                className="bg-white text-purple-700 px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:scale-105 transition"
              >
                Create your StressMate
              </button>

              <p className="mt-6 text-sm opacity-70">
                Free • Private • Student Friendly 💜
              </p>
            </div>
          )}

          {/* 🔵 STEP 1 */}
          {step === 1 && (
            <div className="w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl">
              <h1 className="text-3xl font-bold mb-6">
                Welcome 💜
              </h1>

              <input
                type="email"
                placeholder="Enter Email"
                className="w-full p-3 mb-4 rounded-full text-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Enter Password"
                className="w-full p-3 mb-6 rounded-full text-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                onClick={handleAuth}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full w-full shadow-lg hover:scale-105 transition"
              >
                {loading ? "Please wait..." : "Continue"}
              </button>
            </div>
          )}

          {/* 🟢 STEP 2 */}
          {step === 2 && (
            <div className="w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl">
              <p className="mb-6 text-lg">What should we call you?</p>

              <input
                placeholder="Enter your name"
                className="w-full p-3 mb-6 rounded-full text-black"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <button
                onClick={() => setStep(3)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full w-full shadow-lg hover:scale-105 transition"
              >
                Continue
              </button>
            </div>
          )}

          {/* 🟡 STEP 3 */}
          {step === 3 && (
            <div className="w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl">
              <p className="mb-6 text-lg">How old are you?</p>

              <div className="space-y-3">
                {["Under 18", "18-24", "25-34", "35-44"].map((a) => (
                  <button
                    key={a}
                    onClick={() => setAge(a)}
                    className={`w-full py-3 rounded-full ${
                      age === a
                        ? "bg-white text-purple-700"
                        : "bg-white/20"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>

              <button
                onClick={() => navigate("/menu")}
                className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full w-full shadow-lg hover:scale-105 transition"
              >
                Finish
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { supabase } from "@/integrations/supabase";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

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
      // Already exists → Login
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center relative overflow-hidden">

      {/* 🌈 BACKGROUND BLOBS */}
      <div className="absolute w-[400px] h-[400px] bg-purple-200 blur-3xl opacity-40 rounded-full top-[-100px] left-[-100px]"></div>
      <div className="absolute w-[350px] h-[350px] bg-pink-200 blur-3xl opacity-40 rounded-full bottom-[-100px] right-[-100px]"></div>

      {/* 🔝 LOGIN BUTTON */}
      {step === 0 && (
        <button
          onClick={() => setStep(1)}
          className="absolute top-6 right-6 text-gray-600 hover:text-black"
        >
          Log in
        </button>
      )}

      {/* 🔙 BACK BUTTON */}
      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-black"
        >
          <ArrowLeft size={20} /> Back
        </button>
      )}

      {/* MAIN CONTENT */}
      <div className="w-full max-w-6xl px-6">

        {/* 🟣 LANDING */}
        {step === 0 && (
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">

            {/* IMAGE */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src="https://cdn.dribbble.com/users/1787323/screenshots/15163055/media/2f7d2c4d3ef1c3b8c4c7a9a2a4f5f9c7.png"
                alt="AI Companion"
                className="w-[320px] md:w-[420px] drop-shadow-2xl"
              />
            </div>

            {/* CONTENT */}
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="backdrop-blur-xl bg-white/60 border border-white/40 shadow-2xl rounded-3xl p-10 max-w-md text-center md:text-left">

                <h1 className="text-4xl font-bold text-gray-800 mb-3">
                  StressMate 🌿
                </h1>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  Your AI companion for stress relief, focus, and emotional support.
                  Always here to listen and guide you 💜
                </p>

                <button
                  onClick={() => setStep(1)}
                  className="w-full bg-purple-600 text-white py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-purple-700 hover:scale-105 transition"
                >
                  Create your StressMate
                </button>

                <p className="mt-4 text-sm text-gray-400 text-center">
                  Free • Private • Student Friendly
                </p>

              </div>
            </div>

          </div>
        )}

        {/* 🔵 STEP 1 */}
        {step === 1 && (
          <div className="max-w-md mx-auto bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-xl">

            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              Welcome 💜
            </h2>

            <input
              type="email"
              placeholder="Enter Email"
              className="w-full p-3 mb-4 rounded-lg border outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full p-3 mb-6 rounded-lg border outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={handleAuth}
              className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
            >
              {loading ? "Please wait..." : "Continue"}
            </button>
          </div>
        )}

        {/* 🟢 STEP 2 */}
        {step === 2 && (
          <div className="max-w-md mx-auto bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-xl">

            <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">
              What should we call you?
            </h2>

            <input
              placeholder="Enter your name"
              className="w-full p-3 mb-6 rounded-lg border outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button
              onClick={() => setStep(3)}
              className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
            >
              Continue
            </button>
          </div>
        )}

        {/* 🟡 STEP 3 */}
        {step === 3 && (
          <div className="max-w-md mx-auto bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-xl">

            <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">
              How old are you?
            </h2>

            <div className="space-y-3">
              {["Under 18", "18-24", "25-34", "35-44"].map((a) => (
                <button
                  key={a}
                  onClick={() => setAge(a)}
                  className={`w-full py-3 rounded-lg transition ${
                    age === a
                      ? "bg-purple-600 text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>

            <button
              onClick={() => navigate("/menu")}
              className="mt-6 w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
            >
              Finish
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
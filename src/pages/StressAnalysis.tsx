import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Camera, Upload, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase"; // ✅ ADDED

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
  GEMINI_API_KEY;

const StressAnalysis = () => {

  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [stressResult, setStressResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // 🔥 ADDED: Extract stress number
  const extractStress = (text: string) => {
    const match = text.match(/\b([0-9]{1,3})\b/);
    if (match) {
      const value = parseInt(match[1]);
      return Math.min(value, 100);
    }
    return 50;
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      streamRef.current = stream;
      setCameraOn(true);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 200);
    } catch {
      alert("Camera permission denied");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOn(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");
    setImagePreview(imageData);

    stopCamera();
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    stopCamera();

    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  const analyzeStress = async () => {
    if (!imagePreview) {
      alert("Please upload or capture an image first.");
      return;
    }

    setLoading(true);
    setStressResult(null);

    try {
      const base64Image = imagePreview.split(",")[1];

      const payload = {
        contents: [
          {
            role: "user",
            parts: [
              {
                inline_data: {
                  mime_type: "image/png",
                  data: base64Image,
                },
              },
              {
                text:
                  "Analyze the facial expression in this image. Estimate emotional state and stress level from 0-100 and give a short supportive suggestion for a student.",
              },
            ],
          },
        ],
      };

      const response = await fetch(GEMINI_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      const result =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Unable to analyze image.";

      setStressResult(result);

      // 🔥 ADDED: Save stress to database
      const stressValue = extractStress(result);

      const { data: userData } = await supabase.auth.getUser();

      if (userData.user) {

        // optional history
        await supabase.from("analysis").insert([
          {
            user_id: userData.user.id,
            result: result,
            stress: stressValue,
          }
        ]);

        // 🔥 main integration
        await supabase.from("stress_logs").insert([
          {
            source: "analysis",
            stress: stressValue,
          }
        ]);
      }

    } catch {
      setStressResult("Network error while contacting Gemini.");
    }

    setLoading(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-8 flex flex-col items-center">

      <button
        onClick={() => navigate("/menu")}
        className="self-start mb-4 text-gray-700 hover:text-black flex items-center gap-2"
      >
        <span className="text-lg">←</span> Back
      </button>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-purple-700 flex items-center gap-3 justify-center">
          <Brain /> Stress Analysis
        </h1>

        <p className="text-gray-600 mt-2 max-w-md">
          Upload a photo or use your camera to analyze emotional stress indicators.
        </p>
      </div>

      <div className="bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-purple-200 max-w-md w-full flex flex-col items-center">

        {cameraOn && (
          <video ref={videoRef} autoPlay playsInline className="w-full h-64 object-cover rounded-xl mb-4" />
        )}

        {!cameraOn && imagePreview && (
          <img src={imagePreview} className="w-full h-64 object-cover rounded-xl mb-4" />
        )}

        {!cameraOn && !imagePreview && (
          <div className="w-full h-64 flex items-center justify-center bg-purple-50 rounded-xl mb-4 border border-purple-200">
            <p className="text-gray-500">No image selected</p>
          </div>
        )}

        {cameraOn ? (
          <button onClick={capturePhoto} className="bg-green-600 text-white px-6 py-3 rounded-xl flex gap-2">
            <Camera /> Capture Photo
          </button>
        ) : (
          <div className="flex gap-3 flex-wrap justify-center">

            <button onClick={() => fileInputRef.current?.click()} className="bg-purple-600 text-white px-5 py-3 rounded-xl flex gap-2">
              <Upload /> Upload
            </button>

            <button onClick={startCamera} className="bg-blue-600 text-white px-5 py-3 rounded-xl flex gap-2">
              <Camera /> Camera
            </button>

            <button onClick={analyzeStress} disabled={!imagePreview || loading} className="bg-green-600 text-white px-5 py-3 rounded-xl flex gap-2">
              Analyze
            </button>

          </div>
        )}

        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleUpload} className="hidden" />
        <canvas ref={canvasRef} className="hidden" />

      </div>

      {loading && (
        <div className="flex gap-2 mt-6 text-purple-700">
          <Loader2 className="animate-spin" />
          Analyzing your stress level...
        </div>
      )}

      {stressResult && (
        <div className="bg-white mt-8 p-6 rounded-xl shadow-lg max-w-xl border-l-4 border-purple-500">
          <h2 className="text-2xl font-bold text-purple-700 mb-2">
            Stress Result
          </h2>

          <p className="text-gray-800 whitespace-pre-line">
            {stressResult}
          </p>
        </div>
      )}

    </div>
  );
};

export default StressAnalysis;
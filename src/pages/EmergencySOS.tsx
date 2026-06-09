import { Phone, MapPin, Brain, Wind, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EmergencySOS = () => {
  const navigate = useNavigate();

  const callHelpline = () => {
    window.location.href = "tel:9152987821";
  };

  const shareLocation = () => {
    alert("Location sharing feature coming soon.");
  };

  const contactAI = () => {
    navigate("/chat-ai");
  };

  const breathingExercise = () => {
    navigate("/breathing-exercise");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 to-purple-100 flex flex-col items-center p-6">

      {/* Back Button */}
      <div className="w-full max-w-4xl mb-6">
        <button
          onClick={() => navigate("/menu")}
          className="flex items-center gap-2 text-purple-700 font-medium"
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-red-600">
          Emergency Support 🚨
        </h1>

        <p className="text-gray-600 mt-2">
          If you're feeling overwhelmed, help is available.
        </p>
      </div>

      {/* Emergency Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">

        {/* Helpline */}
        <div
          onClick={callHelpline}
          className="cursor-pointer bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
        >
          <Phone className="text-red-500 mb-3" size={36} />

          <h2 className="text-xl font-semibold">
            Call Mental Health Helpline
          </h2>

          <p className="text-gray-600 mt-1">
            Speak to a trained counselor immediately.
          </p>

          <p className="text-red-600 font-semibold mt-2">
            9152987821
          </p>
        </div>

        {/* AI Support */}
        <div
          onClick={contactAI}
          className="cursor-pointer bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
        >
          <Brain className="text-purple-600 mb-3" size={36} />

          <h2 className="text-xl font-semibold">
            Talk to AI Support
          </h2>

          <p className="text-gray-600 mt-1">
            Chat with AI to calm your thoughts.
          </p>
        </div>

        {/* Breathing Exercise */}
        <div
          onClick={breathingExercise}
          className="cursor-pointer bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
        >
          <Wind className="text-blue-500 mb-3" size={36} />

          <h2 className="text-xl font-semibold">
            Quick Breathing Exercise
          </h2>

          <p className="text-gray-600 mt-1">
            60-second guided breathing to calm down.
          </p>
        </div>

        {/* Share Location */}
        <div
          onClick={shareLocation}
          className="cursor-pointer bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
        >
          <MapPin className="text-green-600 mb-3" size={36} />

          <h2 className="text-xl font-semibold">
            Share Your Location
          </h2>

          <p className="text-gray-600 mt-1">
            Send your location to a trusted contact.
          </p>
        </div>

      </div>

      {/* Calm Message */}
      <div className="mt-12 text-center max-w-xl">
        <p className="text-gray-700 text-lg">
          You are not alone. Take a deep breath and reach out for support.
        </p>
      </div>

    </div>
  );
};

export default EmergencySOS;
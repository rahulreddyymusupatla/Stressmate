import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lightbulb, ArrowLeft, RefreshCcw } from "lucide-react";

export default function ThoughtReframe() {

  const [thought, setThought] = useState("");
  const [category, setCategory] = useState("Low Confidence");
  const [result, setResult] = useState("");

  const navigate = useNavigate();

  const reframeThought = () => {
    if (!thought.trim()) return;

    const reframed = `
It's okay to feel this way sometimes.

This thought doesn't define your abilities or your worth.
Everyone experiences moments of doubt.

Try to be kind to yourself and remember that growth takes time.
`;

    setResult(reframed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 py-10">

      {/* Back Button */}
      <div className="w-full max-w-3xl mx-auto mb-4 px-2">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-700 hover:text-purple-700 font-medium"
        >
          <ArrowLeft size={18} />
          Back
        </button>
      </div>

      {/* Card */}
      <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <Lightbulb className="text-purple-600" size={30} />
          </div>

          <h1 className="text-3xl font-bold text-purple-700">
            Thought Reframing
          </h1>

          <p className="text-gray-500 mt-1">
            Turn overwhelming thoughts into calmer, balanced ones.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">

          {/* Thought */}
          <div>
            <label className="font-medium text-gray-700">
              Write your thought
            </label>

            <textarea
              rows={4}
              value={thought}
              onChange={(e) => setThought(e.target.value)}
              placeholder="Type what you're thinking..."
              className="w-full mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="font-medium text-gray-700">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full mt-2 p-3 border rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
            >
              <option>Low Confidence</option>
              <option>Overthinking</option>
              <option>Fear of Failure</option>
              <option>Self Doubt</option>
            </select>
          </div>

          {/* Button */}
          <button
            onClick={reframeThought}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-full hover:opacity-90 transition"
          >
            <RefreshCcw size={18} />
            Reframe Thought
          </button>

        </div>

        {/* Result */}
        {result && (
          <div className="mt-6 bg-green-100 border border-green-300 rounded-lg p-5">
            <h3 className="font-semibold text-green-800 mb-2">
              Balanced Thought
            </h3>

            <p className="text-green-900 whitespace-pre-line">
              {result}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
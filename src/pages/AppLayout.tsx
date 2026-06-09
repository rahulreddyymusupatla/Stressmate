import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  title: string;
  children: ReactNode;
  bg?: string;
}

export default function PageLayout({ title, children, bg }: Props) {
  const navigate = useNavigate();

  return (
    <div
      className={`min-h-screen px-8 py-10 ${
        bg || "bg-gradient-to-br from-emerald-50 via-teal-50 to-lime-100"
      }`}
    >
      {/* Back button */}
      <button
        onClick={() => navigate("/menu")}
        className="mb-6 bg-white px-4 py-2 rounded-lg shadow hover:bg-gray-100"
      >
        ← Back
      </button>

      <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">{title}</h1>

        {children}
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // ✅ Separate loading states
  const [nameLoading, setNameLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    const { data } = await supabase.auth.getUser();

    if (data.user) {
      setUser(data.user);
      setName(
        data.user.user_metadata?.full_name ||
        data.user.user_metadata?.name ||
        ""
      );
    }
  };

  // ✅ UPDATE NAME
  const updateName = async () => {
    if (!name.trim()) {
      alert("Enter name first");
      return;
    }

    setNameLoading(true);

    const { error } = await supabase.auth.updateUser({
      data: { full_name: name },
    });

    setNameLoading(false);

    if (error) {
      alert("❌ Failed to update name");
    } else {
      alert("✅ Name updated successfully");

      // 🔥 refresh user
      getUser();
    }
  };

  // ✅ UPDATE PASSWORD
  const updatePassword = async () => {
    if (!newPassword) {
      alert("Enter new password");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setPasswordLoading(true);

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    setPasswordLoading(false);

    if (error) {
      alert("❌ Failed to update password");
    } else {
      alert("✅ Password updated successfully");
      setNewPassword("");
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-6">

      {/* 🔙 BACK BUTTON (UPDATED STYLE) */}
      <button
        onClick={() => navigate("/menu")}
        className="mb-6 text-gray-700 hover:text-black"
      >
        ← Back
      </button>

      {/* CARD */}
      <div className="flex justify-center">
        <div className="bg-white p-6 rounded-xl shadow w-full max-w-md space-y-5">

          <h2 className="text-2xl font-bold text-center text-purple-700">
            My Profile 👤
          </h2>

          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-500">Email</label>
            <p className="font-semibold">{user?.email}</p>
          </div>

          {/* NAME */}
          <div>
            <label className="text-sm text-gray-500">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            />

            <button
              onClick={updateName}
              disabled={nameLoading}
              className="mt-2 bg-purple-600 text-white px-4 py-1 rounded w-full"
            >
              {nameLoading ? "Updating..." : "Update Name"}
            </button>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-gray-500">Change Password</label>
            <input
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            />

            <button
              onClick={updatePassword}
              disabled={passwordLoading}
              className="mt-2 bg-green-600 text-white px-4 py-1 rounded w-full"
            >
              {passwordLoading ? "Updating..." : "Update Password"}
            </button>
          </div>

          {/* LOGOUT */}
          <button
            onClick={logout}
            className="w-full bg-red-500 text-white py-2 rounded-lg"
          >
            Logout
          </button>

        </div>
      </div>

    </div>
  );
}
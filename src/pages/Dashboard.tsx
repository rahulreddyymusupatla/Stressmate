import { supabase } from "../integrations/supabase";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome to StressMate 🌿</h1>
      <p className="mb-6">You are logged in successfully.</p>

      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
}

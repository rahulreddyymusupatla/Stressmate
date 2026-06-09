import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase, isDemoMode } from "@/integrations/supabase";

interface Props {
  children: JSX.Element;
}

const ProtectedRoute = ({ children }: Props) => {

  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {

    const checkAuth = async () => {

      try {

        // DEMO MODE SUPPORT
        if (isDemoMode && localStorage.getItem("demo-auth") === "true") {
          setAuthenticated(true);
          setLoading(false);
          return;
        }

        // CHECK SUPABASE SESSION
        const { data } = await supabase.auth.getSession();

        if (data?.session) {
          setAuthenticated(true);
        } else {
          setAuthenticated(false);
        }

      } catch (error) {

        console.error("Auth check failed:", error);
        setAuthenticated(false);

      } finally {
        setLoading(false);
      }
    };

    checkAuth();

  }, []);

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }

  // REDIRECT IF NOT AUTHENTICATED
  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import DashboardPage from "@/pages/DashboardPage";

const LandingRoute = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // If already logged in, send straight to dashboard
  if (user) {
    return <Navigate to="/dashboard/overview" replace />;
  }

  return <LandingPage onNavigateToLogin={() => navigate("/login")} />;
};

const HomeRedirect = () => {
  const { user } = useAuth();
  return <Navigate to={user ? "/dashboard/overview" : "/"} replace />;
};

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingRoute />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<LoginPage defaultRole="admin" lockRole />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/dashboard" element={<Navigate to="/dashboard/overview" replace />} />
            <Route path="/dashboard/:section" element={<DashboardPage />} />
            <Route path="*" element={<HomeRedirect />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </div>
  );
}

export default App;
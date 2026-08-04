import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function DashboardHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="border-b border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center gap-3 h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white text-sm font-bold">
            S
          </span>
          <span className="font-semibold text-lg">SkillSetAi</span>
        </Link>
        <span className="ml-auto hidden sm:block text-sm text-secondary">
          {user?.displayName || user?.email}
        </span>
        <button
          onClick={handleLogout}
          className="ml-3 rounded-lg border border-border px-4 py-1.5 text-sm text-secondary hover:text-white hover:border-white/20 transition-colors"
        >
          Sign Out
        </button>
      </div>
    </header>
  );
}

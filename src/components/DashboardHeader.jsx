import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const appLinks = [
  { label: "Dashboard", to: "/app" },
  { label: "Certifications", to: "/certifications" },
  { label: "Interview Prep", to: "/interview-prep" },
  { label: "LeetCode", to: "/leetcode" },
  { label: "Profile", to: "/profile" },
  { label: "Settings", to: "/settings" },
];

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

        <nav className="ml-8 hidden md:flex items-center gap-6">
          {appLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-secondary hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link to="/profile" className="ml-auto hidden sm:block text-sm text-secondary hover:text-white transition-colors">
          {user?.displayName || user?.email}
        </Link>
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

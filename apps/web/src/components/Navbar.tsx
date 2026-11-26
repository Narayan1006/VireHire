import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

export const Navbar: React.FC = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3a9ba8] text-xs font-bold text-white shadow-xs">
              VH
            </span>
            <span>VeriHire</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="/#how-it-works" className="hover:text-slate-900 transition-colors">
              How it Works
            </a>
            <a href="/#evidence" className="hover:text-slate-900 transition-colors">
              Evidence
            </a>
            <a href="/#benchmarks" className="hover:text-slate-900 transition-colors">
              Benchmarks
            </a>
            {token && (
              <Link
                to="/jobs"
                className="text-slate-900 font-semibold hover:text-[#3a9ba8] transition-colors"
              >
                Workspace
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {token ? (
            <div className="flex items-center gap-3">
              <Link to="/jobs" className="md:hidden">
                <Button variant="ghost" size="sm" className="text-xs">
                  Workspace
                </Button>
              </Link>
              <span className="hidden sm:inline-block text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                {user?.email || "Authenticated"}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="text-xs cursor-pointer"
              >
                Log out
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs font-medium border-slate-300 text-slate-800 hover:border-[#3a9ba8] hover:text-[#226e78] hover:bg-[#eaf5f7]/40 cursor-pointer"
                >
                  Register Now
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

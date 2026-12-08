import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  TrendingUp,
  Bell,
  Search,
  HelpCircle,
  Settings,
  LogOut,
  Plus,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { API_BASE_URL, api } from "../api/client";

type ApiState = "checking" | "ok" | "degraded" | "down";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/enquiries", label: "Enquiries", icon: Users, end: false },
  { to: "/predict", label: "What-if Predictor", icon: TrendingUp, end: false },
];

export default function Layout() {
  const [apiState, setApiState] = useState<ApiState>("checking");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const storedUser = (() => {
    try {
      const raw = localStorage.getItem("admissions_user");
      return raw ? (JSON.parse(raw) as { name?: string; role?: string }) : null;
    } catch {
      return null;
    }
  })();

  const userName = storedUser?.name || "Admin";
  const userInitial = userName.charAt(0).toUpperCase();

  useEffect(() => {
    api
      .health()
      .then((h) => setApiState(h.database === "connected" ? "ok" : "degraded"))
      .catch(() => setApiState("down"));
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("admissions_user");
    navigate("/login", { replace: true });
  };

  const isOnline = apiState === "ok" || apiState === "checking";

  return (
    <div className="min-h-screen bg-[#f4f7fb] md:flex font-sans text-slate-800">
      {/* Left Column: White Brand Header + Curved Royal Blue Sidebar */}
      <aside className="md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 flex flex-col bg-white z-30">
        {/* Top-left White Logo Area */}
        <div className="flex items-center justify-between px-6 h-16 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d5bd6] text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-[#1d5bd6] tracking-tight">
              Admissions Desk
            </span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-600 hover:text-slate-900 p-1"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Curved Royal Blue Sidebar Body */}
        <div
          className={`${
            mobileMenuOpen ? "flex" : "hidden"
          } md:flex flex-1 flex-col justify-between bg-[#1d5bd6] text-white rounded-tr-[28px] px-5 py-6 shadow-xl overflow-y-auto`}
        >
          <div>
            {/* White Pill CTA Button */}
            <button
              onClick={() => navigate("/enquiries")}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-white text-[#1d5bd6] hover:bg-blue-50 py-2.5 px-4 text-xs font-bold shadow-md transition cursor-pointer mb-7"
            >
              <Plus className="h-4 w-4" />
              <span>New Enquiry</span>
            </button>

            {/* Navigation Links */}
            <nav className="space-y-1.5" aria-label="Main navigation">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all ${
                        isActive
                          ? "bg-white/20 text-white font-semibold shadow-xs"
                          : "text-blue-100/85 hover:bg-white/10 hover:text-white"
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Bottom Quota / Status Details (matching reference Storage Details) */}
          <div className="mt-8 pt-5 border-t border-white/15 space-y-4 text-xs">
            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200/80">
              Conversion Details
            </p>

            <div>
              <div className="flex items-center justify-between text-[11px] text-blue-100 mb-1.5">
                <span>Monthly Target</span>
                <span className="font-semibold text-white">68%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                <div className="h-full w-[68%] rounded-full bg-white" />
              </div>
              <p className="text-[10px] text-blue-200/80 mt-1">48 of 70 admissions</p>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-blue-100 mb-1.5">
                <span>Follow-ups Done</span>
                <span className="font-semibold text-white">82%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                <div className="h-full w-[82%] rounded-full bg-white" />
              </div>
              <p className="text-[10px] text-blue-200/80 mt-1">92 of 112 scheduled</p>
            </div>

            <div
              className="flex items-center justify-between pt-1 text-[11px] text-white/90"
              title={`API: ${API_BASE_URL || "Local"}`}
            >
              <span className="flex items-center gap-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOnline ? "bg-emerald-300" : "bg-rose-300"
                  }`}
                />
                {isOnline ? "API Online" : "API Offline"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between bg-white px-6 md:px-10 border-b border-slate-100">
          {/* Search Bar */}
          <div className="relative w-full max-w-md hidden sm:block">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search enquiries, students, courses..."
              className="w-full rounded-full bg-slate-100/90 py-2 pl-10 pr-4 text-xs text-slate-700 outline-none focus:bg-white focus:ring-2 focus:ring-[#1d5bd6]/20 transition"
            />
          </div>

          {/* Right Header Icons & User */}
          <div className="flex items-center gap-3 ml-auto">
            <button
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
            </button>
            <button
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition hidden sm:inline-flex"
              aria-label="Help"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
            <button
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition hidden sm:inline-flex"
              aria-label="Settings"
            >
              <Settings className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <span className="text-xs font-semibold text-slate-700 hidden sm:inline">
                {userName}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d5bd6] text-white text-xs font-bold shadow-xs">
                {userInitial}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-6 py-6 md:px-10 md:py-8 overflow-y-auto bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

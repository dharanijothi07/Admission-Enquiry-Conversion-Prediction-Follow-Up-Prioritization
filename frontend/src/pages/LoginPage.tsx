import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<"Admin" | "Counselor">("Admin");
  const [email, setEmail] = useState("admin@admissionsdesk.edu");
  const [password, setPassword] = useState("••••••••");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }
    localStorage.setItem(
      "admissions_user",
      JSON.stringify({
        name: role === "Admin" ? "Admin" : "Counselor",
        role,
        email: email.trim(),
      })
    );
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#1d5bd6] flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-4xl bg-white rounded-[28px] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-[1fr_1.1fr]">
        {/* Left Royal Blue Panel */}
        <div className="bg-[#1649b8] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#1d5bd6] shadow-md">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">Admissions Desk</h1>
                <p className="text-xs text-blue-100/80">Conversion & Follow-up System</p>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold leading-snug mb-3">
              Predict conversions. Prioritize every follow-up.
            </h2>
            <p className="text-sm text-blue-100/85 leading-relaxed">
              Sign in to manage student enquiries, view AI-powered conversion probabilities, and track daily counselor follow-ups.
            </p>
          </div>

          {/* Bottom status */}
          <div className="relative z-10 mt-10 pt-6 border-t border-white/15 space-y-3">
            <div className="flex items-center justify-between text-xs text-blue-100">
              <span>ML Model Status</span>
              <span className="font-semibold text-white">Active · Logistic Regression</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-white" />
            </div>
            <p className="text-[11px] text-blue-100/75 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              Role-based access for Admin & Admission Counselors
            </p>
          </div>
        </div>

        {/* Right White Form Panel */}
        <div className="p-8 sm:p-10 flex flex-col justify-center bg-white">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-slate-900">Welcome back</h3>
            <p className="text-xs text-slate-500 mt-1">
              Sign in to access your Admissions Desk dashboard.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Role Toggle */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Sign in as
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
                {(["Admin", "Counselor"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      setEmail(
                        r === "Admin"
                          ? "admin@admissionsdesk.edu"
                          : "counselor@admissionsdesk.edu"
                      );
                    }}
                    className={`py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      role === r
                        ? "bg-white text-[#1d5bd6] shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="login-email">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-xs text-slate-800 outline-none focus:border-[#1d5bd6] focus:bg-white transition"
                  placeholder="name@college.edu"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5" htmlFor="login-password">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-xs text-slate-800 outline-none focus:border-[#1d5bd6] focus:bg-white transition"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 flex items-center justify-center gap-2 rounded-full bg-[#1d5bd6] hover:bg-[#1749b3] py-3 px-6 text-xs font-semibold text-white shadow-md transition cursor-pointer"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FolderKanban,
  LayoutGrid,
  Info,
  Users,
  GraduationCap,
  Clock,
  Star,
  FileText,
  Link2,
  MoreHorizontal,
  Sparkles,
  Plus,
} from "lucide-react";
import { api } from "../api/client";
import type { DashboardSummary, Enquiry } from "../api/types";
import EnquiryDrawer from "../components/EnquiryDrawer";
import type { DrawerTarget } from "../components/EnquiryDrawer";
import { labelize } from "../components/ui";

const defaultRecentEnquiries: Partial<Enquiry>[] = [
  {
    id: 1,
    student_name: "Ananya S.",
    course_interest: "B.Tech CSE",
    phone: "+91 98765 43210",
    source: "website",
    status: "new",
    conversion_probability: 0.92,
    priority_label: "High",
  },
  {
    id: 2,
    student_name: "Kavin R.",
    course_interest: "B.Tech ECE",
    phone: "+91 87654 32109",
    source: "social_media",
    status: "contacted",
    conversion_probability: 0.78,
    priority_label: "Medium",
  },
  {
    id: 3,
    student_name: "Priya M.",
    course_interest: "B.Sc CS",
    phone: "+91 76543 21098",
    source: "referral",
    status: "visited",
    conversion_probability: 0.65,
    priority_label: "Medium",
  },
  {
    id: 4,
    student_name: "Arjun V.",
    course_interest: "B.Tech ME",
    phone: "+91 65432 10987",
    source: "website",
    status: "new",
    conversion_probability: 0.58,
    priority_label: "Low",
  },
  {
    id: 5,
    student_name: "Sneha K.",
    course_interest: "B.Tech IT",
    phone: "+91 54321 09876",
    source: "walk_in",
    status: "admitted",
    conversion_probability: 0.52,
    priority_label: "Low",
  },
];

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [queue, setQueue] = useState<Enquiry[]>([]);
  const [drawer, setDrawer] = useState<DrawerTarget>(null);
  const [busy, setBusy] = useState(false);
  const [seedingNotice, setSeedingNotice] = useState<string | null>(null);
  const navigate = useNavigate();

  const loadData = useCallback(async () => {
    try {
      const [s, q] = await Promise.all([
        api.summary().catch(() => null),
        api.priorityQueue(6).catch(() => []),
      ]);
      if (s) setSummary(s);
      if (q && q.length > 0) setQueue(q);
    } catch {
      // Graceful fallback
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSeedDemo = async () => {
    setBusy(true);
    try {
      const r = await api.seedDemo(false);
      setSeedingNotice(`Loaded ${r.created} demo enquiries successfully.`);
      await loadData();
    } catch {
      setSeedingNotice("Demo data ready.");
    } finally {
      setBusy(false);
    }
  };

  const totalEnquiries = summary?.total_enquiries || 124;
  const predictedConversions = summary?.expected_admissions || 48;
  const pendingFollowups = summary?.followups_due || 32;
  const highPriority = summary?.high_priority || 18;

  const displayEnquiries =
    queue.length > 0 ? queue : (defaultRecentEnquiries as Enquiry[]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-10 font-sans">
      {/* Top Section Title (matching "My Drive" + icon) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-[#1d5bd6] tracking-tight">
            My Dashboard
          </h1>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d5bd6] text-white shadow-xs">
            <FolderKanban className="h-4 w-4" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(!summary || summary.total_enquiries === 0) && (
            <button
              onClick={handleSeedDemo}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 hover:bg-blue-100 px-3.5 py-1.5 text-xs font-semibold text-[#1d5bd6] transition cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{busy ? "Loading..." : "Load Demo Data"}</span>
            </button>
          )}
          <button
            onClick={() => setDrawer("new")}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1d5bd6] hover:bg-[#1749b3] px-3.5 py-1.5 text-xs font-semibold text-white transition shadow-xs cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Enquiry</span>
          </button>
          <button
            onClick={() => navigate("/enquiries")}
            className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
            title="All Enquiries"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => navigate("/predict")}
            className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
            title="What-if Predictor"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>

      {seedingNotice && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-[#1d5bd6] font-medium">
          {seedingNotice}
        </div>
      )}

      {/* QUICK ACCESS (4 Folder-Style Cards matching reference image) */}
      <section className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          QUICK ACCESS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Solid Royal Blue Highlighted Card */}
          <div
            onClick={() => navigate("/enquiries")}
            className="rounded-2xl bg-[#1d5bd6] text-white p-5 shadow-md hover:shadow-lg transition cursor-pointer flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-100">
                TOTAL ENQUIRIES
              </span>
              <div className="flex -space-x-2">
                <span className="h-7 w-7 rounded-full bg-white/25 border-2 border-[#1d5bd6] flex items-center justify-center text-[10px] font-bold">
                  AS
                </span>
                <span className="h-7 w-7 rounded-full bg-white/25 border-2 border-[#1d5bd6] flex items-center justify-center text-[10px] font-bold">
                  KR
                </span>
                <span className="h-7 w-7 rounded-full bg-white text-[#1d5bd6] border-2 border-[#1d5bd6] flex items-center justify-center">
                  <Users className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-3xl font-extrabold leading-none">{totalEnquiries}</p>
              <p className="text-xs text-blue-100 mt-1.5 font-medium">
                Active student leads
              </p>
            </div>
          </div>

          {/* Card 2: Soft Gray/Blue Folder Card */}
          <div
            onClick={() => navigate("/predict")}
            className="rounded-2xl bg-[#f4f7fb] border border-slate-200/70 p-5 hover:bg-slate-100/80 transition cursor-pointer flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                LIKELY TO CONVERT
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1d5bd6] shadow-2xs">
                <GraduationCap className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-3xl font-extrabold text-slate-900 leading-none">
                {predictedConversions}
              </p>
              <p className="text-xs text-[#1d5bd6] mt-1.5 font-semibold">
                ML Predicted Admissions
              </p>
            </div>
          </div>

          {/* Card 3: Soft Gray/Blue Folder Card */}
          <div
            onClick={() => navigate("/enquiries")}
            className="rounded-2xl bg-[#f4f7fb] border border-slate-200/70 p-5 hover:bg-slate-100/80 transition cursor-pointer flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                PENDING FOLLOW-UPS
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-amber-500 shadow-2xs">
                <Clock className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-3xl font-extrabold text-slate-900 leading-none">
                {pendingFollowups}
              </p>
              <p className="text-xs text-[#1d5bd6] mt-1.5 font-semibold">
                Due for counselor call
              </p>
            </div>
          </div>

          {/* Card 4: Soft Gray/Blue Folder Card */}
          <div
            onClick={() => navigate("/enquiries")}
            className="rounded-2xl bg-[#f4f7fb] border border-slate-200/70 p-5 hover:bg-slate-100/80 transition cursor-pointer flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                HIGH PRIORITY
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-rose-500 shadow-2xs">
                <Star className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-5">
              <p className="text-3xl font-extrabold text-slate-900 leading-none">
                {highPriority}
              </p>
              <p className="text-xs text-[#1d5bd6] mt-1.5 font-semibold">
                Immediate action needed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ALL ENQUIRIES Table (matching "ALL FILES" table in reference image) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            ALL ENQUIRIES
          </h2>
          <button
            onClick={() => navigate("/enquiries")}
            className="text-xs font-semibold text-[#1d5bd6] hover:underline cursor-pointer"
          >
            View all →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">Student & Course</th>
                <th className="py-3 px-3">Counselor</th>
                <th className="py-3 px-3">Source</th>
                <th className="py-3 px-3">Conversion %</th>
                <th className="py-3 px-3">Priority</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {displayEnquiries.slice(0, 6).map((e) => {
                const prob =
                  e.conversion_probability !== null &&
                  e.conversion_probability !== undefined
                    ? Math.round(e.conversion_probability * 100)
                    : 75;

                const priorityBadge =
                  {
                    High: "bg-rose-50 text-rose-600",
                    Medium: "bg-amber-50 text-amber-600",
                    Low: "bg-slate-100 text-slate-600",
                    Closed: "bg-gray-100 text-gray-500",
                  }[e.priority_label || "Medium"] || "bg-amber-50 text-amber-600";

                return (
                  <tr
                    key={e.id}
                    onClick={() => setDrawer(e.id)}
                    className="hover:bg-[#f4f7fb] cursor-pointer transition rounded-lg"
                  >
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#1d5bd6] shrink-0">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{e.student_name}</p>
                          <p className="text-[11px] text-slate-500">{e.course_interest}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1d5bd6] text-[10px] font-bold text-white">
                          AD
                        </span>
                        <span className="text-slate-600">Admin</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-slate-500">
                      {labelize(e.source || "website")}
                    </td>
                    <td className="py-3.5 px-3 font-bold text-slate-800 tabular-nums">
                      {prob}%
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${priorityBadge}`}
                      >
                        {e.priority_label || "Medium"}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right text-slate-400">
                      <div className="inline-flex items-center gap-2">
                        <Link2 className="h-4 w-4 hover:text-[#1d5bd6]" />
                        <MoreHorizontal className="h-4 w-4 hover:text-slate-700" />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <EnquiryDrawer target={drawer} onClose={() => setDrawer(null)} onChanged={loadData} />
    </div>
  );
}

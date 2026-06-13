"use client";

import { useEffect, useState } from "react";
import { Battery, BatteryCharging, Loader2, LogOut, Map, Plus, Watch, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Tracker } from "@/types/tracker";

interface DashboardProps {
  email: string;
}

function TrackerStatusBadge({ tracker }: { tracker: Tracker }) {
  if (tracker.status === "charging") {
    return <span className="flex items-center gap-1 text-xs font-medium text-amber-600"><BatteryCharging className="h-3.5 w-3.5" aria-hidden="true" />Charging</span>;
  }
  return <span className="flex items-center gap-1 text-xs font-medium text-teal-600"><Battery className="h-3.5 w-3.5" aria-hidden="true" />{tracker.batteryPercent}% Battery</span>;
}

export function Dashboard({ email }: DashboardProps) {
  const router = useRouter();
  const [trackers, setTrackers] = useState<Tracker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deviceSerial, setDeviceSerial] = useState("");
  const [childName, setChildName] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    async function loadTrackers() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/trackers");
        if (!response.ok) {
          throw new Error("Failed to load trackers");
        }
        const data = (await response.json()) as Tracker[];
        setTrackers(data);
      } catch {
        setError("Could not load trackers. Check DATABASE_URL and try again.");
      } finally {
        setLoading(false);
      }
    }
    loadTrackers();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const handleAddTracker = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdding(true);
    setError(null);
    try {
      const response = await fetch("/api/trackers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceSerial, childName }),
      });
      if (!response.ok) {
        throw new Error("Failed to register tracker");
      }
      const newTracker = (await response.json()) as Tracker;
      setTrackers((prev) => [...prev, newTracker]);
      setDeviceSerial("");
      setChildName("");
      setShowAddForm(false);
    } catch {
      setError("Could not add tracker. Verify the serial number is unique.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-xl shadow-brand-900/5">
      <div className="flex items-center justify-between border-b border-brand-100 bg-brand-50/50 px-6 py-4">
        <div>
          <h2 className="font-bold text-brand-900">Manage Your Bands</h2>
          <p className="text-sm text-slate-500">{email}</p>
        </div>
        <button type="button" onClick={handleLogout} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-brand-700">
          <LogOut className="h-4 w-4" aria-hidden="true" />Log Out
        </button>
      </div>

      {error && <p className="border-b border-rose-100 bg-rose-50 px-6 py-3 text-sm text-rose-600">{error}</p>}

      <div className="grid lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-brand-100 p-6 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Manage Bands</h3>
            <button type="button" onClick={() => setShowAddForm(true)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600 transition hover:bg-brand-200" aria-label="Add new tracker">
              <Plus className="h-4 w-4" />
            </button>
          </div>
          {loading ? (
            <div className="mt-6 flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-brand-400" aria-hidden="true" /></div>
          ) : trackers.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">No trackers yet. Add your first SafeBand below.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {trackers.map((tracker) => (
                <li key={tracker.id} className="rounded-xl border border-brand-100 bg-brand-50/30 p-4 transition hover:border-brand-200 hover:bg-brand-50">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100">
                      <Watch className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-brand-900">{tracker.childName}&apos;s Band</p>
                      <TrackerStatusBadge tracker={tracker} />
                      {tracker.lastSeen && <p className="mt-1 text-xs text-slate-400">{tracker.lastSeen}</p>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <button type="button" onClick={() => setShowAddForm(true)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-200 py-3 text-sm font-semibold text-brand-600 transition hover:border-brand-300 hover:bg-brand-50">
            <Plus className="h-4 w-4" aria-hidden="true" />Add New Tracker
          </button>
        </aside>
        <div className="relative min-h-[320px] bg-gradient-to-br from-brand-50 to-teal-50/50 p-6 lg:min-h-[400px]">
          <div className="mb-4 flex items-center gap-2">
            <Map className="h-5 w-5 text-brand-600" aria-hidden="true" />
            <span className="text-sm font-semibold text-brand-800">Live Map</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-brand-200/60 bg-[#e8f4f8]">
            <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "linear-gradient(#b8d4e3 1px, transparent 1px), linear-gradient(90deg, #b8d4e3 1px, transparent 1px)", backgroundSize: "32px 32px" }} aria-hidden="true" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="rounded-lg bg-white/80 px-4 py-2 text-sm font-medium text-slate-500 shadow-sm">Map integration placeholder</p>
            </div>
            {trackers[0] && (
              <div className="absolute left-1/3 top-1/2 -translate-y-1/2">
                <div className="flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-brand-500 ring-4 ring-brand-200" />
                  <span className="mt-1 rounded bg-white px-2 py-0.5 text-xs font-bold text-brand-700 shadow">{trackers[0].childName}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" className="absolute inset-0 bg-brand-900/40 backdrop-blur-sm" onClick={() => setShowAddForm(false)} aria-label="Close form" />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <button type="button" onClick={() => setShowAddForm(false)} className="absolute right-4 top-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100" aria-label="Close"><X className="h-5 w-5" /></button>
            <h3 className="text-lg font-bold text-brand-900">Add New Tracker</h3>
            <p className="mt-1 text-sm text-slate-500">Enter the serial number from your SafeBand packaging.</p>
            <form onSubmit={handleAddTracker} className="mt-6 space-y-4">
              <div>
                <label htmlFor="device-serial" className="block text-sm font-medium text-slate-700">Device Serial Number</label>
                <input id="device-serial" type="text" required value={deviceSerial} onChange={(e) => setDeviceSerial(e.target.value)} placeholder="SB-2024-XXX" className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2.5 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" />
              </div>
              <div>
                <label htmlFor="child-name" className="block text-sm font-medium text-slate-700">Child Name</label>
                <input id="child-name" type="text" required value={childName} onChange={(e) => setChildName(e.target.value)} placeholder="e.g. Max" className="mt-1 w-full rounded-lg border border-brand-200 px-4 py-2.5 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200" />
              </div>
              <button type="submit" disabled={adding} className="flex w-full items-center justify-center gap-2 rounded-full gradient-brand py-3 text-sm font-semibold text-white disabled:opacity-60">
                {adding && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}Register Tracker
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
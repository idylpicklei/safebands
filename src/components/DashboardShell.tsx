import Link from "next/link";
import { Shield } from "lucide-react";
import { Dashboard } from "@/components/Dashboard";

interface DashboardShellProps {
  email: string;
}

export function DashboardShell({ email }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-brand-50/30">
      <header className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl gradient-brand">
              <Shield className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold text-brand-800">SafeBand</span>
          </Link>
          <span className="text-sm text-slate-500">Parent Dashboard</span>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Dashboard email={email} />
      </main>
    </div>
  );
}
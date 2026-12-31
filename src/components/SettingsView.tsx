import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { AppSettings } from '../types/invoice';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (role: string, threshold: number) => void;
  onResetDemo: () => void;
}

export function SettingsView({
  settings,
  onUpdateSettings,
  onResetDemo,
}: SettingsViewProps) {
  const [role, setRole] = useState(settings.role);
  const [threshold, setThreshold] = useState(String(settings.approvalThreshold));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Math.max(0, Number(threshold) || 1000);
    onUpdateSettings(role, parsed);
  };

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">
          Configure your demo reviewer role and approval threshold.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
      >
        <div>
          <label
            htmlFor="settings-role"
            className="block text-xs font-medium uppercase tracking-wider text-slate-500"
          >
            Reviewer role
          </label>
          <select
            id="settings-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500"
          >
            <option value="Finance & Ops">Finance &amp; Ops</option>
            <option value="Controller / Approver">Controller / Approver</option>
            <option value="Operations Lead">Operations Lead</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="settings-threshold"
            className="block text-xs font-medium uppercase tracking-wider text-slate-500"
          >
            Approval threshold (USD)
          </label>
          <input
            id="settings-threshold"
            type="number"
            min={0}
            step={100}
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
        >
          Save settings
        </button>
      </form>

      <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Reset sample workspace
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Restore original demo invoices, clear saved corrections, and reset
            the audit log.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDemo}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer self-start"
        >
          <RotateCcw className="h-4 w-4" />
          Reset demo
        </button>
      </div>
    </div>
  );
}

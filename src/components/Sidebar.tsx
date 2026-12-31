import {
  AlertTriangle,
  FileCheck2,
  FlaskConical,
  History,
  Inbox,
  Layers,
  LayoutDashboard,
  Play,
  RotateCcw,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import type { NavSection } from '../types/invoice';

interface SidebarProps {
  activeNav: NavSection;
  onSelectNav: (nav: NavSection) => void;
  exceptionCount: number;
  onStartDemo: () => void;
  onResetDemo: () => void;
}

export function Sidebar({
  activeNav,
  onSelectNav,
  exceptionCount,
  onStartDemo,
  onResetDemo,
}: SidebarProps) {
  const navItems: {
    id: NavSection;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'trust_center', label: 'Trust Center', icon: ShieldCheck },
    { id: 'inbox', label: 'Invoice inbox', icon: Inbox },
    {
      id: 'exceptions',
      label: 'Exceptions',
      icon: AlertTriangle,
      badge: exceptionCount > 0 ? exceptionCount : undefined,
    },
    { id: 'scenario_lab', label: 'Scenario Lab', icon: FlaskConical },
    { id: 'rollout_lab', label: 'Rollout Lab', icon: Layers },
    { id: 'audit', label: 'Decision Ledger', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white flex flex-col justify-between">
      <div className="p-4">
        <div className="flex items-center justify-between px-2 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-white">
              <FileCheck2 className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              Proofline
            </span>
          </div>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-600">
            Demo data
          </span>
        </div>

        <nav className="mt-4 flex md:flex-col gap-1 overflow-x-auto pb-1 md:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav(item.id)}
                className={`flex items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}
                  />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="hidden md:block p-4 border-t border-slate-100 space-y-2">
        <button
          type="button"
          onClick={onStartDemo}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          Start Product Demo
        </button>
        <button
          type="button"
          onClick={onResetDemo}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset demo
        </button>
      </div>
    </aside>
  );
}

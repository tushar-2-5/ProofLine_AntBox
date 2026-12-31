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

interface NavGroup {
  label: string;
  items: {
    id: NavSection;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[];
}

export function Sidebar({
  activeNav,
  onSelectNav,
  exceptionCount,
  onStartDemo,
  onResetDemo,
}: SidebarProps) {
  const groups: NavGroup[] = [
    {
      label: 'WORKSPACE',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'inbox', label: 'Invoice Inbox', icon: Inbox },
        {
          id: 'exceptions',
          label: 'Exceptions',
          icon: AlertTriangle,
          badge: exceptionCount > 0 ? exceptionCount : undefined,
        },
      ],
    },
    {
      label: 'INTELLIGENCE',
      items: [
        { id: 'trust_center', label: 'Trust Center', icon: ShieldCheck },
        { id: 'scenario_lab', label: 'Scenario Lab', icon: FlaskConical },
      ],
    },
    {
      label: 'GOVERNANCE',
      items: [
        { id: 'audit', label: 'Decision Ledger', icon: History },
        { id: 'rollout_lab', label: 'Rollout Lab', icon: Layers },
      ],
    },
    {
      label: 'OTHER',
      items: [{ id: 'settings', label: 'Settings', icon: Settings }],
    },
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 bg-[#0F172A] text-slate-200 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800">
      <div className="p-4">
        <div className="flex items-center justify-between px-2 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#465CF5] text-white shadow-sm">
              <FileCheck2 className="h-4 w-4" />
            </div>
            <div>
              <span className="text-sm font-semibold tracking-tight text-white block leading-none">
                Proofline
              </span>
              <span className="text-[10px] font-medium text-slate-400">
                Evidence-First Copilot
              </span>
            </div>
          </div>
          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-300">
            Demo
          </span>
        </div>

        <nav className="mt-5 flex md:flex-col gap-5 overflow-x-auto pb-1 md:pb-0">
          {groups.map((group) => (
            <div key={group.label} className="flex md:flex-col gap-1 shrink-0">
              <p className="hidden md:block px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {group.label}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectNav(item.id)}
                    className={`flex items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#465CF5] text-white shadow-xs'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 ${isActive ? 'text-white' : 'text-slate-400'}`}
                      />
                      {item.label}
                    </span>
                    {item.badge !== undefined && (
                      <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-300 tabular-nums">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      <div className="hidden md:block p-4 border-t border-slate-800 space-y-2">
        <button
          type="button"
          onClick={onStartDemo}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#465CF5] px-3 py-2 text-xs font-medium text-white hover:bg-[#384ce0] transition-colors cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          Start Product Demo
        </button>
        <button
          type="button"
          onClick={onResetDemo}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset demo
        </button>
      </div>
    </aside>
  );
}

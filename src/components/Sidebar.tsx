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
    <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-[#E5EAF1] bg-white flex flex-col justify-between">
      <div className="p-4">
        <div className="flex items-center justify-between px-2 pb-4 border-b border-[#E5EAF1]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#465CF5] text-white shadow-xs">
              <FileCheck2 className="h-4 w-4" />
            </div>
            <div>
              <span className="text-sm font-semibold tracking-tight text-[#152238] block leading-none">
                Proofline
              </span>
              <span className="text-[10px] font-medium text-[#68758A]">
                Evidence-First Copilot
              </span>
            </div>
          </div>
          <span className="rounded-md bg-[#F5F7FB] border border-[#E5EAF1] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#68758A]">
            Demo
          </span>
        </div>

        <nav className="mt-4 flex md:flex-col gap-4 overflow-x-auto pb-1 md:pb-0">
          {groups.map((group) => (
            <div key={group.label} className="flex md:flex-col gap-1 shrink-0">
              <p className="hidden md:block px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#68758A]">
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
                        ? 'bg-[#465CF5]/10 text-[#465CF5]'
                        : 'text-[#68758A] hover:bg-[#F5F7FB] hover:text-[#152238]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 ${isActive ? 'text-[#465CF5]' : 'text-[#68758A]'}`}
                      />
                      {item.label}
                    </span>
                    {item.badge !== undefined && (
                      <span className="rounded-full bg-[#C58A28]/15 px-2 py-0.5 text-xs font-semibold text-[#C58A28] tabular-nums">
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

      <div className="hidden md:block p-4 border-t border-[#E5EAF1] space-y-2">
        <button
          type="button"
          onClick={onStartDemo}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#465CF5] px-3 py-2 text-xs font-medium text-white hover:bg-[#384ce0] transition-colors cursor-pointer shadow-xs"
        >
          <Play className="h-3.5 w-3.5" />
          Start Product Demo
        </button>
        <button
          type="button"
          onClick={onResetDemo}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-medium text-[#68758A] hover:bg-[#F5F7FB] hover:text-[#152238] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset demo
        </button>
      </div>
    </aside>
  );
}

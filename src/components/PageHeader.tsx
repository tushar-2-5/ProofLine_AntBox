import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  badge?: string;
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  badge,
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E5EAF1] pb-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#465CF5]">
          {eyebrow}
        </p>
        <div className="mt-1 flex items-center gap-2.5 flex-wrap">
          <h1 className="text-2xl font-semibold tracking-tight text-[#152238]">
            {title}
          </h1>
          {badge && (
            <span className="rounded-md bg-white border border-[#E5EAF1] px-2 py-0.5 text-[11px] font-medium text-[#68758A]">
              {badge}
            </span>
          )}
        </div>
        {subtitle && (
          <p className="mt-0.5 text-sm text-[#68758A]">{subtitle}</p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}

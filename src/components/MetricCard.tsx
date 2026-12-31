import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: ReactNode;
  icon: LucideIcon;
  tone?: 'neutral' | 'accent' | 'verified' | 'warning';
  onClick?: () => void;
}

const TONE_CLASSES = {
  neutral: 'bg-[#F5F7FB] text-[#68758A]',
  accent: 'bg-[#465CF5]/10 text-[#465CF5]',
  verified: 'bg-[#16866A]/10 text-[#16866A]',
  warning: 'bg-[#C58A28]/10 text-[#C58A28]',
};

export function MetricCard({
  label,
  value,
  subtext,
  icon: Icon,
  tone = 'neutral',
  onClick,
}: MetricCardProps) {
  const Wrapper = onClick ? 'button' : 'div';
  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`rounded-xl border border-[#E5EAF1] bg-white p-5 text-left shadow-2xs transition-colors ${
        onClick ? 'hover:border-[#465CF5]/50 cursor-pointer w-full' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#68758A]">
          {label}
        </span>
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-lg ${TONE_CLASSES[tone]}`}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold text-[#152238] tabular-nums">
        {value}
      </p>
      {subtext && <div className="mt-1 text-xs text-[#68758A]">{subtext}</div>}
    </Wrapper>
  );
}

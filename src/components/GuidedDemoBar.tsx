import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { DEMO_STEPS } from '../data/demoSteps';

interface GuidedDemoBarProps {
  currentStep: number;
  onPrev: () => void;
  onNext: () => void;
  onExit: () => void;
}

export function GuidedDemoBar({
  currentStep,
  onPrev,
  onNext,
  onExit,
}: GuidedDemoBarProps) {
  const step = DEMO_STEPS[currentStep];
  if (!step) return null;

  return (
    <div className="mb-5 rounded-xl border border-indigo-200 bg-indigo-50/90 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-start gap-2.5">
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-white mt-0.5">
          <Play className="h-3.5 w-3.5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-indigo-950">
            Guided Demo ({currentStep + 1}/{DEMO_STEPS.length}) · {step.title}
          </p>
          <p className="text-xs text-indigo-800">{step.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        <button
          type="button"
          disabled={currentStep === 0}
          onClick={onPrev}
          className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-50 disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back
        </button>
        <button
          type="button"
          disabled={currentStep === DEMO_STEPS.length - 1}
          onClick={onNext}
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-40 cursor-pointer"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit guided demo"
          className="rounded-lg p-1.5 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

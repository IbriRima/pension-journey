import { Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface WizardShellProps {
  currentStep: number;
  children: React.ReactNode;
}

const stepKeys = [
  "stepLanguage",
  "stepPersonal",
  "stepEmployment",
  "stepPension",
  "stepGoals",
  "stepRecommendation",
  "stepPayment",
  "stepContract",
  "stepConfirmation",
] as const;

export function WizardShell({ currentStep, children }: WizardShellProps) {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      {/* Progress bar */}
      {currentStep > 0 && currentStep < stepKeys.length - 1 && (
        <div className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 py-3">
            {/* Mobile: simple bar */}
            <div className="sm:hidden">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                <span>{t(stepKeys[currentStep] as any)}</span>
                <span>{currentStep} / {stepKeys.length - 2}</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${(currentStep / (stepKeys.length - 2)) * 100}%` }}
                />
              </div>
            </div>

            {/* Desktop: step indicators */}
            <div className="hidden sm:flex items-center justify-between">
              {stepKeys.slice(1, -1).map((key, i) => {
                const stepNum = i + 1;
                const isCompleted = stepNum < currentStep;
                const isCurrent = stepNum === currentStep;
                return (
                  <div key={key} className="flex items-center flex-1 last:flex-initial">
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300",
                          isCompleted && "bg-blue-600 text-white",
                          isCurrent && "bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-900",
                          !isCompleted && !isCurrent && "bg-slate-100 dark:bg-slate-800 text-slate-400"
                        )}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
                      </div>
                      <span
                        className={cn(
                          "text-[10px] mt-1 whitespace-nowrap transition-colors",
                          (isCurrent || isCompleted) ? "text-blue-600 font-medium" : "text-slate-400"
                        )}
                      >
                        {t(key as any)}
                      </span>
                    </div>
                    {i < stepKeys.length - 3 && (
                      <div className={cn(
                        "flex-1 h-0.5 mx-2 mt-[-12px] rounded-full transition-colors",
                        isCompleted ? "bg-blue-600" : "bg-slate-200 dark:bg-slate-700"
                      )} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        {children}
      </div>
    </div>
  );
}

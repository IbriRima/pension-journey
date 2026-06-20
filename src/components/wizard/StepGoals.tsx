import { useI18n } from "@/lib/i18n";
import { InputField, ToggleField, StepHeader, StepNavigation } from "./FormField";
import { Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
}

const riskOptions = ["conservative", "balanced", "growth"] as const;
const priorityOptions = ["tax", "flexibility", "guarantee", "returns"] as const;

export function StepGoals({ data, onUpdate, onNext, onBack }: Props) {
  const { t } = useI18n();
  const set = (key: string, value: any) => onUpdate({ ...data, [key]: value });

  const isValid = data.retirementAge && data.riskTolerance;

  const riskIcons = { conservative: "🛡️", balanced: "⚖️", growth: "📈" };
  const prioIcons = { tax: "💰", flexibility: "🔄", guarantee: "🔒", returns: "📊" };
  const prioKeys = { tax: "prioTax", flexibility: "prioFlex", guarantee: "prioGuarantee", returns: "prioReturns" } as const;

  return (
    <div>
      <StepHeader
        title={t("stepGoals")}
        icon={<Target className="w-6 h-6 text-blue-600" />}
      />

      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            label={t("retirementAge")}
            required
            type="number"
            value={data.retirementAge ?? ""}
            onChange={(v) => set("retirementAge", Number(v))}
            placeholder="67"
          />
          <InputField
            label={t("targetPension")}
            type="number"
            value={data.targetPension ?? ""}
            onChange={(v) => set("targetPension", Number(v))}
            placeholder="2000"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">
            {t("riskTolerance")} <span className="text-red-500">*</span>
          </label>
          <div className="space-y-3">
            {riskOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => set("riskTolerance", opt)}
                className={cn(
                  "w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all",
                  data.riskTolerance === opt
                    ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/30"
                    : "border-slate-200 dark:border-slate-700 hover:border-blue-300"
                )}
              >
                <span className="text-xl">{riskIcons[opt]}</span>
                <span className="text-sm font-medium text-slate-900 dark:text-white">{t(opt)}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">
            {t("priority")}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {priorityOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => set("priority", opt)}
                className={cn(
                  "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                  data.priority === opt
                    ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/30"
                    : "border-slate-200 dark:border-slate-700 hover:border-blue-300"
                )}
              >
                <span className="text-2xl">{prioIcons[opt]}</span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{t(prioKeys[opt])}</span>
              </button>
            ))}
          </div>
        </div>

        <ToggleField
          label={t("esgPreference")}
          description={t("esgDesc")}
          value={!!data.esgPreference}
          onChange={(v) => set("esgPreference", v)}
        />
      </div>

      <StepNavigation onNext={onNext} onBack={onBack} nextDisabled={!isValid} />
    </div>
  );
}

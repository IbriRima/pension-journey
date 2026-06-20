import { useI18n } from "@/lib/i18n";
import { InputField, ToggleField, StepHeader, StepNavigation } from "./FormField";
import { PiggyBank } from "lucide-react";

interface Props {
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepPension({ data, onUpdate, onNext, onBack }: Props) {
  const { t } = useI18n();
  const set = (key: string, value: any) => onUpdate({ ...data, [key]: value });

  return (
    <div>
      <StepHeader
        title={t("stepPension")}
        subtitle={t("pensionSitTitle")}
        icon={<PiggyBank className="w-6 h-6 text-blue-600" />}
      />

      <div className="space-y-4">
        <ToggleField label={t("statutoryPension")} value={!!data.hasStatutory} onChange={(v) => set("hasStatutory", v)} />
        {data.hasStatutory && (
          <div className="ml-4 pl-4 border-l-2 border-blue-200">
            <InputField label={t("statutoryAmount")} type="number" value={data.statutoryAmount ?? ""} onChange={(v) => set("statutoryAmount", Number(v))} />
          </div>
        )}

        <ToggleField label={t("companyPension")} value={!!data.hasCompanyPension} onChange={(v) => set("hasCompanyPension", v)} />
        {data.hasCompanyPension && (
          <div className="ml-4 pl-4 border-l-2 border-blue-200">
            <InputField label={t("companyContribution")} type="number" value={data.companyContribution ?? ""} onChange={(v) => set("companyContribution", Number(v))} />
          </div>
        )}

        <ToggleField label={t("ripiester")} value={!!data.hasRiester} onChange={(v) => set("hasRiester", v)} />
        <ToggleField label={t("ruerup")} value={!!data.hasRuerup} onChange={(v) => set("hasRuerup", v)} />
        <ToggleField label={t("privatePension")} value={!!data.hasPrivate} onChange={(v) => set("hasPrivate", v)} />

        <div className="pt-4 space-y-4">
          <InputField label={t("otherSavings")} type="number" value={data.otherSavings ?? ""} onChange={(v) => set("otherSavings", Number(v))} />
          <InputField label={t("monthlyBudget")} type="number" value={data.monthlyBudget ?? ""} onChange={(v) => set("monthlyBudget", Number(v))} />
        </div>
      </div>

      <StepNavigation onNext={onNext} onBack={onBack} />
    </div>
  );
}

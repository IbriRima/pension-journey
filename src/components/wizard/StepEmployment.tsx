import { useI18n } from "@/lib/i18n";
import { InputField, SelectField, StepHeader, StepNavigation } from "./FormField";
import { Briefcase } from "lucide-react";

interface Props {
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepEmployment({ data, onUpdate, onNext, onBack }: Props) {
  const { t } = useI18n();
  const set = (key: string, value: any) => onUpdate({ ...data, [key]: value });

  const isValid = data.employmentStatus && data.grossIncome;
  const showEmployer = data.employmentStatus === "employed" || data.employmentStatus === "civil_servant";

  return (
    <div>
      <StepHeader
        title={t("stepEmployment")}
        icon={<Briefcase className="w-6 h-6 text-blue-600" />}
      />

      <div className="space-y-6">
        <SelectField
          label={t("employmentStatus")}
          required
          value={data.employmentStatus || ""}
          onChange={(v) => set("employmentStatus", v)}
          options={[
            { value: "employed", label: t("employed") },
            { value: "self_employed", label: t("selfEmployed") },
            { value: "civil_servant", label: t("civilServant") },
            { value: "student", label: t("student") },
            { value: "retired", label: t("retired") },
            { value: "unemployed", label: t("unemployed") },
          ]}
        />

        <InputField label={t("occupation")} value={data.occupation || ""} onChange={(v) => set("occupation", v)} />

        {showEmployer && (
          <InputField label={t("employer")} value={data.employer || ""} onChange={(v) => set("employer", v)} />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label={t("grossIncome")} required type="number" value={data.grossIncome ?? ""} onChange={(v) => set("grossIncome", Number(v))} />
          <InputField label={t("netIncome")} type="number" value={data.netIncome ?? ""} onChange={(v) => set("netIncome", Number(v))} />
        </div>

        {showEmployer && (
          <InputField label={t("employedSince")} type="date" value={data.employedSince || ""} onChange={(v) => set("employedSince", v)} />
        )}
      </div>

      <StepNavigation onNext={onNext} onBack={onBack} nextDisabled={!isValid} />
    </div>
  );
}

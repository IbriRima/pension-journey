import { useI18n } from "@/lib/i18n";
import { InputField, SelectField, StepHeader, StepNavigation } from "./FormField";
import { CreditCard } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

interface Props {
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepPayment({ data, onUpdate, onNext, onBack }: Props) {
  const { t } = useI18n();
  const set = (key: string, value: any) => onUpdate({ ...data, [key]: value });

  const isValid = data.accountHolder && data.iban && data.contributionAmount && data.sepaAuthorized;

  return (
    <div>
      <StepHeader
        title={t("paymentTitle")}
        icon={<CreditCard className="w-6 h-6 text-blue-600" />}
      />

      <div className="space-y-6">
        <InputField
          label={t("contributionAmount")}
          required
          type="number"
          value={data.contributionAmount ?? ""}
          onChange={(v) => set("contributionAmount", Number(v))}
          placeholder="100"
        />

        <SelectField
          label={t("paymentFrequency")}
          value={data.paymentFrequency || "monthly"}
          onChange={(v) => set("paymentFrequency", v)}
          options={[
            { value: "monthly", label: t("monthly") },
            { value: "quarterly", label: t("quarterly") },
            { value: "annually", label: t("annually") },
          ]}
        />

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">SEPA</h3>
          <div className="space-y-4">
            <InputField
              label={t("accountHolder")}
              required
              value={data.accountHolder || ""}
              onChange={(v) => set("accountHolder", v)}
            />
            <InputField
              label={t("iban")}
              required
              value={data.iban || ""}
              onChange={(v) => set("iban", v.toUpperCase())}
              placeholder="DE89 3704 0044 0532 0130 00"
            />
            <InputField
              label={t("bic")}
              value={data.bic || ""}
              onChange={(v) => set("bic", v.toUpperCase())}
              placeholder="COBADEFFXXX"
            />
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <Checkbox
            id="sepa"
            checked={!!data.sepaAuthorized}
            onCheckedChange={(v) => set("sepaAuthorized", v)}
            className="mt-0.5"
          />
          <label htmlFor="sepa" className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed cursor-pointer">
            {t("sepaMandate")}
          </label>
        </div>
      </div>

      <StepNavigation onNext={onNext} onBack={onBack} nextDisabled={!isValid} />
    </div>
  );
}

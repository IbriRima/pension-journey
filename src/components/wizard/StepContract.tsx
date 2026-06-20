import { useI18n } from "@/lib/i18n";
import { InputField, StepHeader, StepNavigation } from "./FormField";
import { FileText } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { products } from "@/lib/products";

interface Props {
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
}

function SummaryRow({ label, value }: { label: string; value?: string | number }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-900 dark:text-white">{value}</span>
    </div>
  );
}

function SummarySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
      <h4 className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">{title}</h4>
      {children}
    </div>
  );
}

export function StepContract({ data, onUpdate, onNext, onBack }: Props) {
  const { t } = useI18n();
  const set = (key: string, value: any) => onUpdate({ ...data, [key]: value });

  const selectedProduct = products.find((p) => p.id === data.selectedProduct);
  const isValid = data.termsAccepted && data.withdrawalAcknowledged && data.signature;

  const freqLabels: Record<string, string> = {
    monthly: t("monthly"),
    quarterly: t("quarterly"),
    annually: t("annually"),
  };

  return (
    <div>
      <StepHeader
        title={t("contractTitle")}
        subtitle={t("contractSubtitle")}
        icon={<FileText className="w-6 h-6 text-blue-600" />}
      />

      <div className="space-y-4 mb-8">
        <SummarySection title={t("personalData")}>
          <SummaryRow label={t("firstName")} value={data.firstName} />
          <SummaryRow label={t("lastName")} value={data.lastName} />
          <SummaryRow label={t("dateOfBirth")} value={data.dateOfBirth} />
          <SummaryRow label={t("email")} value={data.email} />
          <SummaryRow label={t("phone")} value={data.phone} />
          <SummaryRow label={t("street")} value={data.street} />
          <SummaryRow label={t("city")} value={`${data.postalCode || ""} ${data.city || ""}`.trim()} />
        </SummarySection>

        <SummarySection title={t("employmentData")}>
          <SummaryRow label={t("employmentStatus")} value={data.employmentStatus} />
          <SummaryRow label={t("occupation")} value={data.occupation} />
          <SummaryRow label={t("grossIncome")} value={data.grossIncome ? `${data.grossIncome.toLocaleString()} €` : undefined} />
        </SummarySection>

        <SummarySection title={t("productData")}>
          <SummaryRow label={t("productData")} value={selectedProduct ? t(selectedProduct.nameKey as any) : "—"} />
          <SummaryRow label={t("contributionAmount")} value={data.contributionAmount ? `${data.contributionAmount} €` : undefined} />
          <SummaryRow label={t("paymentFrequency")} value={freqLabels[data.paymentFrequency] || data.paymentFrequency} />
        </SummarySection>

        <SummarySection title={t("paymentData")}>
          <SummaryRow label={t("accountHolder")} value={data.accountHolder} />
          <SummaryRow label={t("iban")} value={data.iban} />
          <SummaryRow label={t("bic")} value={data.bic} />
        </SummarySection>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
          <Checkbox
            id="terms"
            checked={!!data.termsAccepted}
            onCheckedChange={(v) => set("termsAccepted", v)}
            className="mt-0.5"
          />
          <label htmlFor="terms" className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed cursor-pointer">
            {t("termsAccept")}
          </label>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
          <Checkbox
            id="withdrawal"
            checked={!!data.withdrawalAcknowledged}
            onCheckedChange={(v) => set("withdrawalAcknowledged", v)}
            className="mt-0.5"
          />
          <label htmlFor="withdrawal" className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed cursor-pointer">
            {t("withdrawalRight")}
          </label>
        </div>
      </div>

      <div className="mb-4">
        <InputField
          label={t("signature")}
          required
          value={data.signature || ""}
          onChange={(v) => set("signature", v)}
          placeholder={t("signPlaceholder")}
        />
      </div>

      <StepNavigation
        onNext={onNext}
        onBack={onBack}
        nextLabel={t("signContract")}
        nextDisabled={!isValid}
      />
    </div>
  );
}

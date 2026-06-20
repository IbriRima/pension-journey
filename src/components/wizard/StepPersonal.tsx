import { useI18n } from "@/lib/i18n";
import { InputField, SelectField, StepHeader, StepNavigation } from "./FormField";
import { User } from "lucide-react";

interface Props {
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepPersonal({ data, onUpdate, onNext, onBack }: Props) {
  const { t } = useI18n();
  const set = (key: string, value: any) => onUpdate({ ...data, [key]: value });

  const isValid = data.firstName && data.lastName && data.dateOfBirth && data.email;

  return (
    <div>
      <StepHeader
        title={t("stepPersonal")}
        icon={<User className="w-6 h-6 text-blue-600" />}
      />

      <div className="space-y-6">
        <SelectField
          label={t("salutation")}
          value={data.salutation || ""}
          onChange={(v) => set("salutation", v)}
          options={[
            { value: "mr", label: t("mr") },
            { value: "mrs", label: t("mrs") },
            { value: "diverse", label: t("diverse") },
          ]}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label={t("firstName")} required value={data.firstName || ""} onChange={(v) => set("firstName", v)} />
          <InputField label={t("lastName")} required value={data.lastName || ""} onChange={(v) => set("lastName", v)} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label={t("dateOfBirth")} required type="date" value={data.dateOfBirth || ""} onChange={(v) => set("dateOfBirth", v)} />
          <SelectField
            label={t("nationality")}
            value={data.nationality || ""}
            onChange={(v) => set("nationality", v)}
            options={[
              { value: "DE", label: "🇩🇪 Deutschland" },
              { value: "AT", label: "🇦🇹 Österreich" },
              { value: "CH", label: "🇨🇭 Schweiz" },
              { value: "FR", label: "🇫🇷 France" },
              { value: "IT", label: "🇮🇹 Italia" },
              { value: "OTHER", label: "—" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            label={t("maritalStatus")}
            value={data.maritalStatus || ""}
            onChange={(v) => set("maritalStatus", v)}
            options={[
              { value: "single", label: t("single") },
              { value: "married", label: t("married") },
              { value: "divorced", label: t("divorced") },
              { value: "widowed", label: t("widowed") },
            ]}
          />
          <InputField label={t("children")} type="number" value={data.children ?? ""} onChange={(v) => set("children", Number(v))} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label={t("email")} required type="email" value={data.email || ""} onChange={(v) => set("email", v)} />
          <InputField label={t("phone")} type="tel" value={data.phone || ""} onChange={(v) => set("phone", v)} />
        </div>

        <InputField label={t("street")} value={data.street || ""} onChange={(v) => set("street", v)} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label={t("postalCode")} value={data.postalCode || ""} onChange={(v) => set("postalCode", v)} />
          <InputField label={t("city")} value={data.city || ""} onChange={(v) => set("city", v)} className="sm:col-span-2" />
        </div>
      </div>

      <StepNavigation onNext={onNext} onBack={onBack} nextDisabled={!isValid} />
    </div>
  );
}

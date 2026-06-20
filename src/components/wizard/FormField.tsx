import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";

interface BaseProps {
  label: string;
  required?: boolean;
  className?: string;
}

interface InputFieldProps extends BaseProps {
  type?: "text" | "email" | "tel" | "number" | "date";
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function InputField({
  label,
  required,
  type = "text",
  value,
  onChange,
  placeholder,
  className,
}: InputFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-blue-500/20"
      />
    </div>
  );
}

interface SelectFieldProps extends BaseProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

export function SelectField({
  label,
  required,
  value,
  onChange,
  options,
  className,
}: SelectFieldProps) {
  const { t } = useI18n();
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-11 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-blue-500/20">
          <SelectValue placeholder={t("select")} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

interface ToggleFieldProps extends BaseProps {
  value: boolean;
  onChange: (value: boolean) => void;
  description?: string;
}

export function ToggleField({ label, value, onChange, description, className }: ToggleFieldProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between p-4 rounded-xl border transition-colors cursor-pointer",
        value
          ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/30"
          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800",
        className
      )}
      onClick={() => onChange(!value)}
    >
      <div className="flex-1 mr-4">
        <p className="font-medium text-sm text-slate-900 dark:text-white">{label}</p>
        {description && (
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      <div
        className={cn(
          "w-11 h-6 rounded-full p-0.5 transition-colors",
          value ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-600"
        )}
      >
        <div
          className={cn(
            "w-5 h-5 bg-white rounded-full shadow-sm transition-transform",
            value ? "translate-x-5" : "translate-x-0"
          )}
        />
      </div>
    </div>
  );
}

interface StepHeaderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export function StepHeader({ title, subtitle, icon }: StepHeaderProps) {
  return (
    <div className="mb-8">
      {icon && (
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950 mb-4">
          {icon}
        </div>
      )}
      <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
      {subtitle && (
        <p className="text-slate-500 mt-1 text-sm">{subtitle}</p>
      )}
    </div>
  );
}

interface NavigationProps {
  onNext: () => void;
  onBack?: () => void;
  nextLabel?: string;
  backLabel?: string;
  nextDisabled?: boolean;
}

export function StepNavigation({ onNext, onBack, nextLabel, backLabel, nextDisabled }: NavigationProps) {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100 dark:border-slate-800">
      {onBack ? (
        <button
          onClick={onBack}
          className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          ← {backLabel || t("back")}
        </button>
      ) : (
        <div />
      )}
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className={cn(
          "px-8 py-2.5 text-sm font-semibold rounded-xl transition-all",
          nextDisabled
            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30"
        )}
      >
        {nextLabel || t("next")} →
      </button>
    </div>
  );
}

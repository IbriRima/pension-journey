import { useI18n } from "@/lib/i18n";
import { CheckCircle2, Download, RotateCcw } from "lucide-react";

interface Props {
  data: Record<string, any>;
  referenceNumber: string;
  onRestart: () => void;
}

export function StepConfirmation({ data, referenceNumber, onRestart }: Props) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col items-center text-center py-8">
      <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mb-6 animate-in zoom-in-50 duration-500">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
        {t("confirmTitle")}
      </h2>
      <p className="text-slate-500 mb-8 max-w-md">
        {t("confirmSubtitle")}
      </p>

      <div className="w-full max-w-sm p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950 dark:to-blue-900/50 border border-blue-200 dark:border-blue-800 mb-8">
        <p className="text-xs text-blue-600 font-medium uppercase tracking-wider mb-1">
          {t("confirmRef")}
        </p>
        <p className="text-2xl font-mono font-bold text-blue-900 dark:text-blue-100">
          {referenceNumber}
        </p>
      </div>

      <div className="w-full max-w-md text-left mb-8">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
          {t("confirmNext")}
        </h3>
        <div className="space-y-3">
          {["confirmStep1", "confirmStep2", "confirmStep3"].map((key, i) => (
            <div key={key} className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-semibold text-blue-600">{i + 1}</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t(key as any)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
        <button
          onClick={() => {
            // Simulate PDF download
            const el = document.createElement("a");
            el.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(`Contract Reference: ${referenceNumber}\nDate: ${new Date().toLocaleDateString()}\nName: ${data.firstName} ${data.lastName}\nProduct: ${data.selectedProduct}\nContribution: ${data.contributionAmount}€`));
            el.setAttribute("download", `contract-${referenceNumber}.txt`);
            el.click();
          }}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
        >
          <Download className="w-4 h-4" />
          {t("downloadContract")}
        </button>
        <button
          onClick={onRestart}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:border-blue-300 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          {t("startNew")}
        </button>
      </div>
    </div>
  );
}

import { useI18n } from "@/lib/i18n";
import { StepHeader, StepNavigation } from "./FormField";
import { Sparkles, TrendingUp, Shield, Repeat, Award } from "lucide-react";
import { getRecommendations } from "@/lib/products";
import { cn } from "@/lib/utils";

interface Props {
  data: Record<string, any>;
  onUpdate: (data: Record<string, any>) => void;
  onNext: () => void;
  onBack: () => void;
}

const tagIcons: Record<string, React.ReactNode> = {
  taxBenefit: <TrendingUp className="w-3.5 h-3.5" />,
  guaranteed: <Shield className="w-3.5 h-3.5" />,
  flexible: <Repeat className="w-3.5 h-3.5" />,
};

export function StepRecommendation({ data, onUpdate, onNext, onBack }: Props) {
  const { t } = useI18n();

  const recommendations = getRecommendations(data);
  const set = (key: string, value: any) => onUpdate({ ...data, [key]: value });

  return (
    <div>
      <StepHeader
        title={t("recTitle")}
        subtitle={t("recSubtitle")}
        icon={<Sparkles className="w-6 h-6 text-blue-600" />}
      />

      <div className="space-y-4">
        {recommendations.map((product, idx) => {
          const isSelected = data.selectedProduct === product.id;
          const isBest = idx === 0;

          return (
            <div
              key={product.id}
              className={cn(
                "relative p-6 rounded-2xl border-2 transition-all cursor-pointer",
                isSelected
                  ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/30 shadow-lg shadow-blue-500/10"
                  : "border-slate-200 dark:border-slate-700 hover:border-blue-300 hover:shadow-md"
              )}
              onClick={() => set("selectedProduct", product.id)}
            >
              {isBest && (
                <div className="absolute -top-3 left-4 inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                  <Award className="w-3 h-3" />
                  {t("bestMatch")}
                </div>
              )}

              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">
                    {t(product.nameKey as any)}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-3">
                    {t(product.descKey as any)}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300"
                      >
                        {tagIcons[tag]}
                        {t(tag as any)}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    <span className="text-slate-500">
                      {t("monthlyFrom")} <strong className="text-slate-900 dark:text-white">{product.minContribution}€</strong> {t("perMonth")}
                    </span>
                    <span className="text-slate-500">
                      {t("expectedReturn")}: <strong className="text-emerald-600">{product.expectedReturn}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold",
                      product.matchScore >= 70 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" :
                      product.matchScore >= 50 ? "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300" :
                      "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    )}
                  >
                    {product.matchScore}%
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      set("selectedProduct", product.id);
                    }}
                    className={cn(
                      "px-4 py-1.5 rounded-lg text-xs font-semibold transition-all",
                      isSelected
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-100 hover:text-blue-600"
                    )}
                  >
                    {isSelected ? t("selected") : t("selectProduct")}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <StepNavigation onNext={onNext} onBack={onBack} nextDisabled={!data.selectedProduct} />
    </div>
  );
}

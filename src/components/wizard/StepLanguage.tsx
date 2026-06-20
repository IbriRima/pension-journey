import { useI18n, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const languages: { code: Lang; flag: string; label: string }[] = [
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
];

interface Props {
  onNext: () => void;
}

export function StepLanguage({ onNext }: Props) {
  const { lang, setLang } = useI18n();

  const handleSelect = (code: Lang) => {
    setLang(code);
    onNext();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950 mb-6">
          <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A9 9 0 0 1 3 12c0-1.39.315-2.706.878-3.882" />
          </svg>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Sprache wählen · Choose language · Choisir la langue
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          Wählen Sie Ihre Sprache · Select your language · Sélectionnez votre langue
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg">
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => handleSelect(l.code)}
            className={cn(
              "group relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-200",
              "hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-0.5",
              lang === l.code
                ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
            )}
          >
            <span className="text-4xl">{l.flag}</span>
            <span className="font-semibold text-slate-900 dark:text-white">{l.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

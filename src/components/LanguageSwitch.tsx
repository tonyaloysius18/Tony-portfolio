import { useLanguage, type Language } from "../i18n/language";

const OPTIONS: { code: Language; name: string }[] = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
];

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("Language", "Langue")}
      className="flex items-center text-xs font-medium uppercase tracking-wider sm:text-sm"
    >
      {OPTIONS.map((option, index) => (
        <span key={option.code} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="text-[#D7E2EA]/30">
              |
            </span>
          )}
          <button
            type="button"
            lang={option.code}
            aria-label={option.name}
            aria-pressed={lang === option.code}
            onClick={() => setLang(option.code)}
            className={`min-h-10 cursor-pointer px-2 uppercase transition-colors ${
              lang === option.code ? "text-[#D7E2EA]" : "text-[#D7E2EA]/45 hover:text-[#D7E2EA]/80"
            }`}
          >
            {option.code}
          </button>
        </span>
      ))}
    </div>
  );
}

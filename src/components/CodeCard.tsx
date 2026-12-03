import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage, type Language } from "../i18n/language";

interface Topic {
  id: string;
  label: Record<Language, string>;
  code: Record<Language, string[]>;
}

// One card per section of the site. Keep each snippet short: the card is five lines tall.
const TOPICS: Topic[] = [
  {
    id: "about",
    label: { en: "About", fr: "À propos" },
    code: {
      en: [
        "val tony = Developer(",
        '    role = "Mobile apps",',
        '    stack = "Kotlin Multiplatform",',
        '    base = "Toulouse, France",',
        ")",
      ],
      fr: [
        "val tony = Developpeur(",
        '    role = "Applications mobiles",',
        '    stack = "Kotlin Multiplatform",',
        '    base = "Toulouse, France",',
        ")",
      ],
    },
  },
  {
    id: "services",
    label: { en: "Services", fr: "Services" },
    code: {
      en: ["fun build(idea: Idea) = idea", "    .discover()", "    .design()", "    .develop()", "    .launch()"],
      fr: ["fun creer(idee: Idee) = idee", "    .cadrer()", "    .concevoir()", "    .developper()", "    .lancer()"],
    },
  },
  {
    id: "projects",
    label: { en: "Projects", fr: "Projets" },
    code: {
      en: [
        "val itinera = App(",
        '    platforms = "Android + iOS",',
        "    languages = 43,",
        '    status = "Available",',
        ")",
      ],
      fr: [
        "val itinera = App(",
        '    plateformes = "Android + iOS",',
        "    langues = 43,",
        '    statut = "Disponible",',
        ")",
      ],
    },
  },
  {
    id: "contact",
    label: { en: "Contact", fr: "Contact" },
    code: {
      en: ["tony.send(", '    message = "Let’s build it",', '    reply = "1–2 business days",', ")"],
      fr: ["tony.envoyer(", '    message = "On le construit ?",', '    reponse = "1–2 jours ouvrés",', ")"],
    },
  },
];

const LINE_COUNT = 5;
const TYPE_MS = 30;
const HOLD_MS = 3200;

// Strings, numbers and keywords take the light purples used by the name animation.
const TOKEN = /("[^"]*"|\b(?:val|fun)\b|\b\d+\b)/;

function tokenColor(token: string) {
  if (token.startsWith('"')) return "#e3a6dd";
  if (token === "val" || token === "fun" || /^\d+$/.test(token)) return "#c3a8e6";
  return undefined;
}

/** A snippet split into coloured pieces, each knowing where it starts in the typing order. */
function layout(lines: string[]) {
  let position = 0;
  const rows = lines.map((line) =>
    line
      .split(TOKEN)
      .filter(Boolean)
      .map((text) => {
        const piece = { text, start: position };
        position += text.length;
        return piece;
      }),
  );
  return { rows, length: position };
}

/** A small editor card that types out one snippet per section, then moves to the next. */
export default function CodeCard() {
  const { lang, t } = useLanguage();
  const reduceMotion = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [card, setCard] = useState({ index: 0, typed: 0 });
  const [paused, setPaused] = useState(false);

  const topic = TOPICS[card.index];
  const { rows, length } = layout(topic.code[lang]);
  const typed = reduceMotion ? length : Math.min(card.typed, length);
  const complete = typed >= length;

  useEffect(() => {
    if (reduceMotion || !inView || (complete && paused)) return;
    const timer = window.setTimeout(
      () =>
        setCard(({ index, typed }) =>
          complete ? { index: (index + 1) % TOPICS.length, typed: 0 } : { index, typed: typed + 1 },
        ),
      complete ? HOLD_MS : TYPE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [card, complete, inView, paused, reduceMotion]);

  const lines = Array.from({ length: LINE_COUNT }, (_, i) => rows[i] ?? []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="overflow-hidden rounded-2xl border border-[#D7E2EA]/14 bg-[#D7E2EA]/[0.025] shadow-[0_0_48px_rgba(118,33,176,0.14)]"
    >
      <div className="flex border-b border-[#D7E2EA]/10 px-2">
        {TOPICS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={i === card.index}
            onClick={() => setCard({ index: i, typed: 0 })}
            className={`flex-1 whitespace-nowrap border-b py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors ${
              i === card.index
                ? "border-[#c3a8e6] text-[#D7E2EA]"
                : "border-transparent text-[#D7E2EA]/40 hover:text-[#D7E2EA]/75"
            }`}
          >
            {item.label[lang]}
          </button>
        ))}
      </div>

      <a
        href={`#${topic.id}`}
        aria-label={`${t("Go to section", "Aller à la section")} : ${topic.label[lang]}`}
        className="group relative block px-4 py-3"
      >
        <pre aria-hidden="true" className="font-mono text-[11px] leading-5 text-[#D7E2EA]/75">
          {lines.map((pieces, row) => (
            <div key={row} className="h-5">
              {pieces.map(({ text, start }) => {
                const shown = Math.max(0, Math.min(text.length, typed - start));
                const cursorHere = !complete && typed >= start && typed < start + text.length;
                return (
                  <span key={start} style={{ color: tokenColor(text) }}>
                    {text.slice(0, shown)}
                    {cursorHere && (
                      <span className="inline-block h-3 w-0 translate-y-0.5 border-l border-[#e3a6dd]" />
                    )}
                    <span className="invisible">{text.slice(shown)}</span>
                  </span>
                );
              })}
            </div>
          ))}
        </pre>
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="absolute bottom-3 right-3 text-[#D7E2EA]/35 transition-colors group-hover:text-[#e3a6dd]"
        />
      </a>
    </div>
  );
}

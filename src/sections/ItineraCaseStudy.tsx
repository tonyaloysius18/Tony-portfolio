import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Layers3,
  Maximize2,
  Route,
  Smartphone,
  X,
} from "lucide-react";
import LanguageSwitch from "../components/LanguageSwitch";
import StoreTestingIndicator from "../components/StoreTestingIndicator";
import { useLanguage } from "../i18n/language";

const EASE = [0.16, 1, 0.3, 1] as const;

const SCREENS = [
  {
    src: "/projects/itinera/trip_home.webp",
    label: { en: "01 · Trip home", fr: "01 · Accueil" },
    title: { en: "Every journey in one place", fr: "Tous vos voyages réunis" },
    description: { en: "Upcoming and previous trips stay organised in one shared home.", fr: "Voyages à venir et passés restent organisés dans un même espace partagé." },
  },
  {
    src: "/projects/itinera/nera_chat.webp",
    label: { en: "02 · Plan with Nera", fr: "02 · Planifier avec Nera" },
    title: { en: "Plan the trip with Nera", fr: "Préparer le voyage avec Nera" },
    description: { en: "An AI trip planner drafts a day-by-day itinerary from a single request.", fr: "Un assistant IA prépare un itinéraire jour par jour à partir d’une seule demande." },
  },
  {
    src: "/projects/itinera/traveller.webp",
    label: { en: "03 · Travellers", fr: "03 · Voyageurs" },
    title: { en: "Keep the travel crew in sync", fr: "Garder le groupe synchronisé" },
    description: { en: "Invite travellers and keep everyone connected to the shared trip.", fr: "Invitez les voyageurs et gardez tout le monde connecté au voyage partagé." },
  },
  {
    src: "/projects/itinera/trip_detail.webp",
    label: { en: "04 · Itinerary", fr: "04 · Itinéraire" },
    title: { en: "Build the trip together", fr: "Construire le voyage à plusieurs" },
    description: { en: "A day-by-day plan keeps each stop in the right order for the group.", fr: "Un programme jour par jour garde chaque étape dans le bon ordre pour le groupe." },
  },
  {
    src: "/projects/itinera/calender.webp",
    label: { en: "05 · Calendar", fr: "05 · Calendrier" },
    title: { en: "See the journey day by day", fr: "Voir le voyage jour par jour" },
    description: { en: "Flights, trains and activities stay organised chronologically across the trip.", fr: "Vols, trains et activités restent classés chronologiquement sur tout le voyage." },
  },
  {
    src: "/projects/itinera/checklist.webp",
    label: { en: "06 · Checklist", fr: "06 · Liste" },
    title: { en: "Remember what to pack", fr: "Ne rien oublier" },
    description: { en: "A trip checklist keeps documents, essentials and travel gear ready before departure.", fr: "Une liste de voyage prépare documents, indispensables et équipement avant le départ." },
  },
  {
    src: "/projects/itinera/document.webp",
    label: { en: "07 · Documents", fr: "07 · Documents" },
    title: { en: "Keep every ticket close", fr: "Garder ses billets à portée" },
    description: { en: "Tickets and travel documents remain available inside their trip.", fr: "Billets et documents de voyage restent disponibles dans leur voyage." },
  },
  {
    src: "/projects/itinera/expense.webp",
    label: { en: "08 · Expenses", fr: "08 · Dépenses" },
    title: { en: "Split costs without friction", fr: "Partager les frais simplement" },
    description: { en: "Group expenses provide a clear balance for every traveller.", fr: "Les dépenses de groupe donnent un solde clair à chaque voyageur." },
  },
  {
    src: "/projects/itinera/currency.webp",
    label: { en: "09 · Currency", fr: "09 · Devises" },
    title: { en: "Understand spending anywhere", fr: "Suivre ses dépenses partout" },
    description: { en: "Convert currencies and keep international spending easier to understand while travelling.", fr: "Convertissez les devises et comprenez plus facilement vos dépenses à l’étranger." },
  },
];

const PRINCIPLES = [
  { en: "One shared source of truth for the group", fr: "Une source de vérité commune pour le groupe" },
  { en: "Fast access to plans and documents while travelling", fr: "Un accès rapide au programme et aux documents en voyage" },
  { en: "Clear ownership and balances for shared expenses", fr: "Des dépenses partagées avec payeurs et soldes clairs" },
];

const ARCHITECTURE = [
  {
    icon: Layers3,
    eyebrow: { en: "Shared foundation", fr: "Socle partagé" },
    title: "Kotlin Multiplatform",
    description: { en: "Shared product logic keeps the core experience consistent across Android and iOS.", fr: "La logique produit partagée garde une expérience cohérente sur Android et iOS." },
  },
  {
    icon: Smartphone,
    eyebrow: { en: "Platform experience", fr: "Expérience native" },
    title: "Compose + SwiftUI",
    description: { en: "Each interface keeps the interaction patterns and integrations users expect from its platform.", fr: "Chaque interface conserve les interactions et intégrations attendues sur sa plateforme." },
  },
  {
    icon: Database,
    eyebrow: { en: "Connected product", fr: "Produit connecté" },
    title: "Firebase",
    description: { en: "Trips, documents and group expenses stay connected for the people travelling together.", fr: "Voyages, documents et dépenses restent connectés entre les personnes qui voyagent ensemble." },
  },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export default function ItineraCaseStudy() {
  const { lang, t } = useLanguage();
  const [activeScreen, setActiveScreen] = useState(0);
  const [hoveredScreen, setHoveredScreen] = useState<number | null>(null);
  const [expandedScreen, setExpandedScreen] = useState<number | null>(null);
  const wheelLockedRef = useRef(false);
  const pointerStartXRef = useRef<number | null>(null);
  const suppressCardClickRef = useRef(false);
  const tabListRef = useRef<HTMLDivElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const previewIndex = hoveredScreen ?? activeScreen;
  const screen = SCREENS[previewIndex];
  const relativePosition = (index: number) => {
    let difference = index - previewIndex;
    if (difference > SCREENS.length / 2) difference -= SCREENS.length;
    if (difference < -SCREENS.length / 2) difference += SCREENS.length;
    return difference;
  };

  const previewScreen = (index: number) => {
    if (index === previewIndex) return;
    setHoveredScreen(index);
  };

  const selectScreen = (index: number) => {
    setHoveredScreen(null);
    setActiveScreen(index);
  };

  const clearPreview = () => {
    setHoveredScreen(null);
  };

  const moveCarousel = (direction: number) => {
    setHoveredScreen(null);
    setActiveScreen((current) => (current + direction + SCREENS.length) % SCREENS.length);
  };

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = t("Itinera Case Study | Tony Aloysius", "Étude de cas Itinera | Tony Aloysius");
    return () => {
      document.title = previousTitle;
    };
  }, [t]);

  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const tabList = tabListRef.current;
    const activeTab = tabList?.querySelector<HTMLElement>(
      `[role="tab"][data-screen-index="${activeScreen}"]`,
    );
    if (!tabList || !activeTab) return;

    const centeredLeft = activeTab.offsetLeft - (tabList.clientWidth - activeTab.offsetWidth) / 2;
    tabList.scrollTo({
      left: Math.max(0, centeredLeft),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeScreen, reduceMotion]);

  useEffect(() => {
    if (expandedScreen === null) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpandedScreen(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [expandedScreen]);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#080909] text-[#D7E2EA]">
      <nav className="sticky top-0 z-50 border-b border-[#D7E2EA]/10 bg-[#080909]/88 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4">
          <a
            href="/#projects"
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) return;
              event.preventDefault();
              window.history.pushState({}, "", "/#projects");
              window.dispatchEvent(new Event("popstate"));
            }}
            className="group inline-flex min-h-11 items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#D7E2EA]/68 transition-colors hover:text-[#D7E2EA]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {t("Back to projects", "Retour aux projets")}
          </a>
          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden text-xs uppercase tracking-[0.18em] text-[#D7E2EA]/40 sm:block">
              {t("Product case study · 01", "Étude de cas produit · 01")}
            </span>
            <LanguageSwitch />
          </div>
        </div>
      </nav>

      <section className="relative px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-10">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#7621B0]/12 blur-[130px]" />
        <div className="relative mx-auto max-w-[1500px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#B600A8] sm:text-sm">
                {t("Personal product · Android & iOS", "Produit personnel · Android et iOS")}
              </p>
              <h1 className="mt-5 text-[clamp(4rem,12vw,9rem)] font-black uppercase leading-[0.82] tracking-[0.035em]">
                Itinera
              </h1>
              <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-[#D7E2EA]/66 sm:text-xl">
                {t("A cross-platform travel companion for shared itineraries, ticket storage and group expenses.", "Un compagnon de voyage multiplateforme\u00a0: itinéraires partagés, billets et dépenses de groupe.")}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {['Kotlin Multiplatform', 'Compose', 'SwiftUI', 'Firebase'].map((item) => (
                  <span key={item} className="rounded-full border border-[#D7E2EA]/18 px-3 py-2 text-[10px] uppercase tracking-[0.12em] text-[#D7E2EA]/62 sm:text-xs">
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-5">
                <StoreTestingIndicator app="itinera" />
              </div>
            </div>

            <div className="overflow-hidden rounded-[26px] border border-[#D7E2EA]/18 bg-[#0C0C0C] shadow-[0_36px_110px_rgba(0,0,0,0.5)] sm:rounded-[36px]">
              <img
                src="/projects/itinera/feature_graphic.webp"
                alt={t("Itinera product banner", "Bannière du produit Itinera")}
                width="1794"
                height="478"
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {expandedScreen !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${SCREENS[expandedScreen].title[lang]} — ${t("full-size screenshot", "capture en grand format")}`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl sm:p-8"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setExpandedScreen(null)}
          >
            <button
              type="button"
              onClick={() => setExpandedScreen(null)}
              aria-label={t("Close full-size image", "Fermer l’image en grand format")}
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A4DCC] sm:right-8"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.figure
              className="flex h-full w-full flex-col items-center justify-center gap-4"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={SCREENS[expandedScreen].src}
                alt={SCREENS[expandedScreen].title[lang]}
                className="min-h-0 max-h-[calc(100dvh-8rem)] max-w-full rounded-[20px] object-contain shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
              />
              <figcaption className="text-center">
                <span className="block text-sm font-semibold text-white">{SCREENS[expandedScreen].title[lang]}</span>
                <span className="mt-1 block text-xs text-white/55">{t("Tap outside the image to close", "Touchez à côté de l’image pour fermer")}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="border-y border-[#D7E2EA]/10 bg-[#0C0C0C] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <Reveal className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#B600A8]">{t("The challenge", "Le défi")}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
              {t("Group travel creates scattered information.", "Voyager en groupe disperse les informations.")}
            </h2>
          </div>
          <div>
            <p className="text-lg font-light leading-relaxed text-[#D7E2EA]/66 sm:text-2xl sm:leading-relaxed">
              {t(
                "Plans live in messages, tickets stay in different inboxes, and shared costs are remembered by different people. Itinera brings those essential parts of a trip into one focused product.",
                "Le programme vit dans les messages, les billets dorment dans différentes boîtes mail et chacun retient une partie des dépenses. Itinera réunit ces éléments essentiels d’un voyage dans un seul produit.",
              )}
            </p>
            <ul className="mt-9 grid gap-3">
              {PRINCIPLES.map((principle) => (
                <li key={principle.en} className="flex items-center gap-3 border-t border-[#D7E2EA]/12 py-4 text-sm text-[#D7E2EA]/76 sm:text-base">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#9A4DCC]" />
                  {principle[lang]}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#B600A8]">{t("Explore the product", "Découvrir le produit")}</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">{t("One trip, one continuous flow.", "Un voyage, un parcours continu.")}</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#D7E2EA]/55 sm:text-base">
              {t("Select each stage to move through the core journey.", "Sélectionnez une étape pour parcourir le trajet principal.")}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
            <div
              ref={tabListRef}
              className="order-2 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:order-1 lg:grid lg:max-h-[620px] lg:gap-1 lg:overflow-y-auto lg:overflow-x-visible lg:pb-0 lg:pr-1"
              role="tablist"
              aria-label={t("Itinera product flow", "Parcours du produit Itinera")}
              onMouseLeave={clearPreview}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  clearPreview();
                }
              }}
            >
              {SCREENS.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  data-screen-index={index}
                  aria-selected={activeScreen === index}
                  onClick={() => selectScreen(index)}
                  onMouseEnter={() => previewScreen(index)}
                  onFocus={() => previewScreen(index)}
                  className={`flex min-h-16 min-w-[158px] shrink-0 flex-col justify-center gap-1 snap-center rounded-[18px] border px-4 py-3 text-left transition-[border-color,background-color,transform,opacity] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A4DCC] lg:min-h-0 lg:min-w-0 lg:px-5 lg:py-3.5 ${
                    previewIndex === index
                      ? "border-[#9A4DCC]/75 bg-[#7621B0]/14 opacity-100 shadow-[0_12px_42px_rgba(118,33,176,0.2)]"
                      : hoveredScreen !== null
                        ? "scale-[0.985] border-[#D7E2EA]/8 bg-[#D7E2EA]/[0.01] opacity-30"
                        : "border-[#D7E2EA]/12 bg-[#D7E2EA]/[0.018] opacity-100 hover:border-[#D7E2EA]/28"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#D7E2EA]/42">{item.label[lang]}</span>
                  <span className="block text-base font-medium text-[#D7E2EA] sm:text-lg lg:text-base">{item.title[lang]}</span>
                </button>
              ))}
            </div>

            <div
              className="relative order-1 h-[min(52svh,480px)] min-h-[380px] cursor-grab touch-pan-y overflow-hidden rounded-[26px] border border-[#D7E2EA]/16 bg-[#0C0C0C] p-4 active:cursor-grabbing sm:min-h-[620px] sm:h-auto sm:p-6 lg:order-2"
              aria-live="polite"
              onWheel={(event) => {
                const horizontalGesture = Math.abs(event.deltaX) > Math.abs(event.deltaY);
                if (window.matchMedia("(max-width: 1023px)").matches && !horizontalGesture) return;
                const delta = horizontalGesture ? event.deltaX : event.deltaY;
                if (Math.abs(delta) < 18 || wheelLockedRef.current) return;
                event.preventDefault();
                wheelLockedRef.current = true;
                moveCarousel(delta > 0 ? 1 : -1);
                window.setTimeout(() => {
                  wheelLockedRef.current = false;
                }, 760);
              }}
              onPointerDown={(event) => {
                if (event.pointerType === "mouse" && event.button !== 0) return;
                pointerStartXRef.current = event.clientX;
              }}
              onPointerUp={(event) => {
                if (pointerStartXRef.current === null) return;
                const distance = event.clientX - pointerStartXRef.current;
                pointerStartXRef.current = null;
                if (Math.abs(distance) >= 52) {
                  suppressCardClickRef.current = true;
                  moveCarousel(distance < 0 ? 1 : -1);
                  window.setTimeout(() => {
                    suppressCardClickRef.current = false;
                  }, 120);
                }
              }}
              onPointerCancel={() => {
                pointerStartXRef.current = null;
              }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(118,33,176,0.1),transparent_62%)]" />
              <div className="pointer-events-none absolute inset-x-[22%] top-[18%] h-[48%] rounded-full bg-[#7621B0]/5 blur-[90px]" />
              <span className="absolute left-1/2 top-5 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#9A4DCC]/40 bg-[#7621B0]/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#D7E2EA]/68">
                {screen.label[lang]}
              </span>

              <div
                className="absolute inset-x-3 bottom-[104px] top-12 sm:inset-x-6 sm:bottom-[118px] sm:top-14"
                style={{ perspective: "1100px", transformStyle: "preserve-3d" }}
              >
                {SCREENS.map((item, index) => {
                  const position = relativePosition(index);
                  const distance = Math.abs(position);
                  const isActive = position === 0;
                  const opacity = distance === 0 ? 1 : distance === 1 ? 0.72 : distance === 2 ? 0.4 : distance === 3 ? 0.18 : 0;

                  return (
                    <button
                      key={item.src}
                      type="button"
                      aria-label={isActive ? `${item.title[lang]}, ${t("open full-size image", "ouvrir en grand format")}` : `${t("Show", "Afficher")} ${item.title[lang]}`}
                      aria-pressed={isActive}
                      tabIndex={distance <= 2 ? 0 : -1}
                      onClick={() => {
                        if (suppressCardClickRef.current) return;
                        if (isActive) setExpandedScreen(index);
                        else selectScreen(index);
                      }}
                      className="absolute left-1/2 top-1/2 h-[90%] w-auto aspect-[864/1821] overflow-hidden rounded-[18px] border border-[#D7E2EA]/18 bg-transparent p-0 shadow-[0_24px_70px_rgba(0,0,0,0.55)] outline-none focus-visible:ring-2 focus-visible:ring-[#9A4DCC] sm:h-[82%] lg:h-[78%]"
                      style={{
                        transform: `translate(-50%, -50%) translateX(calc(${position} * clamp(82px, 11vw, 150px))) translateZ(${-distance * 72}px) rotateY(${position * -34}deg) scale(${isActive ? 1 : Math.max(0.72, 0.88 - distance * 0.04)})`,
                        opacity,
                        zIndex: 20 - distance,
                        filter: `brightness(${isActive ? 1 : Math.max(0.46, 0.78 - distance * 0.1)})`,
                        pointerEvents: opacity === 0 ? "none" : "auto",
                        transition: reduceMotion
                          ? "none"
                          : "transform 780ms cubic-bezier(0.16, 1, 0.3, 1), opacity 520ms ease, filter 520ms ease",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <img
                        src={item.src}
                        alt=""
                        width="864"
                        height="1821"
                        loading={distance <= 1 ? "eager" : "lazy"}
                        fetchPriority={isActive ? "high" : "low"}
                        decoding="async"
                        draggable={false}
                        className="block h-full w-full select-none object-cover"
                      />
                      {isActive && (
                        <span className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white/85 backdrop-blur-md">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="absolute inset-x-4 bottom-5 z-30 text-center sm:inset-x-8 sm:bottom-6">
                <h3 className="text-lg font-semibold text-[#D7E2EA] sm:text-xl">{screen.title[lang]}</h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#D7E2EA]/58 sm:text-base">{screen.description[lang]}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D7E2EA]/10 bg-[#0C0C0C] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1300px]">
          <Reveal>
            <div className="flex items-center gap-3 text-[#B600A8]">
              <Route className="h-5 w-5" />
              <p className="text-xs uppercase tracking-[0.22em]">{t("Technical direction", "Orientation technique")}</p>
            </div>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              {t("Shared where it creates leverage. Native where it shapes the experience.", "Partagé là où c’est un levier. Natif là où cela façonne l’expérience.")}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {ARCHITECTURE.map((item, index) => (
              <Reveal key={item.title}>
                <article className="h-full rounded-[24px] border border-[#D7E2EA]/14 bg-[#D7E2EA]/[0.018] p-6 sm:p-8">
                  <item.icon className="h-6 w-6 text-[#9A4DCC]" />
                  <p className="mt-8 text-[10px] uppercase tracking-[0.18em] text-[#D7E2EA]/42">0{index + 1} · {item.eyebrow[lang]}</p>
                  <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#D7E2EA]/58 sm:text-base">{item.description[lang]}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 sm:py-32 lg:px-10">
        <Reveal className="mx-auto max-w-[1100px] rounded-[30px] border border-[#D7E2EA]/18 bg-[linear-gradient(135deg,rgba(182,0,168,0.12),rgba(118,33,176,0.16))] p-7 text-center sm:rounded-[42px] sm:p-14">
          <p className="text-xs uppercase tracking-[0.22em] text-[#D7E2EA]/48">{t("Have a mobile product in mind?", "Un produit mobile en tête\u00a0?")}</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-[-0.04em] sm:text-6xl">{t("Let’s turn the idea into a focused product.", "Transformons l’idée en un produit ciblé.")}</h2>
          <a
            href="/#contact"
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) return;
              event.preventDefault();
              window.history.pushState({}, "", "/#contact");
              window.dispatchEvent(new Event("popstate"));
            }}
            className="mt-9 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#D7E2EA] px-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#080909] transition-transform hover:-translate-y-1"
          >
            {t("Start a conversation", "Démarrer la discussion")}
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </Reveal>
      </section>
    </main>
  );
}

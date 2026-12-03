import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import CodeCard from "../components/CodeCard";
import FadeIn from "../components/FadeIn";
import LanguageSwitch from "../components/LanguageSwitch";
import Magnet from "../components/Magnet";
import NameShuffle from "../components/NameShuffle";
import { useLanguage } from "../i18n/language";

const NAV_LINKS = [
  { id: "about", label: { en: "About", fr: "À propos" } },
  { id: "services", label: { en: "Services", fr: "Services" } },
  { id: "projects", label: { en: "Projects", fr: "Projets" } },
];

const PORTRAIT_URL = "/portrait.webp";

export default function HeroSection() {
  const { lang, t } = useLanguage();

  return (
      <section
          className="relative flex min-h-[100svh] flex-col"
          style={{ overflowX: "clip" }}
      >
        <FadeIn
            as="nav"
            delay={0}
            y={-20}
            className="flex items-center justify-between px-6 md:px-10 py-5 md:py-6 border-b border-[#D7E2EA]/15"
        >
          <a href="#" className="font-black text-lg md:text-xl text-[#D7E2EA] tracking-tight">
            TA.
          </a>

          <div className="hidden md:flex items-center gap-5 lg:gap-8 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            {NAV_LINKS.map((link, i) => (
                <span key={link.id} className="flex items-center gap-5 lg:gap-8">
              <a
                  href={`#${link.id}`}
                  className="group relative py-1 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm"
              >
                {link.label[lang]}
                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D7E2EA]/70 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </a>
                  {i < NAV_LINKS.length - 1 && (
                      <span className="w-1 h-1 rounded-full bg-[#D7E2EA]/50" />
                  )}
            </span>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <a
                href="#contact"
                className="border border-[#D7E2EA]/40 text-[#D7E2EA] uppercase tracking-wider text-xs sm:text-sm font-medium px-4 py-2 sm:px-5 sm:py-2.5 rounded-md hover:border-[#D7E2EA] transition-colors"
            >
              Contact
            </a>
            <LanguageSwitch />
          </div>
        </FadeIn>

        {/*
          The portrait is sized from the height left under the heading, so it never covers the letters.
          On very short screens this area keeps a minimum height and the page scrolls instead.
        */}
        <div
            className="relative flex flex-1 items-center justify-center px-6"
            style={
              {
                "--title-top": "clamp(1rem, 4svh, 2.5rem)",
                // The French greeting is wider, so it is set a little smaller.
                "--title-size": t(
                  "clamp(2.5rem, min(14.5vw, 18svh), 190px)",
                  "clamp(2.1rem, min(12.5vw, 18svh), 170px)",
                ),
                minHeight: "calc(var(--title-top) + var(--title-size) * 0.72 + 13.5rem)",
              } as CSSProperties
            }
        >
          <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[clamp(360px,min(55vw,70svh),680px)] w-[clamp(360px,min(55vw,70svh),680px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(215,226,234,0.16) 0%, rgba(215,226,234,0) 70%)",
              }}
          />

          <FadeIn
              delay={0.15}
              y={40}
              className="absolute inset-x-0 top-[var(--title-top)] z-20"
          >
            <h1
                aria-label={t("Hi, I'm Tony.", "Je suis Tony.")}
                className="mx-6 md:mx-10 text-center uppercase leading-none whitespace-nowrap"
                style={{
                  fontFamily: '"Black Ops One", sans-serif',
                  fontSize: "var(--title-size)",
                  letterSpacing: "-0.015em",
                }}
            >
              <NameShuffle intro={t("hi, i'm", "je suis")} />
            </h1>
          </FadeIn>

          {/* Fills the area, so the portrait can measure its height in cqh. */}
          <div className="pointer-events-none absolute inset-0 z-30 [container-type:size]">
            <FadeIn
                delay={0.4}
                y={30}
                className="absolute bottom-0 left-1/2 w-[min(clamp(195px,min(26vw,33svh),375px),calc((100cqh_-_var(--title-top)_-_var(--title-size)_*_0.72)_*_802_/_1027))] -translate-x-1/2"
            >
              <Magnet
                  padding={150}
                  strength={3}
                  activeTransition="transform 0.3s ease-out"
                  inactiveTransition="transform 0.6s ease-in-out"
              >
                <img
                    src={PORTRAIT_URL}
                    alt="Tony Aloysius"
                    className="w-full h-auto select-none pointer-events-none"
                    draggable={false}
                />
              </Magnet>
            </FadeIn>
          </div>
        </div>

        <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-8 px-6 md:px-10 pb-8 md:pb-10 md:[@media(max-height:760px)]:pb-5">
          <FadeIn delay={0.5} y={20} className="flex flex-col gap-4 md:[@media(max-height:760px)]:gap-2.5">
            <a
                href="#contact"
                aria-label={t("YNOT Labs, freelance mobile app studio", "YNOT Labs, studio freelance d’applications mobiles")}
                className="inline-flex w-fit items-center gap-3 rounded-full border border-[#D7E2EA]/18 bg-[#D7E2EA]/[0.04] py-2 pl-4 pr-5 transition-colors duration-300 hover:border-[#D7E2EA]/40"
            >
              <img
                  src="/ynot-labs-logo-light.webp"
                  alt=""
                  width={1962}
                  height={339}
                  className="h-4 w-auto"
              />
              <span className="h-3 w-px bg-[#D7E2EA]/25" />
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#D7E2EA]/62 sm:text-[11px]">
                {t("Freelance studio", "Studio freelance")}
              </span>
            </a>
            <p
                className="text-[#D7E2EA] font-light max-w-sm"
                style={{ fontSize: "clamp(0.95rem, 1.6vw, 1.15rem)" }}
            >
              {t(
                "Mobile app developer crafting fast, reliable Android and iOS experiences.",
                "Développeur mobile, je crée des expériences Android et iOS rapides et fiables.",
              )}
            </p>
            <p className="text-[#D7E2EA]/50 uppercase tracking-widest text-xs">
              Kotlin Multiplatform · Compose · REST API · Ktor
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-[#D7E2EA] text-[#0C0C0C] rounded-md px-6 py-3 uppercase tracking-wide text-xs sm:text-sm font-semibold hover:bg-white transition-colors"
              >
                {t("View my work", "Voir mes projets")}
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </a>
            </div>
            <div className="flex items-center gap-2 text-[#D7E2EA]/70 text-xs sm:text-sm mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {t("Available for selected projects", "Disponible pour de nouveaux projets")}
            </div>
          </FadeIn>

          {/* Sits in the gap under the portrait; only where it clears the two text columns. */}
          <FadeIn
              delay={0.7}
              y={20}
              className="absolute bottom-10 md:[@media(max-height:760px)]:bottom-5 left-1/2 hidden w-[min(380px,calc(100vw-880px))] -translate-x-1/2 min-[1200px]:block"
          >
            <CodeCard />
          </FadeIn>

          <FadeIn
              delay={0.6}
              y={20}
              className="flex flex-col items-start md:items-end gap-3 text-[#D7E2EA]/60 text-xs sm:text-sm"
          >
            <span>{t("Based in France · Working worldwide", "Basé en France · Missions partout dans le monde")}</span>
          </FadeIn>
        </div>
      </section>
  );
}
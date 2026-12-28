import { DatabaseZap, Layers3, RadioTower } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "../components/CaseStudyPage";

const CATHOPEDIA: CaseStudy = {
  app: "cathopedia",
  number: "02",
  name: "Cathopedia",
  nameClass: "text-[clamp(2.4rem,13vw,6.2rem)] lg:text-[clamp(3.2rem,5.3vw,5.4rem)]",
  intro: {
    en: "The Catholic Encyclopedia: saints, Scripture, prayer and the Church’s year in one free app.",
    fr: "L’encyclopédie catholique\u00a0: saints, Écriture, prière et année de l’Église dans une seule application gratuite.",
  },
  technologies: ["Kotlin Multiplatform", "Compose", "SQLDelight", "Ktor", "Firebase"],
  banner: { src: "/projects/cathopedia/banner.webp", width: 2172, height: 724 },
  challenge: {
    title: { en: "Catholic knowledge is spread everywhere.", fr: "Le savoir catholique est éparpillé." },
    text: {
      en: "The readings are on one website, the prayers in a booklet, the lives of the saints in another app. Cathopedia links them together, so a feast leads to its saint, and the day’s readings lead to the Bible.",
      fr: "Les lectures sont sur un site, les prières dans un livret, la vie des saints dans une autre application. Cathopedia les relie\u00a0: une fête mène à son saint, et les lectures du jour mènent à la Bible.",
    },
    principles: [
      { en: "Useful offline, for priests and missionaries far from their books", fr: "Utile hors ligne, pour les prêtres et missionnaires loin de leurs livres" },
      { en: "Nine languages, from English and French to Polish and Tamil", fr: "Neuf langues, de l’anglais et du français au polonais et au tamoul" },
      { en: "Free, with no advertising, purchases or subscriptions", fr: "Gratuite, sans publicité, achat ni abonnement" },
    ],
  },
  flow: {
    title: { en: "One faith, one connected library.", fr: "Une foi, une bibliothèque reliée." },
    hint: { en: "Select a screen to explore the app as published on the App Store.", fr: "Sélectionnez un écran pour découvrir l’application publiée sur l’App Store." },
  },
  screens: [
    {
      src: "/projects/cathopedia/home.webp",
      label: { en: "01 · Home", fr: "01 · Accueil" },
      title: { en: "The Church, in your pocket", fr: "L’Église dans votre poche" },
      description: { en: "Daily readings, Catholic news and the saint of the day open the app.", fr: "Lectures du jour, actualités catholiques et saint du jour ouvrent l’application." },
    },
    {
      src: "/projects/cathopedia/widget.webp",
      label: { en: "02 · Widget", fr: "02 · Widget" },
      title: { en: "Today’s liturgy at a glance", fr: "La liturgie du jour en un coup d’œil" },
      description: { en: "A home screen widget shows the day’s celebration and Gospel.", fr: "Un widget d’écran d’accueil affiche la célébration et l’Évangile du jour." },
    },
    {
      src: "/projects/cathopedia/explore.webp",
      label: { en: "03 · Explore", fr: "03 · Explorer" },
      title: { en: "One map of the Catholic faith", fr: "La foi catholique, thème par thème" },
      description: { en: "The Holy See, sacred symbols, the Catechism and more, gathered by topic.", fr: "Le Saint-Siège, les symboles sacrés, le Catéchisme et plus, réunis par thème." },
    },
    {
      src: "/projects/cathopedia/bible.webp",
      label: { en: "04 · Bible", fr: "04 · Bible" },
      title: { en: "All 73 books to read", fr: "Les 73 livres à lire" },
      description: { en: "Search, reading plans and links from the readings of the day.", fr: "Recherche, plans de lecture et liens depuis les lectures du jour." },
    },
    {
      src: "/projects/cathopedia/quiz.webp",
      label: { en: "05 · Quiz", fr: "05 · Quiz" },
      title: { en: "Learn the faith by playing", fr: "Apprendre la foi en jouant" },
      description: { en: "Each answer comes with a short explanation, so a quiz also teaches.", fr: "Chaque réponse est accompagnée d’une courte explication\u00a0: le quiz enseigne aussi." },
    },
    {
      src: "/projects/cathopedia/prayers.webp",
      label: { en: "06 · Prayers", fr: "06 · Prières" },
      title: { en: "Find any prayer in seconds", fr: "Trouver une prière en quelques secondes" },
      description: { en: "Everyday prayers, novenas, chaplets and the Way of the Cross, with read-aloud.", fr: "Prières quotidiennes, neuvaines, chapelets et chemin de croix, avec lecture à voix haute." },
    },
    {
      src: "/projects/cathopedia/rosary.webp",
      label: { en: "07 · Rosary", fr: "07 · Rosaire" },
      title: { en: "Pray the Rosary, bead by bead", fr: "Prier le rosaire, grain par grain" },
      description: { en: "The words, the mystery and the place in the decade stay on one screen.", fr: "Les paroles, le mystère et la place dans la dizaine restent sur un seul écran." },
    },
    {
      src: "/projects/cathopedia/feasts.webp",
      label: { en: "08 · Feasts", fr: "08 · Fêtes" },
      title: { en: "Every great feast, year by year", fr: "Les grandes fêtes, année après année" },
      description: { en: "A calendar of the Church’s feasts, with or without the saints’ memorials.", fr: "Un calendrier des fêtes de l’Église, avec ou sans les mémoires des saints." },
    },
    {
      src: "/projects/cathopedia/saints.webp",
      label: { en: "09 · Saints", fr: "09 · Saints" },
      title: { en: "Meet the saints", fr: "Découvrir les saints" },
      description: { en: "281 saints with their feast day, patronage and biography.", fr: "281 saints avec leur fête, leur patronage et leur biographie." },
    },
    {
      src: "/projects/cathopedia/themes.webp",
      label: { en: "10 · Liturgical year", fr: "10 · Année liturgique" },
      title: { en: "Follow the liturgical year", fr: "Suivre l’année liturgique" },
      description: { en: "The colours of the app change with the season of the Church.", fr: "Les couleurs de l’application changent avec le temps liturgique." },
    },
  ],
  technical: {
    title: {
      en: "One shared codebase. A library that works without a connection.",
      fr: "Un seul code partagé. Une bibliothèque qui fonctionne sans connexion.",
    },
    cards: [
      {
        icon: Layers3,
        eyebrow: { en: "Shared foundation", fr: "Socle partagé" },
        title: "Kotlin + Compose Multiplatform",
        description: {
          en: "Logic and interface are written once. Platform code is kept for what belongs to the system, such as the iOS home screen widget in Swift.",
          fr: "La logique et l’interface sont écrites une seule fois. Le code natif est réservé à ce qui relève du système, comme le widget iOS en Swift.",
        },
      },
      {
        icon: DatabaseZap,
        eyebrow: { en: "Offline first", fr: "Hors ligne d’abord" },
        title: "SQLDelight + SQLite",
        description: {
          en: "The encyclopedia ships inside the app. Entries are linked to each other and covered by full-text search, without a connection.",
          fr: "L’encyclopédie est livrée dans l’application. Les fiches sont reliées entre elles et accessibles par recherche plein texte, sans connexion.",
        },
      },
      {
        icon: RadioTower,
        eyebrow: { en: "Always current", fr: "Toujours à jour" },
        title: "Ktor",
        description: {
          en: "Catholic news refreshes without waiting for an app release, and a bundled copy keeps it readable offline.",
          fr: "Les actualités catholiques se mettent à jour sans nouvelle version, et une copie intégrée les garde lisibles hors ligne.",
        },
      },
    ],
  },
};

export default function CathopediaCaseStudy() {
  return <CaseStudyPage study={CATHOPEDIA} />;
}

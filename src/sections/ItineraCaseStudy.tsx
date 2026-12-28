import { Database, Layers3, Smartphone } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "../components/CaseStudyPage";

const ITINERA: CaseStudy = {
  app: "itinera",
  number: "01",
  name: "Itinera",
  nameClass: "text-[clamp(4rem,12vw,9rem)]",
  intro: {
    en: "A cross-platform travel companion for shared itineraries, ticket storage and group expenses.",
    fr: "Un compagnon de voyage multiplateforme\u00a0: itinéraires partagés, billets et dépenses de groupe.",
  },
  technologies: ["Kotlin Multiplatform", "Compose", "SwiftUI", "Firebase"],
  banner: { src: "/projects/itinera/feature_graphic.webp", width: 2172, height: 724 },
  challenge: {
    title: { en: "Group travel creates scattered information.", fr: "Voyager en groupe disperse les informations." },
    text: {
      en: "Plans live in messages, tickets stay in different inboxes, and shared costs are remembered by different people. Itinera brings those essential parts of a trip into one focused product.",
      fr: "Le programme vit dans les messages, les billets dorment dans différentes boîtes mail et chacun retient une partie des dépenses. Itinera réunit ces éléments essentiels d’un voyage dans un seul produit.",
    },
    principles: [
      { en: "One shared source of truth for the group", fr: "Une source de vérité commune pour le groupe" },
      { en: "Fast access to plans and documents while travelling", fr: "Un accès rapide au programme et aux documents en voyage" },
      { en: "Clear ownership and balances for shared expenses", fr: "Des dépenses partagées avec payeurs et soldes clairs" },
    ],
  },
  flow: {
    title: { en: "One trip, one continuous flow.", fr: "Un voyage, un parcours continu." },
    hint: { en: "Select each stage to move through the core journey.", fr: "Sélectionnez une étape pour parcourir le trajet principal." },
  },
  screens: [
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
  ],
  technical: {
    title: {
      en: "Shared where it creates leverage. Native where it shapes the experience.",
      fr: "Partagé là où c’est un levier. Natif là où cela façonne l’expérience.",
    },
    cards: [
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
    ],
  },
};

export default function ItineraCaseStudy() {
  return <CaseStudyPage study={ITINERA} />;
}

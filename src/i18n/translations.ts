export type Lang = "fr" | "en";

// Espace insécable, pour la typographie française (avant « : ; ? » et dans les guillemets).
const _ = " ";

const fr = {
  meta: {
    home: {
      title: "Appsthru — Intégration d’applications et observabilité",
      description: `D’un bout à l’autre${_}: de l’idée jusqu’à l’app en production. Appsthru intègre vos applications et rend votre infrastructure observable.`,
    },
    projects: {
      title: "Projets",
      description:
        "Le catalogue des projets Appsthru : outils, intégrations et applications, avec leur code sur GitHub.",
    },
    contact: {
      title: "Contact",
      description: "Décrivez votre projet à Appsthru.",
    },
    legal: {
      title: "Mentions légales",
      description: "Mentions légales du site Appsthru.",
    },
    notFound: {
      title: "Page introuvable",
      description: "Cette page n’existe pas ou a été déplacée.",
    },
  },
  a11y: { skip: "Aller au contenu", menu: "Menu" },
  nav: {
    home: "Accueil",
    projects: "Projets",
    contact: "Contact",
    cta: "Demander un devis",
    switchLang: "English",
    switchLangLabel: "Read this site in English",
  },
  routes: {
    home: "/",
    projects: "/projets",
    contact: "/contact",
    legal: "/mentions-legales",
  },
  footer: {
    tagline: "D’un bout à l’autre",
    legal: "Mentions légales",
    rights: "Tous droits réservés.",
  },
  hero: {
    lines: [`D’un bout à l’autre${_}:`, "de l’idée jusqu’à l’app en production"],
    sub: `Nous intégrons vos applications et rendons votre infrastructure observable${_}: API, pipelines, métriques, logs et traces. Un seul interlocuteur, de l’audit à la mise en production.`,
    primary: "Demander un devis",
    secondary: "Voir les projets",
  },
  services: {
    kicker: "01 · Ce que nous faisons",
    items: [
      {
        title: "Intégration d’applications",
        body: "Vos outils on-premise et cloud échangent leurs données sans ressaisie : API, connecteurs, files de messages et pipelines, documentés et testés.",
        icon: "lucide:plug-zap",
      },
      {
        title: "Observabilité",
        body: "Métriques, logs et traces au même endroit, avec Prometheus, Grafana et OpenTelemetry. Vous voyez une panne avant vos utilisateurs.",
        icon: "lucide:activity",
      },
      {
        title: "Conseil et accompagnement",
        body: "Un ingénieur senior à vos côtés pour cadrer, choisir l’architecture et livrer. Les outils d’IA accélèrent le travail, l’expertise le garantit.",
        icon: "lucide:compass",
      },
    ],
  },
  featured: {
    kicker: "02 · Projets récents",
    all: "Voir tous les projets",
  },
  method: {
    kicker: "03 · Comment nous travaillons",
    title: "Déroulé d’une mission",
    cols: { num: "N°", step: "Étape", value: "Engagement", note: "Détail" },
    rows: [
      { step: "Premier échange", value: "30 min", note: "En visio, sans engagement." },
      { step: "Devis", value: "48 h", note: "Périmètre, délais et prix écrits noir sur blanc." },
      { step: "Réalisation", value: "Par étapes", note: "Un point chaque semaine, une démonstration à chaque étape." },
      { step: "Mise en production", value: "Documentée", note: "Vous gardez le code, la documentation et la main." },
    ],
  },
  close: {
    kicker: "04 · Votre projet",
    title: "Parlons de votre projet",
    sub: "Décrivez votre besoin en quelques lignes. Nous revenons vers vous sous 48 h avec une première réponse.",
    cta: "Demander un devis",
  },
  projects: {
    kicker: "Catalogue",
    title: "Projets",
    intro: "Les outils, intégrations et applications que nous avons conçus. Le code de chacun est ouvert sur GitHub.",
    repo: "Voir le code",
    demo: "Voir le projet",
    empty: "Aucun projet pour l’instant.",
  },
  contact: {
    kicker: "Contact",
    title: "Décrivez votre projet",
    intro: "Écrivez-nous à l’adresse ci-dessous. Nous répondons sous 48 h, du lundi au vendredi.",
    emailLabel: "E-mail",
    elsewhere: "Ailleurs",
    write: "Écrire un e-mail",
  },
  notFound: {
    title: "Page introuvable",
    sub: "Cette page n’existe pas ou a été déplacée.",
    home: "Revenir à l’accueil",
  },
};

const en: typeof fr = {
  meta: {
    home: {
      title: "Appsthru — Application integration and observability",
      description:
        "End to end: from the idea to the app in production. Appsthru integrates your applications and makes your infrastructure observable.",
    },
    projects: {
      title: "Projects",
      description:
        "The Appsthru project catalogue: tools, integrations and applications, with their code on GitHub.",
    },
    contact: { title: "Contact", description: "Tell Appsthru about your project." },
    legal: { title: "Legal notice", description: "Legal notice for the Appsthru website." },
    notFound: { title: "Page not found", description: "This page does not exist or has moved." },
  },
  a11y: { skip: "Skip to content", menu: "Menu" },
  nav: {
    home: "Home",
    projects: "Projects",
    contact: "Contact",
    cta: "Request a quote",
    switchLang: "Français",
    switchLangLabel: "Lire ce site en français",
  },
  routes: {
    home: "/en/",
    projects: "/en/projects",
    contact: "/en/contact",
    legal: "/mentions-legales",
  },
  footer: {
    tagline: "End to end",
    legal: "Legal notice",
    rights: "All rights reserved.",
  },
  hero: {
    lines: ["End to end:", "from the idea to the app in production"],
    sub: "We integrate your applications and make your infrastructure observable: APIs, pipelines, metrics, logs and traces. One point of contact, from the audit to production.",
    primary: "Request a quote",
    secondary: "See the projects",
  },
  services: {
    kicker: "01 · What we do",
    items: [
      {
        title: "Application integration",
        body: "Your on-premise and cloud tools exchange data with no re-keying: APIs, connectors, message queues and pipelines, documented and tested.",
        icon: "lucide:plug-zap",
      },
      {
        title: "Observability",
        body: "Metrics, logs and traces in one place, with Prometheus, Grafana and OpenTelemetry. You see an outage before your users do.",
        icon: "lucide:activity",
      },
      {
        title: "Consulting",
        body: "A senior engineer at your side to frame the work, choose the architecture and deliver. AI tools speed up the work; expertise guarantees it.",
        icon: "lucide:compass",
      },
    ],
  },
  featured: { kicker: "02 · Recent projects", all: "See all projects" },
  method: {
    kicker: "03 · How we work",
    title: "How an engagement runs",
    cols: { num: "No.", step: "Step", value: "Commitment", note: "Detail" },
    rows: [
      { step: "First call", value: "30 min", note: "By video, no commitment." },
      { step: "Quote", value: "48 h", note: "Scope, timeline and price in writing." },
      { step: "Delivery", value: "In stages", note: "A check-in every week, a demo at every stage." },
      { step: "Production", value: "Documented", note: "You keep the code, the docs and control." },
    ],
  },
  close: {
    kicker: "04 · Your project",
    title: "Let’s talk about your project",
    sub: "Describe what you need in a few lines. We get back to you within 48 h with a first answer.",
    cta: "Request a quote",
  },
  projects: {
    kicker: "Catalogue",
    title: "Projects",
    intro: "The tools, integrations and applications we have built. The code of each one is open on GitHub.",
    repo: "See the code",
    demo: "See the project",
    empty: "No projects yet.",
  },
  contact: {
    kicker: "Contact",
    title: "Tell us about your project",
    intro: "Write to us at the address below. We answer within 48 h, Monday to Friday.",
    emailLabel: "Email",
    elsewhere: "Elsewhere",
    write: "Write an email",
  },
  notFound: {
    title: "Page not found",
    sub: "This page does not exist or has moved.",
    home: "Back to home",
  },
};

export const translations: Record<Lang, typeof fr> = { fr, en };

export function useTranslations(lang: Lang) {
  return translations[lang];
}

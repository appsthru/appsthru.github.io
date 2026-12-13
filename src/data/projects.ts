/**
 * Catalogue des projets présentés sur /projets (et /en/projects).
 *
 * Pour ajouter un projet : copiez un bloc, remplissez-le, puis poussez.
 * - `visible: false` garde le projet hors du site (par exemple un dépôt encore privé).
 * - `featured: true` le met aussi en avant sur la page d'accueil (3 au plus).
 * - `repo` est le lien GitHub, `demo` un lien vers l'application en ligne (facultatif).
 */
export type ProjectCategory = "observability" | "integration" | "tooling" | "app";

export interface Project {
  slug: string;
  name: string;
  year: number;
  category: ProjectCategory;
  stack: string[];
  repo: string;
  demo?: string;
  featured?: boolean;
  visible: boolean;
  summary: { fr: string; en: string };
}

export const categoryLabels: Record<ProjectCategory, { fr: string; en: string }> = {
  observability: { fr: "Observabilité", en: "Observability" },
  integration: { fr: "Intégration", en: "Integration" },
  tooling: { fr: "Outillage", en: "Tooling" },
  app: { fr: "Application", en: "Application" },
};

export const projects: Project[] = [
  {
    slug: "spark-sdd-framework",
    name: "Spark SDD Framework",
    year: 2026,
    category: "tooling",
    stack: ["Spec-driven development", "Markdown"],
    repo: "https://github.com/appsthru/spark-sdd-framework",
    demo: "https://appsthru.github.io/spark-sdd-framework/",
    featured: true,
    visible: true,
    summary: {
      fr: "Un cadre minimaliste pour spécifier un projet avant de le coder, et éviter qu’il ne grossisse sans raison.",
      en: "A minimalist framework to specify a project before coding it, and keep it from growing without reason.",
    },
  },
  {
    slug: "focus-pomodoro",
    name: "Focus",
    year: 2026,
    category: "app",
    stack: ["PWA", "JavaScript", "Service Worker"],
    repo: "https://github.com/aurel-appsthru/focus-pomodoro",
    demo: "https://aurel-appsthru.github.io/focus-pomodoro/",
    featured: true,
    visible: true,
    summary: {
      fr: "Une application Pomodoro installable, sans compte ni serveur : elle fonctionne hors ligne et garde vos données sur votre appareil.",
      en: "An installable Pomodoro app with no account and no server: it works offline and keeps your data on your device.",
    },
  },
  {
    slug: "iphoto-exporter",
    name: "iPhotoExporter",
    year: 2012,
    category: "integration",
    stack: ["Python", "macOS"],
    repo: "https://github.com/aurel-appsthru/iPhotoExporter",
    featured: true,
    visible: true,
    summary: {
      fr: "Exporte et synchronise les albums et événements iPhoto vers de simples dossiers : 12 Go archivés en 4 min 30.",
      en: "Exports and syncs iPhoto albums and events to plain folders: 12 GB archived in 4 min 30 s.",
    },
  },
  {
    slug: "wordpress-to-tumblr",
    name: "WordPress to Tumblr",
    year: 2012,
    category: "integration",
    stack: ["PHP", "API Tumblr"],
    repo: "https://github.com/aurel-appsthru/Wordpress-to-Tumblr",
    visible: true,
    summary: {
      fr: "Migre les articles WordPress vers Tumblr avec leurs tags, types et codes courts, et produit la table des redirections 301.",
      en: "Migrates WordPress posts to Tumblr with their tags, types and shortcodes, and produces the 301 redirect table.",
    },
  },

  // — Dépôts encore privés : passez `visible: true` une fois le dépôt rendu public —
  {
    slug: "promql-anomaly-detection",
    name: "PromQL Anomaly Detection",
    year: 2026,
    category: "observability",
    stack: ["Prometheus", "PromQL", "Grafana"],
    repo: "https://github.com/aurel-appsthru/promql-anomaly-detection",
    visible: false,
    summary: {
      fr: "Détection d’anomalies sur vos métriques Prometheus, en PromQL pur, sans service de machine learning à opérer.",
      en: "Anomaly detection on your Prometheus metrics, in plain PromQL, with no machine-learning service to run.",
    },
  },
  {
    slug: "mammouth-promexporter",
    name: "Mammouth Budget Exporter",
    year: 2026,
    category: "observability",
    stack: ["Python", "Prometheus"],
    repo: "https://github.com/aurel-appsthru/mammouth-promexporter",
    visible: false,
    summary: {
      fr: "Un exporter Prometheus qui suit la consommation de budget Mammouth.ai, pour l’afficher et l’alerter dans Grafana.",
      en: "A Prometheus exporter that tracks Mammouth.ai budget usage, to chart and alert on it in Grafana.",
    },
  },
  {
    slug: "markitdownui",
    name: "MarkItDown UI",
    year: 2026,
    category: "tooling",
    stack: ["Python", "Windows"],
    repo: "https://github.com/aurel-appsthru/markitdownui",
    visible: false,
    summary: {
      fr: "Un outil Windows qui convertit un fichier ou une page web en Markdown avec MarkItDown.",
      en: "A Windows tool that turns a file or a web page into Markdown with MarkItDown.",
    },
  },
];

export const visibleProjects = projects.filter((p) => p.visible);
export const featuredProjects = visibleProjects.filter((p) => p.featured).slice(0, 3);

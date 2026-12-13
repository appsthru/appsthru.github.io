# Appsthru — site vitrine

Site d’[Appsthru](https://appsthru.github.io) : présentation des services et catalogue des projets, en français et en anglais.

Construit avec [Astro 5](https://astro.build/) et le design system **Appsthru Industry** (tokens, composants et polices Barlow dans `src/styles/ds/`). Publié sur GitHub Pages par le workflow `.github/workflows/deploy.yml` à chaque push sur `main`.

## Ajouter un projet au catalogue

Tout se passe dans `src/data/projects.ts` : copiez un bloc, remplissez le nom, l’année, le résumé (FR et EN), les technologies et le lien GitHub, puis poussez sur `main`. `visible: false` garde un projet hors du site, `featured: true` le met en avant sur l’accueil.

## Textes

Tous les textes sont dans `src/i18n/translations.ts` (FR puis EN). Les mentions légales sont dans `src/pages/mentions-legales.astro` : complétez les éléments entre crochets une fois le SIRET obtenu. L’adresse LinkedIn se règle dans `src/config/site.ts`.

## Commandes

| Commande          | Action                                        |
| :---------------- | :-------------------------------------------- |
| `npm install`     | Installe les dépendances                      |
| `npm run dev`     | Serveur de développement sur `localhost:4321` |
| `npm run build`   | Génère le site statique dans `dist/`          |
| `npm run preview` | Prévisualise le build en local                |

## Licence

Code sous licence MIT — voir [LICENSE](./LICENSE). Le logo et la charte Appsthru ne sont pas couverts par cette licence. Polices Barlow sous SIL Open Font License (`src/styles/ds/fonts/OFL.txt`).

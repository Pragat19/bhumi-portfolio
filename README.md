# Bhumi Moradiya · Portfolio

A responsive, light-theme React portfolio for a Flutter developer. The content is based on the supplied résumé.

## Getting started

Install Node.js 20.19+ or 22.12+ and npm, then run these commands from the project folder.

~~~sh
npm install
npm run dev
~~~

Open the local URL printed by Vite. To expose the development server to a phone on the same network, run `npm run dev -- --host` and open the network URL printed in the terminal.

## Production

~~~sh
npm run lint
npm run build
npm run preview
~~~

Deploy the generated `dist/` directory to a static hosting service. The site assumes deployment at the domain root.

## Project structure

~~~text
src/
  components/     Shared navigation, icons, headings and project cards
  data/           Résumé content and contact details
  sections/       One React component per portfolio section
  styles/         Global styles and responsive section styles
public/           Original SVG artwork, favicon and downloadable résumé
~~~

## Editing content

Update `src/data/portfolio.js` to change experience, education, skills, projects or contact details. Update the hero copy in `src/sections/Hero.jsx` and replace the PDF in `public/` when the résumé changes. The project illustrations are conceptual vectors.

## Email contact

The contact form opens the visitor’s default email application with a prefilled message addressed to the email in `src/data/portfolio.js`. The visitor sends the message from that application. A server or email service is needed for direct delivery from the website.

## Accessibility

The site includes keyboard focus states, a skip link, semantic sections, labelled form fields, native project dialogs, a mobile navigation toggle and reduced-motion support.

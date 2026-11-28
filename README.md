# Personal Portfolio

This is a personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS. It showcases software projects, creative work, skills, and contact information.

## Technologies Used

The project uses the following technologies, based on the existing project files:

- React
- TypeScript
- Vite
- Tailwind CSS
- ESLint
- Lucide React
- Supabase JavaScript client

## Project Structure

- `src/App.tsx` — main page layout and overall section structure
- `src/data/portfolio.ts` — portfolio content such as project details, creative work items, and skills
- `src/components/` — reusable sections including Navbar, Hero, Projects, Creative Work, Skills, Contact, and Footer
- `src/index.css` — global styles and Tailwind-based design setup
- `package.json` — project scripts and dependencies
- `public/images/portfolio/design/` — local images used by the graphic design and branding gallery
- `public/images/portfolio/websites/` — website project images

## Portfolio Sections

The website includes these main sections:

- Hero
- Software Projects
- Creative Work
- About
- Skills
- Contact

## Updating Portfolio Content

The content for projects, creative work, and skills is stored in `src/data/portfolio.ts`. To update project titles, descriptions, links, categories, or skills, edit that file and keep the same structure used by the app. The site reads this data and renders it into the sections on the page.

## Local Setup

To run this project locally:

1. Open the project folder in your terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal in your browser.

5. To build the project for production:

   ```bash
   npm run build
   ```

## Available Scripts

The project includes these scripts from `package.json`:

- `npm run dev` — starts the development server
- `npm run build` — creates a production build
- `npm run preview` — previews the production build locally
- `npm run lint` — runs ESLint
- `npm run typecheck` — checks TypeScript types

## Notes

This project is a portfolio website for presenting personal work and experience. The content is maintained in the data and component files used by the app. No deployment URL or production environment has been verified in the project files.

## Contact

This portfolio includes contact details such as email, phone, GitHub, Behance, and X. Update the information in the relevant component or data file if needed.

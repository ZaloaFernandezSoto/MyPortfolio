# Zaloa Fernández Soto | React Portfolio

Personal portfolio website built with **React**, **React Router** and **Vite**.
It presents my background, projects, education, services and contact details.

## Pages

| Route         | Page       | Content                                                                 |
| ------------- | ---------- | ----------------------------------------------------------------------- |
| `/`           | Home       | Welcome message, mission statement, services teaser, call to action      |
| `/about`      | About Me   | Personal introduction, portrait, languages, skills and resume (PDF)      |
| `/projects`   | Projects   | Three highlighted projects with images, role, outcome and repository     |
| `/education`  | Education  | Academic timeline and relevant practical experience                      |
| `/services`   | Services   | Information systems consulting, AI for business and related services    |
| `/contact`    | Contact Me | Validated contact form; on submit the visitor is redirected to Home      |

## Tech stack

- React 18 (functional components and hooks)
- React Router 6 (client-side routing, `NavLink`, router state)
- Vite 5 (development server and production build)
- Plain CSS with custom properties (responsive, accessible, reduced-motion aware)

## Project structure

```
src/
  components/   Reusable UI: NavBar, Footer, Logo, PageHeader, ProjectCard, ServiceCard, ScrollToTop
  data/         profile.js, all site content in one place
  pages/        Home, About, Projects, Education, Services, Contact, NotFound
  styles/       index.css, global styles and design tokens
public/
  images/       Portrait and illustrations
  resume/       Resume PDF linked from the About Me page
```

## Run locally

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # production build in ./dist
npm run preview    # preview the production build
```

## Deployment

The project is ready to deploy on **Vercel** (`vercel.json`) or **Netlify** (`netlify.toml`).
Both configurations rewrite every path to `index.html`, so direct links such as `/projects` work.

**Vercel:** import the GitHub repository at https://vercel.com/new, keep the detected *Vite* preset and click *Deploy*.

**Netlify:** choose *Add new site → Import an existing project*, select the repository
(build command `npm run build`, publish directory `dist`) and deploy.

## Contact form behaviour

The form validates the first name, last name, contact number, email address and message. When every field is valid, the data is captured
and the visitor is redirected to the Home page, which displays a confirmation message with the submitted details.

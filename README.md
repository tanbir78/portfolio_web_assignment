# Tanbir Hasan Jewel — Developer Portfolio

A modern, responsive personal portfolio showcasing my technical skills, projects, achievements, education, and journey as a Full-Stack Developer.

## ✨ Features

- Responsive desktop and mobile design
- Interactive Day/Night theme switch
- Floating particles and smooth animations
- About, Experience, Education, and Tech Stack sections
- Projects, Achievements, and Certificates showcase
- Contact form and social media integration
- SEO optimization and accessibility support
- Multi-page navigation
- API integration using Fetch API and jQuery AJAX

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React.js, TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| API | Next.js Route Handlers |
| Client Requests | Fetch API, jQuery AJAX |
| Tools | Git, GitHub, VS Code |
| Deployment | Vercel |

## 🚀 Getting Started

### Requirements

- Node.js 20.9+
- npm
- Git

### Installation

```bash
git clone https://github.com/tanbir78/portfolio_1.git
cd portfolio_1
npm install
npm run dev
```

Open the local development URL shown in your terminal.

> If your development script uses port 5000, open `http://localhost:5000`.

## ⚙️ Available Commands

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm start         # Start production server
npm run lint      # Run ESLint
npm run typecheck # Run TypeScript checks
```

## 📁 Project Customization

| File / Directory | Purpose |
|---|---|
| `src/content/profile.ts` | Personal information, education, skills, experience |
| `src/content/projects.ts` | Project details and links |
| `src/lib/achievements.ts` | Achievements and awards |
| `src/lib/certifications.ts` | Certificates |
| `src/app/globals.css` | Theme colors, animations and global styles |
| `public/` | Images, project assets and certificates |

## 🌗 Theme System

**Day Mode**
- Warm ivory background
- Elegant pastel accents
- Clean and readable interface

**Night Mode**
- Deep indigo background
- Soft lavender accents
- Comfortable low-light experience

The selected theme preference is saved locally.

## 📄 Coursework Assignment Implementation

This project includes multiple linked pages:

| Route | Purpose |
|---|---|
| `/` | Home and portfolio overview |
| `/about` | Personal background and education |
| `/projects` | Projects and development work |
| `/contact` | Contact form and communication |

A shared navigation component is rendered through the root layout to maintain consistent navigation across pages.

### Asynchronous Requests

**1. Fetch API — Contact Form**

- Sends form data to `POST /api/contact`.
- Submits without reloading the page.
- The API validates submitted fields and returns a response.

**2. jQuery AJAX — Latest Updates**

- Sends a `GET` request to `/api/updates`.
- Retrieves JSON data asynchronously.
- Displays the returned information on the Contact page.

> Note: The demonstration contact API validates submissions only. It does not currently store messages or send emails.

## 🌐 Deployment

This Next.js project can be deployed using [Vercel](https://vercel.com/).

### Deployment Steps

1. Push the project to GitHub.
2. Sign in to Vercel using GitHub.
3. Import the project repository.
4. Configure `NEXT_PUBLIC_SITE_URL` with your deployed site URL if required by the project.
5. Deploy the application.
6. Test all pages and API endpoints.

**Important:** Keep Next.js server functionality enabled. Do not use static export when deploying the API route handlers.

## 👨‍💻 About Me

I'm **Tanbir Hasan Jewel**, a CSE student from Bangladesh passionate about Full-Stack Development and Competitive Programming.

### Achievements

- Solved 700+ programming problems on Codeforces.
- Achieved a peak Codeforces rating of 1200+.
- Participated in university programming contests and earned placements.
- Interested in MERN Stack and modern web development.

## 📬 Connect With Me

- **GitHub:** [github.com/tanbir78](https://github.com/tanbir78)
- **LinkedIn:** [Tanbir Hasan Jewel](https://www.linkedin.com/in/tanbir-hasan-jewel-713336357)
- **Email:** thjewel800@gmail.com
- **X:** [@TanbirHasanj](https://x.com/TanbirHasanj)

---

*Crafting ideas into reality, one line of code at a time.*

**Made with care by Tanbir Hasan Jewel · Bangladesh**

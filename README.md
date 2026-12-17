# Aashish Singh — Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-lake-alpha-40.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A modern, responsive personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **GSAP**, deployed on **Vercel**. It showcases my background in AI & Machine Learning, IT Infrastructure & Networking, projects, live competitive programming stats, and a working contact form.

🔗 **Live Site:** https://portfolio-lake-alpha-40.vercel.app/

---

## ✨ Key Features

- **Interactive Sections:** Hero, About, Skills & Certifications, Projects, Coding Profiles, Experience & Education, Contact, and Footer.
- **Live Coding Profiles (`/api/leetcode`, `/api/codechef`):** Fetches real-time LeetCode and CodeChef statistics through Vercel Serverless Functions with graceful fallback data.
- **Working Contact Form:** Powered by **Web3Forms** so visitors can send messages directly to my Gmail (`eren.ashish@gmail.com`) with loading, success, and `mailto:` fallback states.
- **Smooth Animations:** Scroll-triggered and entrance animations built with **GSAP (`ScrollTrigger`)** and **Framer Motion**.
- **Responsive Design:** Mobile-first layout styled with **Tailwind CSS v4**.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 |
| **Animations & Icons** | GSAP (`@gsap/react`), Framer Motion, Lucide React, React Icons |
| **Backend / API** | Vercel Serverless Functions (`/api/leetcode.js`, `/api/codechef.js`) |
| **Email Delivery** | Web3Forms API |
| **Linting & Tooling** | Oxlint |

---

## 📁 Project Structure

```text
portfolio/
├── api/
│   ├── codechef.js          # Vercel serverless function for CodeChef stats
│   └── leetcode.js          # Vercel serverless function for LeetCode stats
├── public/                  # Static assets & project images
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── CodingProfiles.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js # Centralized portfolio content & links
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started Locally

### 1. Clone & Install

```bash
git clone https://github.com/erenashish/portfolio.git
cd portfolio
npm install
```

### 2. Environment Variables (Optional)

Create a `.env` file in the project root if you want to override the Web3Forms access key for the contact form:

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

### 3. Run Development Server

```bash
npm run dev
```

> **Note:** Serverless routes under `/api/*` (`/api/leetcode`, `/api/codechef`) run automatically on Vercel or locally via `npx vercel dev`.

### 4. Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across the codebase |

---

## 🌐 Connect With Me

- **GitHub:** [github.com/erenashish](https://github.com/erenashish)
- **LinkedIn:** [linkedin.com/in/aashish-singh-7a1bbb335](https://www.linkedin.com/in/aashish-singh-7a1bbb335)
- **LeetCode:** [leetcode.com/u/Eren_ashish41](https://leetcode.com/u/Eren_ashish41/)
- **CodeChef:** [codechef.com/users/erenashish_05](https://www.codechef.com/users/erenashish_05)
- **Email:** [eren.ashish@gmail.com](mailto:eren.ashish@gmail.com)

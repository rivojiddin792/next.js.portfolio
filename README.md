# 🧑‍💻 Personal Portfolio — Next.js 14 + Tailwind CSS

A modern and fully responsive personal portfolio website built with **Next.js 14 (App Router)** and **Tailwind CSS**, featuring both **Dark & Light mode** support.

---

## ⚙️ Tech Stack

- **Next.js 14 (App Router)**
- **React 18**
- **Tailwind CSS**
- **TypeScript (TSX)**
- **Framer Motion** *(optional, for smooth animations)*
- **Lucide Icons** *(for clean modern icons)*

---

## 📁 Project Structure

portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│
├── components/
│   ├── CustomCursor.tsx
│   ├── ThemeSwitcher.tsx
│   ├── ParticlesBackground.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── ui/
│       └── sonner.tsx
│
├── public/
│   ├── images/
│   └── favicon.ico
│
├── tailwind.config.js
├── tsconfig.json
├── next.config.mjs
└── package.json

---

## 🎨 Features

- 🔥 **Fully responsive** design (mobile → desktop)
- 🌗 **Dark & Light mode** toggle with smooth transition
- ⚡ **Optimized performance** using Next.js Image and dynamic imports
- 🎬 Optional **scroll animations** using Framer Motion
- 🧩 Modular, reusable React components

---

## 🚀 Getting Started

```bash
# 1️⃣ Create Next.js app
npx create-next-app@latest portfolio --typescript

# 2️⃣ Install dependencies
npm install tailwindcss lucide-react framer-motion

# 3️⃣ Initialize Tailwind
npx tailwindcss init -p

# 4️⃣ Start development server
npm run dev

---

| Component    | Description                                    |
| ------------ | ---------------------------------------------- |
| **Hero**     | Intro section with name, role, and CTA buttons |
| **About**    | Short biography and experience summary         |
| **Skills**   | List of technical skills or tools              |
| **Projects** | Portfolio showcase with links                  |
| **Contact**  | Contact form or social links                   |
| **Footer**   | Copyright, credits, and social icons           |

---

🌐 Deployment

Deploy easily on:

Vercel (recommended)

Netlify

GitHub Pages (with static export)

---

🧭 Roadmap

Setup Next.js + Tailwind project structure ✅

Add ThemeContext for dark/light mode

Build Hero section

Build About, Skills, Projects, Contact

Add Footer and polish responsive layout

Final optimization + deployment to Vercel

Author: Rivojiddeen Komiljanov
Role: Frontend Developer
Year: 2025
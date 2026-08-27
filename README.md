
# Kiran Atyam — GCP Cloud Engineer & Full Stack Developer Portfolio

A modern, interactive, print-friendly portfolio landing page built for **Kiran Atyam**, a Google Cloud (GCP) Engineer and Full Stack Developer with 3.5+ years of enterprise experience at Tata Consultancy Services.

---

## Live Demo

- **Preview:** https://id-preview--a8aa0f00-ee10-405f-b011-e838bbf49851.lovable.app
- **Published:** https://kirans-dual-canvas.lovable.app

---

## Overview

This portfolio highlights cloud-first engineering experience (GCP, Terraform, Kubernetes, CI/CD) alongside full-stack delivery (React.js, TypeScript, Java, Spring Boot). It features:

- **Interactive split-screen hero** with a cursor-reactive portrait that morphs between a Cloud Engineer persona and a Developer persona.
- **Smooth animations** powered by Framer Motion.
- **ATS-optimized, print-friendly resume page** at `/resume`.
- **Resume PDF preview modal** with accessible download tracking.
- **Dedicated contact section** with email, phone, GitHub, and LinkedIn.
- **Responsive design** for desktop, tablet, and mobile.
- **SEO-ready metadata** with Open Graph and Twitter card tags.

---

## Tech Stack

| Layer         | Technology                                                                  |
| ------------- | --------------------------------------------------------------------------- |
| Framework     | [TanStack Start](https://tanstack.com/start) (React 19 + full-stack SSR/SSG) |
| Build Tool    | Vite 7 with Nitro                                                           |
| Routing       | TanStack Router (file-based)                                                |
| Styling       | Tailwind CSS v4 with custom CSS theme variables                             |
| UI Components | shadcn/ui (Dialog, Button)                                                  |
| Icons         | Lucide React                                                                |
| Animation     | Framer Motion                                                               |
| Fonts         | Space Grotesk, Inter, JetBrains Mono (Google Fonts)                         |

---

## Project Structure

```text
├── public/
│   ├── resume/
│   │   └── kiran-atyam-resume.pdf    # Resume PDF (replace here to update site-wide)
│   └── favicon.ico
├── src/
│   ├── assets/                        # Generated portrait variants
│   │   ├── kiran-portrait.asset.json
│   │   ├── kiran-cloud.jpg
│   │   └── kiran-dev.jpg
│   ├── components/
│   │   └── ResumePreviewDialog.tsx    # PDF preview modal
│   ├── config/
│   │   ├── profile.ts                 # Contact, experience, skills, projects
│   │   └── resume.ts                  # Resume file path and metadata
│   ├── hooks/
│   │   └── use-mobile.tsx
│   ├── lib/
│   │   ├── resume-analytics.ts        # LocalStorage download tracking
│   │   └── utils.ts
│   ├── routes/
│   │   ├── __root.tsx                 # Root layout, fonts, SEO meta
│   │   ├── index.tsx                  # Landing page (split-screen hero)
│   │   └── resume.tsx                 # ATS/print-friendly resume page
│   ├── router.tsx
│   ├── server.ts
│   ├── start.ts
│   └── styles.css                     # Design tokens, custom utilities
├── vercel.json                        # Vercel deployment preset
├── DEPLOY.md                          # Deployment guide
└── README.md                          # This file
```

---

## Key Features

### 1. Interactive Hero

- Full-screen split-screen layout.
- Left side: **Cloud Engineer** persona with GCP, Terraform, Kubernetes, CI/CD themes.
- Right side: **Developer** persona with React.js, Java, Spring Boot themes.
- Center portrait dynamically morphs based on cursor position; a vertical divider follows the mouse smoothly.
- Built with Framer Motion springs for parallax and smooth transitions.

### 2. Resume System

- **Centralized resume config** in `src/config/resume.ts`.
- Replace `public/resume/kiran-atyam-resume.pdf` to update the resume everywhere.
- **Download tracking** via `localStorage` with live counter updates.
- **Accessible CTA buttons** with keyboard focus rings and ARIA labels.
- **PDF preview modal** opens without downloading.
- **Print-friendly `/resume` page** renders an ATS-optimized HTML version.

### 3. Contact Section

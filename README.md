<div align="center">

<img src="public/art/hero-character.png" alt="Shivam Jaiswal Sumi-e Portrait" width="210" />

# scroll · Shivam Jaiswal — Emakimono Portfolio

**An interactive Japanese handscroll (*Emakimono*) developer portfolio blending traditional *sumi-e* watercolor aesthetics with modern React, TypeScript, HTML5 Canvas, and CSS3 choreography.**

[![React](https://img.shields.io/badge/React-18.3.1-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#tech-stack)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](#tech-stack)
[![Vite](https://img.shields.io/badge/Vite-6.0.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#getting-started)
[![Zustand](https://img.shields.io/badge/Zustand-5.1.0-443E38?style=for-the-badge)](#tech-stack)
[![AWS Certified](https://img.shields.io/badge/AWS-CLF--C02-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)](#certifications--achievements)

[Features](#-key-interactive-features) · [Scroll Architecture](#-scroll-architecture) · [Projects & Certs](#-projects--work-showcase) · [Design System](#-design-tokens--typography) · [Getting Started](#-getting-started)

</div>

---

## ✨ Overview

Built as an interactive horizontal handscroll (*Emakimono*) framed by twin crimson lacquer scroll rods and golden silk brocade borders, this portfolio showcases **Shivam Jaiswal** (B.Tech CSE `'29` at KIET Group of Institutions, AWS Certified Cloud Practitioner, Infosys Springboard Java & Spring certified) through tactile brushwork, physics-eased motion, and zero-clutter navigation.

On viewports `< 1024px`, it automatically switches to a responsive vertical editorial layout ([`MobileEditorialView.tsx`](src/components/MobileEditorialView.tsx)) with full modal and project dossier parity.

---

## 🎨 Visual Highlights & Interactive Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🪶 Sumi-e Curtain &amp; Hero Stage</h3>
      <ul>
        <li><strong>Crimson Scroll Curtain Preloader:</strong> Twin lacquer rods hold the screen locked until loaded, then unroll outward on wheel/click with a <code>940ms</code> scroll-lock delay so the hero stays framed.</li>
        <li><strong>Transparent Watercolor Portrait:</strong> Hair curls and haori robes ripple with masked breeze animations while calibrated irises inside the glasses track the cursor and blink naturally.</li>
        <li><strong>Hover-Translated Japanese Tech Motto:</strong> Vertical <em>Noto Serif JP</em> calligraphy reveals English translations on hover or keyboard focus.</li>
        <li><strong>Multi-Bristle Ink Cursor Trail:</strong> Real-time 2D <code>&lt;canvas&gt;</code> calligraphy strokes fade organically behind pointer motion.</li>
      </ul>
    </td>
    <td width="50%" align="center" valign="middle">
      <img src="public/art/japanese-house-wash.png" alt="Traditional Japanese House Ink Wash" width="320" />
      <br />
      <sub>Blended ink-wash scenery integrated seamlessly into the rice-paper scroll.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="middle">
      <img src="public/art/geese-strip.jpg" alt="Flying Geese Sumi-e Artwork" width="220" />
      &nbsp;&nbsp;
      <img src="public/art/pandas-bamboo.jpg" alt="Pandas and Bamboo Ink Wash" width="170" />
      <br />
      <sub>Custom sumi-e illustrations paired with interactive sections.</sub>
    </td>
    <td width="50%" valign="top">
      <h3>🌀 Hover Fisheye &amp; Brush Canvas</h3>
      <ul>
        <li><strong>Hover Fisheye Skill Constellation:</strong> 14 technologies radiate over a soft Japanese pagoda ink wash; hovering or clicking smoothly magnifies the focused tile while parting neighbors radially.</li>
        <li><strong>Vertical-Dwell Showcase:</strong> Entering <code>Projects &amp; Work</code> locks horizontal scroll so vertical scrolling steps cleanly through all 14 items before resuming sideways toward <code>Side Projects</code>.</li>
        <li><strong>Animated Results Brush:</strong> Scroll-linked HTML5 Canvas paints a multi-strand calligraphy arc and splatter particles across 6 engineering milestones.</li>
        <li><strong>Ask AI Sages:</strong> Claude (terracotta 12-petal starburst) and ChatGPT (charcoal 6-loop knot) float over robed sages with prefilled evaluation prompts.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🧭 Scroll Architecture

Desktop (`>= 1024px`) maps vertical `window.scrollY` cleanly across horizontal handscroll sections with a pinned vertical dwell zone inside **Projects & Work**:

```mermaid
flowchart LR
  C["Crimson Scroll Cover<br/>(Locked until unroll)"] --> H["01. Hero<br/>Portrait · AI Quote · CTAs"]
  H --> TS["02. Tech Stack<br/>Hover Fisheye Constellation"]
  TS --> PW["03. Projects & Work<br/>(Horizontal Lock -> Vertical 01..14)"]
  PW --> SP["04. Side Projects<br/>4 Walnut Showcase Cards"]
  SP --> R["05. Results<br/>3640px Sumi Brush Canvas"]
  R --> AI["06. Ask AI<br/>Claude & ChatGPT Sages"]
  AI --> EX["07. Explore<br/>Interactive Enso Circle"]
  EX --> CM["08. Contact Me<br/>Email Copy + Brand Icon Dock"]
```

<details>
<summary><strong>Click to inspect interactive modals &amp; navigation controls</strong></summary>

- **Top Fixed Brush Bar:** `HOME` · `WORK` · `RESUME` · `KNOW ME` · `CONTACT`
- **Top-Right Progress Seal (`ScrollProgressRing`):** Circular SVG progress ring with continuous hover bridge drawer jumping smoothly to any section.
- **Scroll-Locked Overlays (`overscroll-behavior: contain`):**
  - `ResumeViewerModal`: Interactive PDF-style viewer with zoom (`75%–125%`), Fit Width/Page toggles, thumbnail rail, and print-ready `@media print` sheet.
  - `KnowMeView`: Full-screen tabbed timeline (`TIMELINE`, `CERTS & CLOUD`, `ACHIEVEMENTS`, `OPEN SOURCE`) with mountain ink backdrop.
  - `ProjectDossierModal` & `AllWorkModal`: Full case-study breakdown with screenshot galleries and live repository/demo links.

</details>

---

## 🗂️ Projects & Work Showcase

### Featured Builds & Internships

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="public/screenshots/trafficmind.png" alt="TrafficMind" width="100%" />
      <br />
      <strong>TrafficMind</strong>
      <br />
      <sub>Browser-native RL traffic signal sandbox executing pure Python (<code>policy.py</code>) via Pyodide WebAssembly &amp; live SVG + Chart.js telemetry.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="public/screenshots/ailrsa.png" alt="AILRSA Redesign" width="100%" />
      <br />
      <strong>AILRSA Website Redesign</strong>
      <br />
      <sub>Social internship modernization across 11+ responsive railway union pages with mobile navigation and zone-based filtering.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="public/screenshots/code-tantrum.png" alt="Code-Tantrum Blocker" width="100%" />
      <br />
      <strong>Code-Tantrum Blocker</strong>
      <br />
      <sub>Manifest V3 cross-browser extension blocking intrusive SensAI popups, idle nags, and chat drawers cleanly client-side.</sub>
    </td>
  </tr>
</table>

### Standalone Side Projects

<table>
  <tr>
    <td width="25%" align="center" valign="top">
      <img src="public/screenshots/rps-game.png" alt="Rock-Paper-Scissors" width="100%" />
      <br />
      <strong>Rock-Paper-Scissors</strong>
    </td>
    <td width="25%" align="center" valign="top">
      <img src="public/screenshots/currency-converter.png" alt="Currency Converter" width="100%" />
      <br />
      <strong>Currency Converter</strong>
    </td>
    <td width="25%" align="center" valign="top">
      <img src="public/screenshots/tic-tac-toe.png" alt="Tic-Tac-Toe" width="100%" />
      <br />
      <strong>Tic-Tac-Toe</strong>
    </td>
    <td width="25%" align="center" valign="top">
      <img src="public/screenshots/amazon-clone.png" alt="Amazon UI Clone" width="100%" />
      <br />
      <strong>Amazon UI Clone</strong>
    </td>
  </tr>
</table>

### Certifications & Achievements

<table>
  <tr>
    <td width="20%" align="center" valign="top">
      <img src="public/screenshots/aws-cert.png" alt="AWS CLF-C02" width="100%" />
      <br />
      <strong>AWS CLF-C02</strong>
    </td>
    <td width="20%" align="center" valign="top">
      <img src="public/screenshots/java-1-cert.png" alt="TechA Java Developer" width="100%" />
      <br />
      <strong>TechA Java Dev</strong>
    </td>
    <td width="20%" align="center" valign="top">
      <img src="public/screenshots/java-2-cert.png" alt="Java Spring Training" width="100%" />
      <br />
      <strong>Java Spring</strong>
    </td>
    <td width="20%" align="center" valign="top">
      <img src="public/screenshots/nosql-cert.png" alt="Intro to NoSQL Databases" width="100%" />
      <br />
      <strong>NoSQL Databases</strong>
    </td>
    <td width="20%" align="center" valign="top">
      <img src="public/screenshots/potm-cert.png" alt="Programmer of the Month" width="100%" />
      <br />
      <strong>1st Place POTM</strong>
    </td>
  </tr>
</table>

<details>
<summary><strong>Algorithms &amp; Open Source Milestones (593 Contribs · 851+ C++ DSA · 150+ LeetCode)</strong></summary>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="public/screenshots/leetcode-dsa.png" alt="LeetCode DSA Archive" width="100%" />
      <br />
      <strong>150+ LeetCode Questions &amp; Striver DSA Sheet</strong>
    </td>
    <td width="50%" align="center">
      <img src="public/screenshots/github-profile.png" alt="GitHub Profile" width="100%" />
      <br />
      <strong>593 GitHub Contributions &amp; Open Source Work</strong>
    </td>
  </tr>
</table>

</details>

---

## 🖌️ Design Tokens & Typography

| Role | Value / Family | Usage |
| :--- | :--- | :--- |
| **Rice Paper Canvas** | `#fcfbe3` | Primary handscroll & editorial surface |
| **Sumi Charcoal Ink** | `#3c3c35` | Headings, body ink, brush stroke lines |
| **Hanko Crimson** | `#822222` | Primary CTAs, lacquer scroll rods, active seals |
| **Cinnabar Accent** | `#8b2a22` | Eyebrows, links, vertical rule accents |
| **Brocade Silk Gold** | `#eedfb7` | Fixed top & bottom silk handscroll borders |
| **Display Brush Font** | `Shojumaru` | Hero title, nav items, section titles |
| **Body UI Font** | `Poppins` | Narratives, cards, Resume sheet, buttons |
| **Calligraphy Font** | `Noto Serif JP` | Vertical Japanese quote & sidebar rail |

---

## 🛠️ Tech Stack

- **Core:** React `18.3.1`, TypeScript `5.6.3`, Vite `6.0.3`
- **State:** Zustand `5.1.0` ([`usePortfolioStore.ts`](src/store/usePortfolioStore.ts))
- **Typography:** Self-hosted via `@fontsource/shojumaru`, `@fontsource/poppins`, `@fontsource/noto-serif-jp` ([`main.tsx`](src/main.tsx))
- **Canvas & Vector Motion:** HTML5 Canvas 2D (`InkCursorTrail`, `ResultsInkCanvas`), inline SVG `<feTurbulence>` brush filters, CSS `mix-blend-mode: multiply`, gradient `mask-image`, and `perspective()` 3D glass cards
- **Accessibility:** Keyboard focus navigation, `aria-live` readouts, `@media (prefers-reduced-motion: reduce)` fallbacks, and print stylesheet for Resume export

---

## 🚀 Getting Started

> **Important:** Because the project uses React TSX + Vite ES modules, opening `index.html` directly via `file://` will not run the app. Serve it with Vite instead.

### Prerequisites
- **Node.js** `18+` and **npm**

### Run Locally (VS Code or Terminal)

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start the Vite dev server (http://localhost:5173/)
npm run dev
```

### Other Commands ([`package.json`](package.json))

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts Vite development server with HMR on `http://localhost:5173/` |
| `npm run build` | Runs `tsc -b && vite build` and outputs production bundle to `dist/` |
| `npm run preview` | Serves the production `dist/` build locally on `http://localhost:4173/` |

---

## 📁 Project Structure

```text
shivamjaiswaldottech/
├── index.html                          # Document entry, metadata & inline SVG Hanko favicon
├── package.json                        # Scripts & dependencies
├── public/
│   ├── art/                            # Blended sumi-e illustrations & transparent cutouts
│   └── screenshots/                    # Verified project & certification captures
└── src/
    ├── main.tsx                        # Self-hosted font imports & React root mount
    ├── App.tsx                         # Horizontal/vertical scroll rig, header chrome & modal locks
    ├── data/portfolioData.ts           # Single source of truth for profile, projects & certs
    ├── store/usePortfolioStore.ts      # Zustand store for modals, scroll progress & filters
    ├── hooks/useReducedMotion.ts       # Reduced-motion accessibility hook
    ├── styles/index.css                # Complete Emakimono styling, masks & animations
    └── components/
        ├── ScrollCurtainReveal.tsx     # Twin crimson scroll cover preloader
        ├── InkCursorTrail.tsx          # Fading multi-bristle sumi ink pointer canvas
        ├── ScrollProgressRing.tsx      # Top-right progress seal + jump drawer
        ├── SumiArtwork.tsx             # Hero character rig, eye tracking, SVG filters & icons
        ├── TechStackSection.tsx        # Hover-responsive fisheye skill constellation
        ├── ProjectsAndWorkSection.tsx  # Full-page showcase with vertical dwell & scenic backdrops
        ├── WoodCardsSections.tsx       # 4-column walnut Side Projects showcase
        ├── ResultsInkCanvas.tsx        # 3640px animated calligraphy metrics canvas
        ├── AskAiSection.tsx            # Claude & ChatGPT evaluation sages
        ├── ExploreEnsoSection.tsx      # Interactive Enso circle explorer
        ├── FooterLetsTalk.tsx          # Contact Me email copy card & brand logo dock
        ├── ResumeViewerModal.tsx       # Print-ready PDF-style resume reader
        ├── KnowMeView.tsx              # Tabbed timeline, certs, achievements & OSS view
        ├── ProjectModals.tsx           # Project dossier dialog & full index grid
        └── MobileEditorialView.tsx     # Responsive <1024px vertical layout
```

---

## 📬 Connect with Shivam Jaiswal

[![Email](https://img.shields.io/badge/Email-shivamjaiswalvg2011%40gmail.com-822222?style=for-the-badge&logo=gmail&logoColor=white)](mailto:shivamjaiswalvg2011@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-ShivamJaiswal299-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ShivamJaiswal299)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Shivam%20Jaiswal-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shivam-jaiswal-5a6400381)
[![LeetCode](https://img.shields.io/badge/LeetCode-ShivamJaiswal299-FFA116?style=for-the-badge&logo=leetcode&logoColor=black)](https://leetcode.com/u/ShivamJaiswal299/)
[![Instagram](https://img.shields.io/badge/Instagram-%40shivamjaiswal__299-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/shivamjaiswal_299)

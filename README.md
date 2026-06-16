# 🌿 NayePankh Foundation — React App

A fully working React website built as an internship selection project for **NayePankh Foundation** — a UP Govt. registered, 80G & 12A certified NGO uplifting underprivileged communities across India.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm start
```
Opens at **http://localhost:3000**

### 3. Build for production
```bash
npm run build
```

---

## 🗂️ Project Structure

```
nayepankh/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── index.js                # React entry point
│   ├── index.css               # Global resets & keyframes
│   ├── App.jsx                 # Root component — wires everything
│   │
│   ├── data/
│   │   └── constants.js        # ALL static content (causes, nav, testimonials, etc.)
│   │
│   ├── hooks/
│   │   ├── useDarkMode.js      # Dark/light mode with localStorage persistence
│   │   ├── useToast.js         # Global toast notification system
│   │   ├── useScrollTop.js     # Scroll-to-top button visibility
│   │   ├── useIntersection.js  # IntersectionObserver for scroll animations
│   │   └── useActiveSection.js # Active nav link highlighting on scroll
│   │
│   └── components/
│       ├── Shared.jsx          # Reusable atoms: BtnPrimary, BtnOutline,
│       │                       #   SectionHeader, LiveBadge, Toast, ScrollTopButton
│       ├── Navbar.jsx          # Sticky nav, mobile drawer, dark toggle
│       ├── Hero.jsx            # Full-bleed hero with live initiatives card
│       ├── Causes.jsx          # 4 cause cards with scroll-triggered progress bars
│       ├── HowItWorks.jsx      # 4-step process section
│       ├── Impact.jsx          # Green stats grid
│       ├── Testimonials.jsx    # 3 testimonial cards
│       ├── DonateBanner.jsx    # Full-width CTA banner
│       ├── DonateModal.jsx     # Donation modal with preset + custom amounts
│       ├── VolunteerSection.jsx# Full form with validation + loading state
│       ├── AiChat.jsx          # Live Claude AI chatbot (Pankh AI)
│       └── Footer.jsx          # 4-col footer with social links
│
└── package.json
```

---

## ✅ Features

| Feature | Details |
|---|---|
| 🌙 Dark mode | Toggles instantly, persists via `localStorage` |
| 📱 Fully responsive | Mobile drawer nav, stacked grids on small screens |
| 📊 Animated progress bars | Scroll-triggered, smooth 1.2s animation |
| 🔢 Active nav highlight | IntersectionObserver tracks current section |
| 🤖 AI Chatbot (Pankh AI) | Powered by Claude API, maintains conversation history |
| 💬 Quick prompts | One-click questions in the chatbot |
| 💚 Donate modal | Preset amounts + custom input, Escape/outside-click to close |
| 📝 Volunteer form | Per-field validation, blur events, spinner, success state |
| 🔔 Toast notifications | Global auto-dismiss toast system |
| ⬆️ Scroll to top | Appears after 400px scroll, smooth scroll on click |
| 🔗 Real links | All social/contact links point to actual NayePankh accounts |

---

## 🤖 AI Chatbot Setup

The chatbot calls the **Anthropic Claude API** directly from the browser.

> When running via `npm start` with `react-scripts`, the API key is injected automatically by the Claude.ai artifact environment.  
> For a standalone deploy, add your key to a `.env` file:

```env
REACT_APP_ANTHROPIC_API_KEY=sk-ant-...
```

Then update `AiChat.jsx` line with the fetch call:
```js
headers: {
  'Content-Type': 'application/json',
  'x-api-key': process.env.REACT_APP_ANTHROPIC_API_KEY,
  'anthropic-version': '2023-06-01',
},
```

---

## 🌐 Deploy to GitHub Pages (free)

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://<your-username>.github.io/nayepankh",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

```bash
npm run deploy
```

---

## 📋 Internship Submission

This project was built for the **NayePankh Foundation internship selection task** and covers:
- ✅ AI Web Development
- ✅ Front End Development
- ✅ Full Stack Development
- ✅ Web Development
- ✅ Vibe Coder

**Submission checklist:**
- [ ] Push to GitHub
- [ ] Enable GitHub Pages
- [ ] Submit the live link

---

## 📞 NayePankh Foundation

- 🌐 [nayepankh.com](https://nayepankh.com)
- 📧 contact@nayepankh.com
- 📞 +91-8318500748
- 📷 [@nayepankhfoundation](https://instagram.com/nayepankhfoundation)

# Nirmal Ayurveda — Complete Website Code

Single-page premium Ayurvedic clinic site (React + Tailwind + framer-motion + lenis).
Intake form opens WhatsApp (wa.me/919422713587) with a pre-filled patient chart.

## Run locally

### 1. Frontend
    cd frontend
    yarn install
    # create frontend/.env with one line:
    # REACT_APP_BACKEND_URL=http://localhost:8001
    yarn start
    -> opens http://localhost:3000

### 2. Backend (optional — site is WhatsApp-only; backend only serves the health check)
    cd backend
    pip install -r requirements.txt
    uvicorn server:app --host 0.0.0.0 --port 8001

## Key files
- frontend/src/App.js — page assembly, lenis smooth-scroll init
- frontend/src/data/content.js — ALL bilingual (EN/Hindi) copy, contact numbers, image URLs
- frontend/src/context/LanguageContext.jsx — EN/हिंदी toggle state
- frontend/src/components/ — Navbar, Hero, Marquee, Comparison, Journey, DurationGuide,
  IntakeForm (WhatsApp hand-off), Testimonials, Faq, Footer, Logo, BotanicalDivider
- frontend/public/favicon.svg — original logo mark

## Edit your details
- WhatsApp number / phones: frontend/src/data/content.js (WHATSAPP_NUMBER, WHATSAPP_DISPLAY, PHONE_SECOND_*)
- All text (English & Hindi): frontend/src/data/content.js

## Not included
- frontend/node_modules (run yarn install)
- backend/.env (contains your MongoDB URI — create it yourself: MONGO_URL=..., DB_NAME=...)

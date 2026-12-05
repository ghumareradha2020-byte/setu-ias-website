# SETU IAS — MPSC & UPSC Preparation Web Application (Node.js + React)

A responsive, multilingual (Marathi, Hindi, English) web portal for **SETU IAS**, built with **React (Vite)** on the frontend and **Node.js (Express)** on the backend.

## Key Fixes & Features
- **Online Cloud-Hosted Images (Zero Local Storage Required):** Fixed all broken local image paths (`/images/hero.jpg`, `/images/img-*.jpg`, `/images/avatar*.svg`, `/images/banner-motivation.svg`) by replacing them with reliable HTTPS image URLs so every visual loads immediately without storing local image files.
- **Scroll-Linked Dynamic Background Transitions:** Smoothly crossfades and animates background imagery as the user scrolls down the page.
- **Direct WhatsApp Enquiry Integration:** Submitting or clicking the WhatsApp button in the enquiry form sends formatted student details straight to `+91 9699689749`.
- **Interactive MPSC Mock Test & Study Material Filter:** Built-in timed MCQ mock test with negative marking, score analytics, bookmarking, and language switcher (`मराठी`, `हिन्दी`, `English`).
- **Node.js Production Server:** Includes an Express server (`server/index.js`) ready to serve the compiled application on any local machine or cloud server (AWS EC2, Render, VPS).

---

## Prerequisites
Make sure **Node.js (v18 or higher)** and **npm** are installed on your system:
```bash
node -v
npm -v
```

---

## How to Run the Project

### Option 1: Run in Production Mode using Node.js (Recommended)
1. **Extract** the ZIP file and open a terminal/command prompt inside the `SETU-IAS-NodeJS-React` folder:
   ```bash
   cd SETU-IAS-NodeJS-React
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Build the React frontend:**
   ```bash
   npm run build
   ```
4. **Start the Node.js Express server:**
   ```bash
   npm start
   ```
5. Open your browser and visit:
   `http://localhost:3000`

---

### Option 2: Run in Development Mode (Vite Dev Server)
If you want live hot-reload while editing code:
```bash
cd SETU-IAS-NodeJS-React
npm install
npm run dev
```
Open the local URL shown in the terminal (usually `http://localhost:5173`).

---

## Hosting on AWS EC2 with PM2 (24/7 Live)
```bash
npm install -g pm2
npm install
npm run build
pm2 start server/index.js --name "setu-ias"
pm2 save
```

## Project Structure
```text
SETU-IAS-NodeJS-React/
├── index.html
├── package.json
├── vite.config.js
├── readme.md
├── server/
│   └── index.js              # Node.js Express production server
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       └── logo.svg
└── src/
    ├── main.jsx
    ├── App.jsx               # Main app with scroll-linked background transitions
    ├── index.css             # Responsive styling & smooth animations
    ├── context/
    │   └── LanguageContext.jsx
    ├── data/
    │   ├── data.js           # Exams, study materials, news, MCQs, testimonials
    │   └── translations.js   # Marathi, Hindi, and English translations
    ├── utils/
    │   └── storage.js
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── Stats.jsx
        ├── Exams.jsx
        ├── Features.jsx
        ├── Materials.jsx
        ├── MockTest.jsx
        ├── CurrentAffairs.jsx
        ├── Stories.jsx
        ├── EnquiryForm.jsx   # WhatsApp (+91 9699689749) & form validation
        ├── Contact.jsx
        ├── Footer.jsx
        └── Modal.jsx
```

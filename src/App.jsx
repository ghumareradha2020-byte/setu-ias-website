/* ===== SETU - Blog Sarkhi Animation ===== */

/* 1. Page load la halu-halu var yene */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 2. Saglya Section na animation */
.section {
  animation: fadeUp 0.8s ease both;
}

/* 3. Saglya Card na - Lecture, Story, Course Card */
.lec-card, .story, .aspirant-card, .card {
  transition: transform 0.35s ease, box-shadow 0.35s ease;
  animation: fadeUp 0.7s ease both;
}

/* 4. Mouse nela ki card var uchalel - Blog sarkha */
.lec-card:hover, .story:hover, .aspirant-card:hover, .card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 18px 35px rgba(0,0,0,0.15);
}

/* 5. Button var animation */
button, .lec-tab, .lec-play {
  transition: transform 0.25s ease, background 0.25s ease;
}
button:hover {
  transform: scale(1.05);
}
button:active {
  transform: scale(0.97);
}

/* 6. Photo var halki zoom */
.lec-poster img, .aspirant-img-wrap img {
  transition: transform 0.5s ease;
}
.lec-card:hover .lec-poster img,
.aspirant-card:hover .aspirant-img-wrap img {
  transform: scale(1.08);
}

/* 7. Mobile var animation band - jenekarun site slow honar nahi */
@media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
}

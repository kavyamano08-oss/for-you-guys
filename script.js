// ── FRIEND DATA ──
const friends = {
  mukesh: {
    name: "Mukesh 🌟",
    img: "image/imagesmukesh.jpg.jpeg",
    song: "songs/mukesh.mp3.mp3",
    desc: `Dear Mukesh..❤️
I still don't know how you became such an important part of my life so easily. From random talks to deep conversations, you've been there through everything. You understand me even when I don't say anything. Life feels lighter with you in it. I may not say it often, but I'm really grateful to have you always by my side. ❤️`
  },
  anish: {
    name: "Anish 😄",
    img: "image/imagesanish.jpg.jpeg",
    song: "songs/anish.mp3.mp3",
    desc: `Dear Anish..❤️
You came into my life like a simple person, but now you mean so much more than I ever expected. Every laugh, every memory with you is something I truly cherish. Even on my worst days, you somehow make things better. I don't need many people… having you is more than enough for me. ❤️`
  },
  kalai: {
    name: "Kalai 💜",
    img: "image/imageskalai.jpg.jpeg",
    song: "songs/kalai.mp3.mp3",
    desc: `Dear Kalai..❤️
I don't know what I did to deserve a friend like you. You've seen me at my best and my worst, yet you never left. That means everything to me. With you, I can be completely myself without any fear. You're not just my friend… you're my comfort place. ❤️`
  },
  poorani: {
    name: "Poorani 🌸",
    img: "image/imagespoorani.jpg.jpeg",
    song: "songs/poorani.mp3.mp3",
    desc: `Dear Poorani..❤️
From being a college mate to becoming someone I'm comfortable with, our bond grew naturally. You may seem quiet at first, but there's so much more to you. I really enjoy the conversations and time we share. You're a genuine person, and I'm happy to have you in my life. ❤️`
  },
  tejo: {
    name: "Tejo ✨",
    img: "image/imagestejo.jpg.jpeg",
    song: "songs/tejo.mp3.mp3",
    desc: `Dear Tejo..❤️
You were the first person I noticed in the office, and over time, we became good friends. We may tease and joke around a lot, but it's always fun being around you. You're someone I can rely on, and I truly value our friendship. ❤️`
  },
  varshini: {
    name: "Varshini 🎉",
    img: "image/imagesvarshini.jpg.jpeg",
    song: "songs/varshini.mp3.mp3",
    desc: `Dear Varshini..❤️
From the beginning, I saw you as someone fun and different. Even in simple moments, you bring a lot of energy and laughter. Spending time with you is always easy and enjoyable. I'm really glad to have you as a friend. ❤️`
  }
};

// ── FLOATING HEARTS ──
const heartsBg = document.getElementById('heartsBg');
const heartChars = ['🤍'];

function spawnHeart() {
  const el = document.createElement('span');
  el.classList.add('heart');
  el.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (0.7 + Math.random() * 0.8) + 'rem';
  const dur = 12 + Math.random() * 10;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay = (Math.random() * 3) + 's';
  heartsBg.appendChild(el);
  setTimeout(() => el.remove(), (dur + 4) * 1000);
}

// Spawn hearts continuously
setInterval(spawnHeart, 2000);
for (let i = 0; i < 5; i++) spawnHeart();

// ── SLIDESHOW ──
const slides = document.querySelectorAll('.slideshow .slide');
const dotsWrap = document.getElementById('slideDots');
const counter = document.getElementById('slideCounter');
let current = 0;

// Build dots
slides.forEach((_, i) => {
  const d = document.createElement('span');
  d.classList.add('dot');
  if (i === 0) d.classList.add('active');
  d.onclick = () => goToSlide(i);
  dotsWrap.appendChild(d);
});

function goToSlide(n) {
  slides[current].classList.remove('active');
  document.querySelectorAll('.dot')[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  document.querySelectorAll('.dot')[current].classList.add('active');
  counter.textContent = (current + 1) + ' / ' + slides.length;
}

function changeSlide(dir) { goToSlide(current + dir); }

// ── SCROLL FADE-IN ──
const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ── MODAL ──
const overlay  = document.getElementById('modalOverlay');
const modalImg  = document.getElementById('modalImg');
const modalName = document.getElementById('modalName');
const modalDesc = document.getElementById('modalDesc');
const modalAudio = document.getElementById('modalAudio');

function openModal(key) {
  const card = event.currentTarget;
  card.classList.add('swing-anim');
  setTimeout(() => card.classList.remove('swing-anim'), 700);
  const f = friends[key];
  modalImg.src   = f.img;
  modalImg.alt   = f.name;
  modalName.textContent = f.name;
  modalDesc.textContent = f.desc;
  modalAudio.src = f.song;
  modalAudio.load();
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  modalAudio.play().catch(() => {});
}

function closeModal(e) {
  if (e && e.target !== overlay && !e.target.classList.contains('modal-close')) return;
  overlay.classList.remove('active');
  modalAudio.pause();
  modalAudio.currentTime = 0;
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal({ target: overlay });
});

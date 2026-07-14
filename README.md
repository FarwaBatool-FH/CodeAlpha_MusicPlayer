# 🎵 Melo — Premium Music Player

A fully custom, feature-rich music player built with **HTML, CSS, and Vanilla JavaScript**. No frameworks, no libraries for logic — just clean, hand-crafted code with a premium streaming-app feel.

![Melo Interface Preview](assets/image/preview.png)

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Preview-brightgreen?style=for-the-badge&logo=netlify)](https://codealpha-music-playe.netlify.app)
[![Status](https://img.shields.io/badge/Status-Complete-brightgreen?style=for-the-badge)](https://github.com/FarwaBatool-FH/CodeAlpha_MusicPlayer)

---

## 🔗 Quick Links

- 🚀 **[Live Demo URL](https://codealpha-music-playe.netlify.app)**
- 📂 **[GitHub Repository](https://github.com/FarwaBatool-FH/CodeAlpha_MusicPlayer)**

---

## ✨ Features

- 🎚️ **Custom Audio Engine** — Fully custom Play, Pause, Next, Previous controls (browser's default audio bar is hidden)
- 📊 **Draggable Progress Bar** — Click or drag to seek anywhere in the song
- 📃 **Interactive Playlist** — Click any song to play instantly, with live search/filter and active-song highlighting
- 🌊 **Equalizer Waveform Animation** — CSS-animated bars that pulse while a song plays, mimicking real streaming apps
- 💿 **Vinyl Rotation Animation** — Album art spins like a real vinyl record while playing
- 🔊 **Volume Control** — Smooth slider with dynamic volume icon (mute/low/full)
- 🔁 **Loop & 🔀 Shuffle Modes** — Toggle repeat or shuffle playback
- ⏭️ **Autoplay** — Automatically plays the next song when one ends
- 🔔 **Toast Notifications** — "Now Playing" popup on every song change
- 💾 **Persisted State (localStorage)** — Volume, loop mode, shuffle mode, last played song, and theme are all remembered across page reloads
- ⌨️ **Keyboard Shortcuts** — `Space` (Play/Pause), `← →` (Seek 5s), `↑ ↓` (Volume)
- 🎧 **Media Session API** — Control playback from keyboard media keys or mobile lock screen
- 🌗 **Dark / Light Theme Toggle** — Custom pink-sunset light theme + deep blue-black dark theme, saved across sessions

---

## 📁 Folder Structure

```text
CodeAlpha_MusicPlayer/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js          → App initialization & theme toggle
│   ├── player.js        → Audio control logic (play/pause/next/prev/seek)
│   ├── playlist.js       → Playlist rendering & search
│   └── storage.js        → localStorage handling
│
├── assets/
│   ├── songs/            → Local MP3 files
│   └── images/            → Favicon & other images
│
└── data/
    └── songs.js           → Playlist data (title, artist, src, cover)
```

---

## 🛠️ Built With

- **HTML5** — Semantic structure & `<audio>` element
- **CSS3** — Custom properties (variables), Glassmorphism, Keyframe animations
- **Vanilla JavaScript (ES6)** — DOM manipulation, Web Audio control, Media Session API, LocalStorage API
- **[Boxicons](https://boxicons.com/)** — Free icon library (CDN)
- **[Google Fonts](https://fonts.google.com/)** — Poppins typeface

---

## 🚀 How to Run Locally

1. Clone or download this repository

git clone https://github.com/FarwaBatool-FH/CodeAlpha_MusicPlayer

2. Open the folder in **VS Code**
3. Install the **Live Server** extension (if not already installed)
4. Right-click `index.html` → **"Open with Live Server"**
5. Enjoy the music! 🎶

> ⚠️ **Note:** Opening `index.html` directly (double-click) may cause audio loading issues in some browsers. Always use Live Server or a local development server.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play / Pause |
| `←` | Seek backward 5s |
| `→` | Seek forward 5s |
| `↑` | Increase volume |
| `↓` | Decrease volume |

---

## 🎨 Design Highlights

- **Glassmorphism UI** with backdrop blur for a modern, premium look
- **CSS Variables** power instant theme switching without duplicating styles
- **Responsive Layout** — adapts gracefully from desktop to mobile

---

## 👤 Author

**Farwa Batool**

- GitHub: [@FarwaBatool-FH](https://github.com/FarwaBatool-FH )
- LinkedIn: [Farwa Batool](https://www.linkedin.com/in/farwa-batool-00a600417/)

---

## 📄 License

This project is open for educational use. Free demo audio courtesy of [SoundHelix](https://www.soundhelix.com/).
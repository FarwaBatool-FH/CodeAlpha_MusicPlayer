// ===== App Initialization Module =====
// Sab files ko connect karta hai, saved state load karta hai,
// aur app ko start karta hai

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

// ===== Theme Toggle =====
function initTheme() {
  const savedTheme = localStorage.getItem("musicPlayerTheme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.classList.replace("bx-moon", "bx-sun");
  }
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");

  themeIcon.classList.toggle("bx-moon", !isLight);
  themeIcon.classList.toggle("bx-sun", isLight);

  localStorage.setItem("musicPlayerTheme", isLight ? "light" : "dark");
});

// ===== Initialize App =====
function initApp() {
  // 1. Saved state load karo (volume, loop, shuffle, last song)
  const state = getState();

  // 2. Volume set karo
  audio.volume = state.volume;
  volumeSlider.value = state.volume;
  updateVolumeIcon(state.volume);

  // 3. Loop aur Shuffle ki saved state restore karo
  isLooping = state.isLooping;
  isShuffling = state.isShuffling;
  loopBtn.classList.toggle("active-toggle", isLooping);
  shuffleBtn.classList.toggle("active-toggle", isShuffling);

  // 4. Last played song load karo (ya pehla gaana agar first time hai)
  const lastSongIndex = songs.findIndex((s) => s.id === state.lastSongId);
  currentSongIndex = lastSongIndex !== -1 ? lastSongIndex : 0;
  loadSong(currentSongIndex);

  // 5. Playlist render karo
  renderPlaylist(songs);

  // 6. Theme apply karo
  initTheme();

  console.log("🎵 Melo Music Player - Ready!");
}

// ===== Start App jab DOM fully load ho jaye =====
document.addEventListener("DOMContentLoaded", initApp);
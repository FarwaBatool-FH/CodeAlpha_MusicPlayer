// ===== Player Module =====
// Audio control ka poora logic yahan hai

// DOM Elements
const audio = document.getElementById("audioElement");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const loopBtn = document.getElementById("loopBtn");

const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const coverArt = document.getElementById("coverArt");
const vinylDisc = document.getElementById("vinylDisc");
const equalizer = document.getElementById("equalizer");

const progressBar = document.getElementById("progressBar");
const progressFilled = document.getElementById("progressFilled");
const progressThumb = document.getElementById("progressThumb");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const volumeSlider = document.getElementById("volumeSlider");
const volumeIcon = document.getElementById("volumeIcon");

const toast = document.getElementById("toast");

// State
let isPlaying = false;
let isLooping = false;
let isShuffling = false;
let isSeeking = false; // user progress bar drag kar raha hai ya nahi

// ===== Load Song =====
function loadSong(index) {
  const song = songs[index];
  currentSongIndex = index;

  audio.src = song.src;
  songTitle.textContent = song.title;
  songArtist.textContent = song.artist;
  coverArt.src = song.cover;

  updateActiveHighlight();
  saveLastSong(song.id);
  updateMediaSession(song);
}

// ===== Play Song =====
function playSong() {
  const playPromise = audio.play();

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        isPlaying = true;
        playIcon.classList.remove("bx-play");
        playIcon.classList.add("bx-pause");
        vinylDisc.classList.add("playing");
        equalizer.classList.add("active");
      })
      .catch((error) => {
        // AbortError tab aata hai jab play() request cancel ho jaye
        // (jaise naya song turant load ho jaye) - ye safe hai, ignore kar sakte hain
        if (error.name !== "AbortError") {
          console.warn("Playback error:", error);
        }
      });
  }
}

// ===== Pause Song =====
function pauseSong() {
  audio.pause();
  isPlaying = false;
  playIcon.classList.remove("bx-pause");
  playIcon.classList.add("bx-play");
  vinylDisc.classList.remove("playing");
  equalizer.classList.remove("active");
}

// ===== Toggle Play/Pause =====
function togglePlay() {
  isPlaying ? pauseSong() : playSong();
}

// ===== Next Song =====
function nextSong() {
  let nextIndex;
  if (isShuffling) {
    nextIndex = getRandomIndex();
  } else {
    nextIndex = (currentSongIndex + 1) % songs.length;
  }
  loadSong(nextIndex);
  playSong();
  showToast(`Now Playing: ${songs[nextIndex].title}`);
}

// ===== Previous Song =====
function prevSong() {
  // Agar gaana 3 second se zyada chal chuka hai, to prev = restart current song
  // (Spotify jaisa behavior)
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }

  let prevIndex;
  if (isShuffling) {
    prevIndex = getRandomIndex();
  } else {
    prevIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  }
  loadSong(prevIndex);
  playSong();
  showToast(`Now Playing: ${songs[prevIndex].title}`);
}

// ===== Random Index (Shuffle ke liye) =====
function getRandomIndex() {
  if (songs.length === 1) return 0;
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * songs.length);
  } while (randomIndex === currentSongIndex);
  return randomIndex;
}

// ===== Format Time (seconds -> mm:ss) =====
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// ===== Update Progress Bar =====
audio.addEventListener("timeupdate", () => {
  if (isSeeking) return; // agar user drag kar raha hai to auto-update skip karo

  const progressPercent = (audio.currentTime / audio.duration) * 100 || 0;
  progressFilled.style.width = `${progressPercent}%`;
  progressThumb.style.left = `${progressPercent}%`;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

// ===== Load Metadata (duration set hone ke baad) =====
audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

// ===== Seek: Click on Progress Bar =====
progressBar.addEventListener("click", (e) => {
  if (!isFinite(audio.duration)) return; // duration abhi load nahi hua
  const rect = progressBar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const percent = clickX / rect.width;
  audio.currentTime = percent * audio.duration;
});

// ===== Seek: Drag Thumb =====
progressThumb.addEventListener("mousedown", () => {
  isSeeking = true;
});

document.addEventListener("mousemove", (e) => {
  if (!isSeeking || !isFinite(audio.duration)) return;
  const rect = progressBar.getBoundingClientRect();
  let percent = (e.clientX - rect.left) / rect.width;
  percent = Math.min(Math.max(percent, 0), 1);

  progressFilled.style.width = `${percent * 100}%`;
  progressThumb.style.left = `${percent * 100}%`;
  currentTimeEl.textContent = formatTime(percent * audio.duration);
});

document.addEventListener("mouseup", (e) => {
  if (!isSeeking) return;
  isSeeking = false;

  if (!isFinite(audio.duration)) return;
  const rect = progressBar.getBoundingClientRect();
  let percent = (e.clientX - rect.left) / rect.width;
  percent = Math.min(Math.max(percent, 0), 1);
  audio.currentTime = percent * audio.duration;
});
// ===== Song Ends: Autoplay Next =====
audio.addEventListener("ended", () => {
  if (isLooping) {
    audio.currentTime = 0;
    playSong();
  } else {
    nextSong(); // Bonus feature: Autoplay
  }
});

// ===== Volume Control =====
volumeSlider.addEventListener("input", () => {
  const vol = volumeSlider.value;
  audio.volume = vol;
  saveVolume(vol);
  updateVolumeIcon(vol);
});

function updateVolumeIcon(vol) {
  volumeIcon.className = ""; // reset classes
  if (vol == 0) {
    volumeIcon.classList.add("bx", "bx-volume-mute");
  } else if (vol < 0.5) {
    volumeIcon.classList.add("bx", "bx-volume-low");
  } else {
    volumeIcon.classList.add("bx", "bx-volume-full");
  }
}

// ===== Loop Toggle =====
loopBtn.addEventListener("click", () => {
  isLooping = !isLooping;
  loopBtn.classList.toggle("active-toggle", isLooping);
  saveLoopState(isLooping);
  showToast(isLooping ? "Loop Enabled 🔁" : "Loop Disabled");
});

// ===== Shuffle Toggle =====
shuffleBtn.addEventListener("click", () => {
  isShuffling = !isShuffling;
  shuffleBtn.classList.toggle("active-toggle", isShuffling);
  saveShuffleState(isShuffling);
  showToast(isShuffling ? "Shuffle Enabled 🔀" : "Shuffle Disabled");
});

// ===== Button Events =====
playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// ===== Toast Notification =====
let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ===== Keyboard Shortcuts =====
document.addEventListener("keydown", (e) => {
  // Agar user search box mein type kar raha hai to shortcuts disable karo
  if (document.activeElement.tagName === "INPUT") return;

  switch (e.code) {
    case "Space":
      e.preventDefault();
      togglePlay();
      break;
    case "ArrowRight":
      audio.currentTime = Math.min(audio.currentTime + 5, audio.duration);
      break;
    case "ArrowLeft":
      audio.currentTime = Math.max(audio.currentTime - 5, 0);
      break;
    case "ArrowUp":
      e.preventDefault();
      volumeSlider.value = Math.min(parseFloat(volumeSlider.value) + 0.1, 1);
      volumeSlider.dispatchEvent(new Event("input"));
      break;
    case "ArrowDown":
      e.preventDefault();
      volumeSlider.value = Math.max(parseFloat(volumeSlider.value) - 0.1, 0);
      volumeSlider.dispatchEvent(new Event("input"));
      break;
  }
});

// ===== Media Session API (Lock screen / Keyboard media keys) =====
function updateMediaSession(song) {
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.artist,
      album: "Melo Music Player",
      artwork: [{ src: song.cover, sizes: "300x300", type: "image/jpeg" }]
    });

    navigator.mediaSession.setActionHandler("play", playSong);
    navigator.mediaSession.setActionHandler("pause", pauseSong);
    navigator.mediaSession.setActionHandler("previoustrack", prevSong);
    navigator.mediaSession.setActionHandler("nexttrack", nextSong);
  }
}
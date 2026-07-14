// ===== Storage Module =====
// localStorage mein player ki state save aur retrieve karta hai
// Taake user jab dobara page open kare, uski settings yaad rahein

const STORAGE_KEY = "musicPlayerState";

// Default state - agar pehli baar app open ho rahi hai
const defaultState = {
  volume: 1,
  isLooping: false,
  isShuffling: false,
  lastSongId: 1
};

// ===== Save state to localStorage =====
function saveState(newData) {
  try {
    const currentState = getState();
    const updatedState = { ...currentState, ...newData };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedState));
  } catch (error) {
    console.warn("localStorage save failed:", error);
  }
}

// ===== Get state from localStorage =====
function getState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...defaultState, ...JSON.parse(saved) };
    }
    return { ...defaultState };
  } catch (error) {
    console.warn("localStorage read failed:", error);
    return { ...defaultState };
  }
}

// ===== Individual helper functions (readability ke liye) =====
function saveVolume(volume) {
  saveState({ volume });
}

function saveLoopState(isLooping) {
  saveState({ isLooping });
}

function saveShuffleState(isShuffling) {
  saveState({ isShuffling });
}

function saveLastSong(songId) {
  saveState({ lastSongId: songId });
}
// ===== Playlist Module =====
// Sidebar mein playlist render karta hai, search/filter aur
// song selection ka logic handle karta hai

const playlistList = document.getElementById("playlistList");
const searchInput = document.getElementById("searchInput");

let currentSongIndex = 0; // Kaunsa gaana abhi active hai (songs array ka index)

// ===== Render Playlist =====
// filteredSongs: agar search active hai to sirf matching songs render honge
function renderPlaylist(filteredSongs = songs) {
  playlistList.innerHTML = "";

  if (filteredSongs.length === 0) {
    playlistList.innerHTML = `<p style="text-align:center; color:var(--text-secondary); font-size:13px; margin-top:20px;">Koi gaana nahi mila 🔍</p>`;
    return;
  }

  filteredSongs.forEach((song) => {
    const li = document.createElement("li");
    li.classList.add("playlist-item");

    // Original songs array mein is song ka actual index nikalna
    // (kyunki search ke time filteredSongs ka order/length alag ho sakta hai)
    const originalIndex = songs.findIndex((s) => s.id === song.id);

    if (originalIndex === currentSongIndex) {
      li.classList.add("active");
    }

    li.innerHTML = `
      <img src="${song.cover}" alt="${song.title}">
      <div class="pl-info">
        <p class="pl-title">${song.title}</p>
        <p class="pl-artist">${song.artist}</p>
      </div>
      <span class="pl-duration"><i class='bx bx-play-circle'></i></span>
    `;

    // Click karne pe wo gaana load + play ho
    li.addEventListener("click", () => {
      loadSong(originalIndex);
      playSong();
    });

    playlistList.appendChild(li);
  });
}

// ===== Update Active Highlight =====
// Jab song change ho (next/prev/click se), sirf highlight update karna hai
// Poori list dobara render karne ki zaroorat nahi (performance ke liye better)
function updateActiveHighlight() {
  const items = playlistList.querySelectorAll(".playlist-item");
  items.forEach((item, i) => {
    // Filtered view mein index match nahi karega, isliye simple tareeqa:
    // Poori playlist re-render kar dete hain agar search box khali hai
    item.classList.remove("active");
  });

  // Agar search active nahi hai, direct index se highlight kar sakte hain
  if (searchInput.value.trim() === "") {
    const items = playlistList.querySelectorAll(".playlist-item");
    if (items[currentSongIndex]) {
      items[currentSongIndex].classList.add("active");
    }
  } else {
    // Search active hai to dobara render taake sahi song highlight ho
    renderPlaylist(filterSongs(searchInput.value));
  }
}

// ===== Filter Songs (Search) =====
function filterSongs(query) {
  const lowerQuery = query.toLowerCase().trim();
  return songs.filter(
    (song) =>
      song.title.toLowerCase().includes(lowerQuery) ||
      song.artist.toLowerCase().includes(lowerQuery)
  );
}

// ===== Search Input Listener =====
searchInput.addEventListener("input", (e) => {
  const filtered = filterSongs(e.target.value);
  renderPlaylist(filtered);
});
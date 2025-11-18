// Load Playlist from LocalStorage
let playlist = JSON.parse(localStorage.getItem("playlist")) || [];

function savePlaylist() {
    localStorage.setItem("playlist", JSON.stringify(playlist));
    showPlaylist();
}

// Search Music from iTunes API
async function searchMusic() {
    let query = document.getElementById("searchInput").value;
    if (!query) return;

    let url = `https://itunes.apple.com/search?term=${query}&limit=10`;

    let response = await fetch(url);
    let data = await response.json();

    displayResults(data.results);
}

// Display Results
function displayResults(songs) {
    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    songs.forEach((song) => {
        let card = `
          <div class="song-card">
            <img src="${song.artworkUrl100}" />
            <div class="song-info">
              <h3>${song.trackName}</h3>
              <p>${song.artistName}</p>
              <audio controls src="${song.previewUrl}"></audio>
            </div>
            <button onclick='addToPlaylist(${JSON.stringify(song)})'>Add</button>
          </div>
        `;
        resultsDiv.innerHTML += card;
    });
}

// Add to Playlist
function addToPlaylist(song) {
    playlist.push(song);
    savePlaylist();
}

// Display Playlist
function showPlaylist() {
    let playlistDiv = document.getElementById("playlist");
    playlistDiv.innerHTML = "";

    playlist.forEach((song, index) => {
        let card = `
          <div class="song-card">
            <img src="${song.artworkUrl100}" />
            <div class="song-info">
              <h3>${song.trackName}</h3>
              <p>${song.artistName}</p>
              <audio controls src="${song.previewUrl}"></audio>
            </div>
            <button onclick='deleteSong(${index})'>Delete</button>
          </div>
        `;
        playlistDiv.innerHTML += card;
    });
}

// Delete Song
function deleteSong(i) {
    playlist.splice(i, 1);
    savePlaylist();
}

showPlaylist();
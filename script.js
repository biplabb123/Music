const songs = [
  {
    title: "SoundHelix Song 1",
    artist: "Artist One",
    cover: "https://picsum.photos/300?random=1",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "SoundHelix Song 2",
    artist: "Artist Two",
    cover: "https://picsum.photos/300?random=2",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "SoundHelix Song 3",
    artist: "Artist Three",
    cover: "https://picsum.photos/300?random=3",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

let currentIndex = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playPauseBtn = document.getElementById("playPauseBtn");
const progress = document.getElementById("progress");
const progressContainer = document.querySelector(".progress-container");

function loadSong(index) {
  const song = songs[index];
  title.innerText = song.title;
  artist.innerText = song.artist;
  cover.src = song.cover;
  audio.src = song.url;
  audio.play();
  playPauseBtn.innerText = "⏸️";
}

function togglePlayPause() {
  if (audio.paused) {
    audio.play();
    playPauseBtn.innerText = "⏸️";
  } else {
    audio.pause();
    playPauseBtn.innerText = "▶️";
  }
}

function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
}

audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", nextSong);

function updateProgress() {
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.style.width = `${percent}%`;
}

function setProgress(e) {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / width) * audio.duration;
}

loadSong(currentIndex);

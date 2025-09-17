const video = document.querySelector(".player__video");
const toggle = document.querySelector(".toggle");
const volumeSlider = document.getElementById("volume");
const speedSlider = document.getElementById("playbackSpeed");
const skipButtons = document.querySelectorAll("[data-skip]");
const progress = document.querySelector(".progress");
const progressBar = document.querySelector(".progress__filled");

function togglePlay() {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

function updateButton() {
  const icon = video.paused ? "►" : "❚ ❚";
  toggle.textContent = icon;
}

function skip() {
  video.currentTime += parseFloat(this.dataset.skip);
}

function handleVolume() {
  video.volume = this.value;
}

function handleSpeed() {
  video.playbackRate = this.value;
}

function handleProgress() {
  const percent = (video.currentTime / video.duration) * 100;
  progressBar.style.width = ${percent}%;
}

function scrub(e) {
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

toggle.addEventListener("click", togglePlay);
video.addEventListener("click", togglePlay);
video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);
video.addEventListener("timeupdate", handleProgress);

skipButtons.forEach(button => button.addEventListener("click", skip));
volumeSlider.addEventListener("input", handleVolume);
speedSlider.addEventListener("input", handleSpeed);

progress.addEventListener("click", scrub);
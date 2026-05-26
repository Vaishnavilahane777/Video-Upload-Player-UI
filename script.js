const uploadForm = document.getElementById('uploadForm');
const videoFileInput = document.getElementById('videoFile');
const videoTitleInput = document.getElementById('videoTitle');
const videoDescriptionInput = document.getElementById('videoDescription');
const previewVideo = document.getElementById('previewVideo');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.getElementById('progressBar');
const currentTimeLabel = document.getElementById('currentTime');
const durationTimeLabel = document.getElementById('durationTime');
const muteBtn = document.getElementById('muteBtn');
const volumeSlider = document.getElementById('volumeSlider');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const videoMeta = document.getElementById('videoMeta');
const statusBadge = document.getElementById('statusBadge');
const videoOverlay = document.getElementById('videoOverlay');

let isUserSeeking = false;
let currentFileUrl = null;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function setPlayerEnabled(enabled) {
  [playPauseBtn, progressBar, muteBtn, volumeSlider, fullscreenBtn].forEach((control) => {
    control.disabled = !enabled;
  });
}

function updateMeta(title, description, fileName) {
  videoMeta.textContent = `${title} · ${fileName}`;
  statusBadge.textContent = 'Preview ready';
}

function showOverlay(show) {
  videoOverlay.style.display = show ? 'grid' : 'none';
}

uploadForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const file = videoFileInput.files?.[0];
  const title = videoTitleInput.value.trim();
  const description = videoDescriptionInput.value.trim();

  if (!file) {
    alert('Please select a video file to upload.');
    return;
  }

  if (currentFileUrl) {
    URL.revokeObjectURL(currentFileUrl);
  }

  currentFileUrl = URL.createObjectURL(file);
  previewVideo.src = currentFileUrl;
  previewVideo.load();
  previewVideo.play().catch(() => {
    playPauseBtn.textContent = 'Play';
  });

  updateMeta(title || 'Untitled Video', description, file.name);
  setPlayerEnabled(true);
  videoTitleInput.blur();
  videoDescriptionInput.blur();
  showOverlay(false);
});

previewVideo.addEventListener('loadedmetadata', () => {
  progressBar.max = previewVideo.duration;
  durationTimeLabel.textContent = formatTime(previewVideo.duration);
  currentTimeLabel.textContent = formatTime(0);
});

previewVideo.addEventListener('timeupdate', () => {
  if (!isUserSeeking) {
    progressBar.value = previewVideo.currentTime;
    currentTimeLabel.textContent = formatTime(previewVideo.currentTime);
  }
});

playPauseBtn.addEventListener('click', () => {
  if (previewVideo.paused) {
    previewVideo.play();
    playPauseBtn.textContent = 'Pause';
  } else {
    previewVideo.pause();
    playPauseBtn.textContent = 'Play';
  }
});

previewVideo.addEventListener('play', () => {
  playPauseBtn.textContent = 'Pause';
});

previewVideo.addEventListener('pause', () => {
  playPauseBtn.textContent = 'Play';
});

progressBar.addEventListener('input', () => {
  isUserSeeking = true;
  currentTimeLabel.textContent = formatTime(progressBar.value);
});

progressBar.addEventListener('change', () => {
  previewVideo.currentTime = progressBar.value;
  isUserSeeking = false;
});

muteBtn.addEventListener('click', () => {
  previewVideo.muted = !previewVideo.muted;
  muteBtn.textContent = previewVideo.muted ? '🔇' : '🔊';
});

volumeSlider.addEventListener('input', () => {
  previewVideo.volume = volumeSlider.value;
  previewVideo.muted = volumeSlider.value === '0';
  muteBtn.textContent = previewVideo.muted ? '🔇' : '🔊';
});

fullscreenBtn.addEventListener('click', () => {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    previewVideo.requestFullscreen().catch(() => {
      console.warn('Fullscreen request failed.');
    });
  }
});

window.addEventListener('beforeunload', () => {
  if (currentFileUrl) {
    URL.revokeObjectURL(currentFileUrl);
  }
});

setPlayerEnabled(false);
showOverlay(true);

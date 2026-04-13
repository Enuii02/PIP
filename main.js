if ("documentPictureInPicture" in window) {
  document.querySelector(".no-picture-in-picture").remove();
  document.querySelector("#pipButton").style.display = "block";
}

pipButton.addEventListener('click', async () => {
  const player = document.querySelector("#player");

  // Open a Picture-in-Picture window.
  const pipWindow = await documentPictureInPicture.requestWindow({
    // Set the size of the Picture-in-Picture window to match the player size.
    width: 350,
    height: 340,
    disallowReturnToOpener: false,
    preferInitialWindowPlacement: true,
  }
  );

  // Move the player to the Picture-in-Picture window.
  pipWindow.document.body.append(player);

  // Create the top bar for the Picture-in-Picture window
  const topBar = pipWindow.document.createElement("div");
  topBar.innerHTML = `
    <h3 id="title">Picture-in-Picture Media Player</h3>
    <button id="close">✖</button>
    `;
  topBar.className = "topBar";


  // create custom controls for the Picture-in-Picture window
  const controls = pipWindow.document.createElement("div");
  controls.className = "controlsContainer";
  controls.innerHTML = `
        <div class="playPauseButton">
          <button id="playPause">⏯</button>
        </div>
        <div class="restOfControls">
          <div class="SeekBarContainer">
            <input type="range" id="seekBar" min="0" max="100" value="0">
          </div>
          <div class="buttonsAndTime">
            <div class="muteAndVolume">
              <button id="mute">🔇</button>
              <input type="range" id="volume" min="0" max="1" step="0.01" value="0.5">
            </div>
            <div class="currentTimeDisplay">
              <span id="currentTime">0:00</span> / <span id="duration">0:00</span>
            </div>
          </div>
        </div>
    `;

  const videoContainer = pipWindow.document.querySelector(".videoContainer");

  // Append controls only if they are not already present
  if (!player.querySelector(".controlsContainer")) {
    videoContainer.append(controls);
    player.prepend(topBar);
  }

  // Get references to the video and control buttons in the Picture-in-Picture window.
  const video = pipWindow.document.querySelector("#video");
  video.removeAttribute("controls");
  const muteButton = pipWindow.document.querySelector("#mute");
  const playPauseButton = pipWindow.document.querySelector("#playPause");
  const closeButton = pipWindow.document.querySelector("#close");
  const volumeSlider = pipWindow.document.querySelector("#volume");
  const seekBar = pipWindow.document.querySelector("#seekBar");
  const currentTimeDisplay = pipWindow.document.querySelector("#currentTime");
  const durationDisplay = pipWindow.document.querySelector("#duration");

 // Set max when metadata is loaded
 // Set duration display
  video.addEventListener("loadedmetadata", () => {
    seekBar.max = video.duration;
    durationDisplay.textContent = formatTime(video.duration);
    console.log('Metadata loaded', video.duration);
  });

  // Set duration
  function setDuration() {
    if (isFinite(video.duration)) {
      seekBar.max = video.duration;
      durationDisplay.textContent = formatTime(video.duration);
    }
  }
    
  // Initial call to set duration
  setDuration();

  video.addEventListener("durationchange", setDuration);


  // Update slider as video plays
  video.addEventListener("timeupdate", () => {
    seekBar.value = video.currentTime;
    currentTimeDisplay.textContent = formatTime(video.currentTime);
  });


  // Seek when user moves slider
  seekBar.addEventListener("input", () => {
    video.currentTime = seekBar.value;
  });

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  // Set the initial volume slider value.
  volumeSlider.addEventListener("input", () => {
    video.volume = volumeSlider.value;
  });

  // Initialize play/pause button visual state
  function updatePlayButtonState() {
    if (video.paused) {
      playPauseButton.classList.remove('playing');
      playPauseButton.textContent = "▶";
    } else {
      playPauseButton.classList.add('playing');
      playPauseButton.textContent = "⏸";
    }
  }

  // Sync when media plays/pauses
  video.addEventListener('play', updatePlayButtonState);
  video.addEventListener('pause', updatePlayButtonState);

  // Initial set
  updatePlayButtonState();

  // Add event listeners to the control buttons.
  muteButton.addEventListener("click", () => {
    video.muted = !video.muted;
    muteButton.textContent = video.muted ? "🔇" : "🔊";
  });

  playPauseButton.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      playPauseButton.classList.add('playing');
      playPauseButton.textContent = "⏸";
    } else {
      video.pause();
      playPauseButton.classList.remove('playing');
      playPauseButton.textContent = "▶";
    }
  });

  closeButton.addEventListener("click", () => { {
    pipWindow.close();
  } });

  // Move the player back when the Picture-in-Picture window closes.
  pipWindow.addEventListener("pagehide", (event) => {
    const playerContainer = document.querySelector("#playerContainer");
    const pipPlayer = event.target.querySelector("#player");
    const pipVideo = pipPlayer.querySelector("#video");
    controls?.remove();
    topBar?.remove();
    // Restore the controls attribute on the video element
    pipVideo.setAttribute("controls", "");
    playerContainer.append(pipPlayer);
  });
  
  // Copy style sheets over from the initial document
  // so that the player looks the same.
  [...document.styleSheets].forEach((styleSheet) => {
    try {
      const cssRules = [...styleSheet.cssRules].map((rule) => rule.cssText).join('');
      const style = document.createElement('style');

      style.textContent = cssRules;
      pipWindow.document.head.appendChild(style);
    } catch (e) {
      const link = document.createElement('link');

      link.rel = 'stylesheet';
      link.type = styleSheet.type;
      link.media = styleSheet.media;
      link.href = styleSheet.href;
      pipWindow.document.head.appendChild(link);
    }
  });

});
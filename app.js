document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const panelsGrid = document.getElementById('grade-panels');
  const trackListContainer = document.getElementById('track-list-container');
  const backButton = document.getElementById('back-button');
  const currentGradeTitle = document.getElementById('current-grade-title');
  const tabCd1 = document.getElementById('tab-cd1');
  const tabCd2 = document.getElementById('tab-cd2');
  const trackList = document.getElementById('track-list');
  const playerBar = document.getElementById('player-bar');
  const audioPlayer = document.getElementById('audio-player');
  const nowPlayingTitle = document.getElementById('now-playing-title');

  // State
  let currentGradeKey = null;
  let currentCd = '1';
  let currentlyPlayingFile = null;

  // Initialize Grade Panels
  function initPanels() {
    panelsGrid.innerHTML = '';
    
    Object.keys(cdData).forEach(key => {
      const grade = cdData[key];
      const panel = document.createElement('div');
      panel.className = 'grade-panel';
      panel.innerHTML = `
        <img src="${grade.coverImg}" alt="${grade.title}" class="panel-img" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'300\\' viewBox=\\'0 0 400 300\\'%3E%3Crect width=\\'400\\' height=\\'300\\' fill=\\'%23e2e8f0\\'/%3E%3Ctext x=\\'50%25\\' y=\\'50%25\\' dominant-baseline=\\'middle\\' text-anchor=\\'middle\\' font-family=\\'sans-serif\\' font-size=\\'24\\' fill=\\'%2364748b\\'%3E${grade.title}%3C/text%3E%3C/svg%3E'">
        <div class="panel-info">
          <h2>${grade.title}</h2>
          <div class="play-action">
            トラック一覧を見る 
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </div>
        </div>
      `;
      
      panel.addEventListener('click', () => {
        openTrackList(key);
      });
      
      panelsGrid.appendChild(panel);
    });
  }

  function openTrackList(gradeKey) {
    currentGradeKey = gradeKey;
    currentCd = '1'; // Reset to CD1 whenever opening a new grade
    
    const grade = cdData[gradeKey];
    currentGradeTitle.textContent = `${grade.title} Tracks`;
    
    // Hide panels, show tracks
    panelsGrid.classList.add('hidden');
    trackListContainer.classList.remove('hidden');
    
    updateTabs();
    renderTracks();
  }

  function stopPlayback() {
    if (!audioPlayer.paused) {
      audioPlayer.pause();
    }
    currentlyPlayingFile = null;
    playerBar.classList.add('hidden');
  }

  function closeTrackList() {
    stopPlayback();
    currentGradeKey = null;
    trackListContainer.classList.add('hidden');
    panelsGrid.classList.remove('hidden');
  }

  function updateTabs() {
    if (currentCd === '1') {
      tabCd1.classList.add('active');
      tabCd2.classList.remove('active');
    } else {
      tabCd1.classList.remove('active');
      tabCd2.classList.add('active');
    }
  }

  function renderTracks() {
    trackList.innerHTML = '';
    const grade = cdData[currentGradeKey];
    const tracks = currentCd === '1' ? grade.cd1 : grade.cd2;
    
    tracks.forEach((track, index) => {
      const trackItem = document.createElement('div');
      trackItem.className = 'track-item';
      
      // Determine track number from index to show sequentially or use the raw index
      const displayIndex = index + 1;
      
      // Check if this track is currently playing
      if (currentlyPlayingFile === track.file) {
        trackItem.classList.add('playing');
      }
      
      trackItem.innerHTML = `
        <div class="track-num">${pad(displayIndex)}</div>
        <div class="track-title">${track.label}</div>
        <button class="btn-play-small" aria-label="Play track">
          ${currentlyPlayingFile === track.file && !audioPlayer.paused 
            ? '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>' 
            : '<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="white" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>'}
        </button>
      `;
      
      trackItem.addEventListener('click', () => {
        playTrack(track, trackItem);
      });
      
      trackList.appendChild(trackItem);
    });
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function playTrack(track, trackItemElement) {
    currentlyPlayingFile = track.file;
    
    // Show player bar
    playerBar.classList.remove('hidden');
    
    // Update player info
    nowPlayingTitle.textContent = track.label;
    
    // Play audio
    audioPlayer.src = track.file;
    
    audioPlayer.play().catch(e => {
      console.error("Playback failed:", e);
      // Optional: Show a toast or alert if file not found
      // alert("音声ファイルが見つかりません: " + track.file);
    });
    
    // Update UI (re-render list to show playing state)
    renderTracks();
  }

  // Audio Player Event Listeners (to sync UI)
  audioPlayer.addEventListener('play', () => {
    if(trackListContainer.classList.contains('hidden') === false) {
       renderTracks();
    }
  });

  audioPlayer.addEventListener('pause', () => {
    if(trackListContainer.classList.contains('hidden') === false) {
       renderTracks();
    }
  });

  audioPlayer.addEventListener('ended', () => {
    // Optional: Auto-play next track
    // For now, just reset the icon
    if(trackListContainer.classList.contains('hidden') === false) {
       renderTracks();
    }
  });

  // Event Listeners
  backButton.addEventListener('click', closeTrackList);
  
  tabCd1.addEventListener('click', () => {
    if (currentCd !== '1') {
      stopPlayback();
      currentCd = '1';
      updateTabs();
      renderTracks();
    }
  });
  
  tabCd2.addEventListener('click', () => {
    if (currentCd !== '2') {
      stopPlayback();
      currentCd = '2';
      updateTabs();
      renderTracks();
    }
  });

  // Init
  initPanels();
});

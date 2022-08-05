import shuffle from '../../shared/utils/shuffle'

(function () {
  const Playlist = {
    init() {
      window.onYouTubeIframeAPIReady = this.onYouTubeIframeAPIReady
      window.Playlist = this

      this.path = '/wp-content/projects/pages/player/'
      this.playState = -1
      this.trackNumber = 0
      this.tracks = shuffle(window.tracks || {})
      this.gifs = shuffle(window.gifs || [])

      this.insertHTML()
      this.saveSelectors()
      this.run()
    },

    insertHTML() {
      const contentEl = document.getElementById('content')
      if (contentEl) {
        contentEl.classList.add('playlist')

        contentEl.innerHTML = `
          <div id="main" class="playlist__video">
            <div class="playlist__video-wrapper">
              <div id="video"></div>
            </div>
            <img id="background">
            <div id="crt"></div>
            <div id="vignette"></div>
          </div>
          <div id="page" class="playlist__player">
            <div class="playlist__player-wrapper">
              <div class="playlist__player-main">
                <div id="info" class="playlist__player-current">
                  <div class="inner">
                    <div id="links">
                      <a href="/" class="link-youtube"></a>
                      <a href="/" class="link-spotify"></a>
                    </div>
                    <h2 class="song-title">&nbsp;</h2>
                    <h3 class="song-artist">&nbsp;</h3>
                    <div id="progress">
                      <span class="song-progress"></span>
                      <span class="song-duration">0:00</span>
                    </div>
                  </div>
                </div>
                <div class="playlist__player-controls">
                  <button aria-label="Previous" id="button-skip-back">
                    <svg role="img" viewBox="0 0 16 16"><path d="M3.3 1a.7.7 0 01.7.7v5.15l9.95-5.744a.7.7 0 011.05.606v12.575a.7.7 0 01-1.05.607L4 9.149V14.3a.7.7 0 01-.7.7H1.7a.7.7 0 01-.7-.7V1.7a.7.7 0 01.7-.7h1.6z"></path></svg>
                  </button>
                  <button aria-label="Play" id="button-playpause" class="play">
                    <svg id="icon-play" role="img" viewBox="0 0 16 16"><path d="M3 1.713a.7.7 0 011.05-.607l10.89 6.288a.7.7 0 010 1.212L4.05 14.894A.7.7 0 013 14.288V1.713z"></path></svg>
                    <svg id="icon-pause" role="img" viewBox="0 0 16 16"><path d="M2.7 1a.7.7 0 00-.7.7v12.6a.7.7 0 00.7.7h2.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7H2.7zm8 0a.7.7 0 00-.7.7v12.6a.7.7 0 00.7.7h2.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7h-2.6z"></path></svg>
                  </button>
                  <button aria-label="Next" id="button-skip-forward">
                    <svg role="img" viewBox="0 0 16 16"><path d="M12.7 1a.7.7 0 00-.7.7v5.15L2.05 1.107A.7.7 0 001 1.712v12.575a.7.7 0 001.05.607L12 9.149V14.3a.7.7 0 00.7.7h1.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7h-1.6z"></path></svg>
                  </button>
                </div>
              </div>
              <div class="playlist__player-list">
                <ol></ol>
              </div>
            </div>
          </div>
        `
      }
    },

    saveSelectors() {
      this.background = document.getElementById('background')
      this.playPauseBtn = document.getElementById('button-playpause')
      this.currentSong = document.querySelector('.playlist__player-current .song-title')
      this.currentArtist = document.querySelector('.playlist__player-current .song-artist')
      this.currentDuration = document.querySelector('.playlist__player-current .song-duration')
      this.progressBar = document.querySelector('.playlist__player-current .song-progress')
      this.trackEls = document.getElementsByClassName('playlist__player-list__track')
    },

    run() {
      this.setBackground()
      this.initiatePlayer()
    },

    initiatePlayer() {
      var tag = document.createElement('script')
      tag.src = location.protocol + '//www.youtube.com/iframe_api'
      var firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    },

    onYouTubeIframeAPIReady() {
      Playlist.renderPlayer()
      Playlist.renderTrackList()
      Playlist.addEvents()
    },

    renderPlayer() {
      /* https://developers.google.com/youtube/player_parameters */
      const track = this.tracks[0]
      const videoId = this.getVideoId(track)

      this.player = new YT.Player('video', {
        height: '400',
        width: '600',
        videoId: videoId,
        playerVars: {
          'fs': 0,
          'rel': 0,
          'controls': 0,
          'disablekb': 1,
          'playsinline': 1,
          'enablejsapi': 1,
          'modestbranding': 1,
          'iv_load_policy': 3,
        },
        events: {
          'onReady': () => this.updateTrackInformation(),
          'onStateChange': (e) => this.onPlayerStateChange(e)
        }
      })
    },

    renderTrackList() {
      const trackListEl = document.querySelector('.playlist__player-list ol')
      if (trackListEl) {
        let html = ''
        this.tracks.forEach((track, i) => {
          html += `
            <li class="playlist__player-list__track" data-name="${track.name}" data-track-index="${i}">
              <h2 class="song-title">${track.name}</h2>
              <h3 class="song-artist">${track.artist}</h3>
              <span class="song-duration">${track.duration}</span>
            </li>
          `
          // TO ADD:
          // `<a href="${track.youtube}" class="link-youtube" target="_blank">YT</a>`
          // `<a href="${track.spotify}" class="link-spotify" target="_blank">SP</a>`
        })

        trackListEl.innerHTML = html
        this.setActiveTrackInList()
      }
    },

    addEvents() {
      // Debug helper: Playlist.player.seekTo( 60*3+40 )

      const visualBG = document.querySelector('.playlist__video')
      visualBG.addEventListener('click', () => this.setBackground(true))

      const prevBtn = document.getElementById('button-skip-back')
      prevBtn.addEventListener('click', () => this.playPrevTrack())

      const nextBtn = document.getElementById('button-skip-forward')
      nextBtn.addEventListener('click', () => this.playNextTrack())

      this.playPauseBtn.addEventListener('click', e => this.managePlayback(e.currentTarget))

      Array.from(this.trackEls).forEach(track => {
        track.addEventListener('click', e => {
          var trackIndex = e.currentTarget.dataset.trackIndex
          this.playNewTrack(trackIndex)
        })
      })
    },

    updateTrackInformation() {
      const track = this.tracks[this.trackNumber]

      this.currentSong.innerText = track.name
      this.currentArtist.innerText = track.artist
      this.currentDuration.innerText = track.duration
    },

    onPlayerStateChange(event) {
      this.playState = event.data

      // PLAYING = 1; PAUSED = 2; ENDED = 0

      if (this.playState === YT.PlayerState.PLAYING) {
        this.managePlayBackButton('pause')
        this.updateRemainingTime()
      } else if (this.playState === YT.PlayerState.PAUSED) {
        this.managePlayBackButton('play')
      } else if (this.playState === YT.PlayerState.ENDED) {
        this.playNextTrack()
      }
    },

    managePlayBackButton(status) {
      this.playPauseBtn.className = status
    },

    updateRemainingTime() {
      if (this.playState === YT.PlayerState.PLAYING) {
        setTimeout(() => {
          const duration = this.player.getDuration()
          const current = this.player.getCurrentTime()

          const diff = duration - current
          const minutes = parseInt(diff / 60, 10)
          let seconds = parseInt(diff % 60, 10)
          seconds = (seconds < 10) ? '0' + seconds : seconds

          this.currentDuration.innerText = (minutes > 0) ? `${minutes}:${seconds}` : seconds
          this.progressBar.style.width = `${((100 * current) / duration).toFixed(2)}%`

          this.updateRemainingTime()
        }, 1000)
      }
    },

    setBackground(staticTransition) {
      // regenerate gifs list once user has cycled through all
      if (this.gifs.length <= 1) {
        this.gifs = shuffle(window.gifs)
      }

      const gif = this.gifs.shift()

      if (staticTransition) {
        this.background.src = `${this.path}/gifs/static/${((Math.random() < 0.5) ? 1 : 2)}.gif`
        setTimeout(() => this.background.src = `${this.path}/gifs/${gif}`, 422)
      } else {
        this.background.src = `${this.path}/gifs/${gif}`
      }
    },

    setActiveTrackInList() {
      Array.from(this.trackEls).forEach((track, i) => {
        if (i === this.trackNumber) {
          track.classList.add('active')
        } else {
          track.classList.remove('active')
        }
      })
    },

    managePlayback(el) {
      var action = el.className
      if (action === 'play') {
        this.playCurrentTrack()
      } else {
        this.pauseCurrentTrack()
      }
    },

    playCurrentTrack() {
      this.player.playVideo()
      this.setActiveTrackInList()
    },

    pauseCurrentTrack() {
      this.player.pauseVideo()
    },

    playNextTrack() {
      var trackNumber = this.trackNumber + 1
      if (trackNumber >= this.tracks.length) {
        trackNumber = 0 // Loop to beginning
      }

      this.playNewTrack(trackNumber)
      this.setActiveTrackInList()
    },

    playPrevTrack() {
      var trackNumber = this.trackNumber - 1
      if (trackNumber < 0) {
        trackNumber = this.tracks.length - 1 // Loop to end
      }

      this.playNewTrack(trackNumber)
      this.setActiveTrackInList()
    },

    playNewTrack(trackIndex) {
      const track = this.tracks[trackIndex]
      if (track) {
        const videoId = this.getVideoId(track)

        this.trackNumber = trackIndex

        this.player.loadVideoById(videoId)
        this.setBackground(true)
        this.updateTrackInformation()
        this.setActiveTrackInList()
      } else {
        console.warn('Unable to get track information')
      }
    },

    getVideoId(track) {
      return track.youtube.replace('https://www.youtube.com/watch?v=', '')
    },
  }

  Playlist.init()
}())

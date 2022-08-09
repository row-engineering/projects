import ajax from '../../shared/utils/ajax'
import shuffle from '../../shared/utils/shuffle'

import gifs from './gifs'

(function () {
  const Playlist = {
    init() {
      window.onYouTubeIframeAPIReady = this.onYouTubeIframeAPIReady
      window.Playlist = this

      this.path = '/wp-content/projects/pages/player/'
      this.playState = -1
      this.trackNumber = 0
      this.tracks = []
      this.gifs = shuffle(gifs)

      this.loadScripts()
      this.insertHTML()
      this.saveSelectors()
      this.setBackground()
    },

    loadScripts() {
      // load playlist & set tracks
      const playlist = window.config && config.playlist ? config.playlist : '2022'
      ajax(`/wp-content/projects/pages/player/playlists/${playlist}.json`, (r) => Playlist.tracks = JSON.parse(r))

      // load YouTube API
      const tag = document.createElement('script')
      tag.src = `${location.protocol}//www.youtube.com/iframe_api`
      const firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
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
                  <h2 class="song-title">&nbsp;</h2>
                  <h3 class="song-artist">&nbsp;</h3>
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
                  <div id="progress">
                    <span class="song-duration meta">0:00</span>
                    <span class="song-progress"></span>
                  </div>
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
      this.currentSong = document.querySelector('.playlist__player-main .song-title')
      this.currentArtist = document.querySelector('.playlist__player-main .song-artist')
      this.currentDuration = document.querySelector('.playlist__player-main .song-duration')
      this.progressBar = document.querySelector('.playlist__player-main .song-progress')
      this.trackEls = document.getElementsByClassName('playlist__player-list__track')
    },

    onYouTubeIframeAPIReady() {
      console.log('onYouTubeIframeAPIReady')
      Playlist.renderPlayer()
      Playlist.renderTrackList()
      Playlist.addEvents()
    },

    renderPlayer() {
      /* https://developers.google.com/youtube/player_parameters */
      const track = this.tracks[0]

      if (!track) {
        return
      }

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
              <div class="playlist__player-list__track-info">
                <h2 class="song-title">${track.name}</h2>
                <h3 class="song-artist">${track.artist}</h3>
              </div>
              <div class="playlist__player-list__track-etc">
                <span class="song-duration meta">${track.duration}</span>
                <a class="song-link link-youtube" href="${track.youtube}" target="_blank">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 20 15" fill="none"><path d="M15.8463 0H4.15374C1.85969 0 0 1.85969 0 4.15374V9.99876C0 12.2928 1.85969 14.1525 4.15374 14.1525H15.8463C18.1403 14.1525 20 12.2928 20 9.99876V4.15374C20 1.85969 18.1403 0 15.8463 0ZM13.0371 7.36063L7.56814 9.969C7.42241 10.0385 7.25408 9.93225 7.25408 9.77082V4.39105C7.25408 4.22732 7.42684 4.12121 7.57287 4.19522L13.0418 6.96662C13.2044 7.04901 13.2016 7.2822 13.0371 7.36063Z"/></svg></a>
                <a class="song-link link-spotify" href="${track.spotify}" target="_blank">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M9.99992 0.000150004C4.47721 0.000150004 0 4.47731 0 10.0001C0 15.5231 4.47721 20.0001 9.99992 20.0001C15.5232 20.0001 20 15.5233 20 10.0001C20 4.47761 15.5232 0.000600015 9.99978 0.000600015L9.99992 0V0.000150004ZM14.5859 14.4232C14.4068 14.7169 14.0223 14.8102 13.7285 14.6297C11.3807 13.1955 8.42492 12.8708 4.94401 13.6661C4.60861 13.7424 4.27426 13.5323 4.19776 13.1967C4.12096 12.8612 4.33036 12.5268 4.66666 12.4505C8.47592 11.5801 11.7434 11.9548 14.3793 13.5657C14.6732 13.746 14.7663 14.1293 14.5859 14.4232ZM15.8099 11.7003C15.5841 12.067 15.1041 12.1829 14.7375 11.9572C12.0495 10.305 7.95227 9.82644 4.77286 10.7917C4.36051 10.9162 3.92506 10.6839 3.79996 10.2723C3.67576 9.85989 3.90826 9.42533 4.31986 9.29993C7.95152 8.198 12.4664 8.73172 15.5532 10.6287C15.9198 10.8544 16.0356 11.3344 15.81 11.7006V11.7004L15.8099 11.7003ZM15.915 8.86492C12.692 6.95057 7.37462 6.77462 4.29751 7.70854C3.80341 7.8584 3.28081 7.57954 3.13111 7.08528C2.98141 6.59086 3.26011 6.0687 3.75451 5.91855C7.28687 4.84617 13.1589 5.05333 16.8696 7.25628C17.315 7.52014 17.4608 8.09405 17.1968 8.53791C16.934 8.98237 16.3584 9.12893 15.9155 8.86492H15.915Z"/></svg>
                </a>
            </li>
          `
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
        this.gifs = shuffle(gifs)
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

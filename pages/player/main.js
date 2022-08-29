import social from '../../shared/social'
import ajax from '../../shared/utils/ajax'
import shuffle from '../../shared/utils/shuffle'

(function () {
  const Playlist = {
    init() {
      window.onYouTubeIframeAPIReady = this.onYouTubeIframeAPIReady
      window.Playlist = this

      this.content = {
        title: document.querySelector('.page-heading__title').innerHTML,
        desc: '',
        credits: ''
      }
      this.path = '/wp-content/projects/pages/player/'
      this.selectedMedia = 'gif'
      this.infoHidden = false
      this.tracklistHidden = false
      this.firstInteraction = true
      this.playState = -1
      this.trackNumber = 0
      this.gif = ''
      this.tracks = []

      this.loadPlaylist()
      this.insertBackground()
    },

    loadPlaylist() {
      const playlist = window.config && config.playlist ? config.playlist : '2022'
      ajax(`/wp-content/projects/pages/player/playlists/${playlist}.json`, r => {
        const response = JSON.parse(r)

        this.tracks = response.tracks
        this.content.desc = response.content.description ? response.content.description : ''
        this.content.credits = response.content.contributors ? response.content.contributors : ''

        this.insertContent()
        this.insertShareTools()
        this.saveSelectors()
        this.setBackground(false)
        this.loadYouTube()
      })
    },

    loadYouTube() {
      const tag = document.createElement('script')
      tag.src = `${location.protocol}//www.youtube.com/iframe_api`
      const firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    },

    onYouTubeIframeAPIReady() {
      Playlist.renderPlayer()
      Playlist.renderTracklist()
      Playlist.setUpScrolling()
      Playlist.addEvents()
    },

    insertBackground() {
      const contentEl = document.getElementById('content')
      if (contentEl) {
        contentEl.classList.add('playlist')
        contentEl.classList.add('palette-20')
        contentEl.innerHTML = `
          <div class="playlist__media">
            <div class="playlist__media-video">
              <div id="video"></div>
            </div>
            <figure class="playlist__media-gif">
              <img alt="Abstract GIF for page background">
              <figcaption></figcaption>
            </figure>
            <div id="crt"></div>
            <div id="vignette"></div>
          </div>
        `
      }
    },

    insertContent() {
      const contentEl = document.getElementById('content')
      if (contentEl) {
        const playerHTML = `
          <div id="page" class="playlist__player">
            <div class="playlist__player-wrapper">
              <div class="playlist__player-info">
                <h1 class="playlist__player-info__title">${this.content.title}</h1>
                <p class="playlist__player-info__desc">${this.content.desc}</p>
              </div>
              <div class="playlist__player-main">
                <div id="info" class="playlist__player-current">
                  <h2 class="song-title">&nbsp;</h2>
                  <h3 class="song-meta">&nbsp;</h3>
                </div>
                <div class="playlist__player-interface">
                  <button aria-label="Toggle between music video & GIF" id="button-toggle-media">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 26" stroke="var(--color, white)"><rect x="1.5" y="8.5" width="19" height="16" rx="3.5" fill="none" stroke-width="3"/><line x1="4.70711" y1="1.29289" x2="11.7071" y2="8.29289" stroke-width="2"/><line y1="-1" x2="9.8995" y2="-1" transform="matrix(-0.707107 0.707107 0.707107 0.707107 18 2)" stroke-width="2"/></svg>
                  </button>
                  <button aria-label="Display page info" id="button-toggle-info" class="active">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 23"><g style="transform: translate(-31px, -3px);"><circle cx="42" cy="15" r="10" stroke-width="2" fill="none"/><path d="M38.8618 19V17.6364H40.8909V13.8182H38.8618V12.4545H42.7455V17.6364H44.7745V19H38.8618ZM41.9055 11.4073C41.5345 11.4073 41.2327 11.3527 41 11.2436C40.7673 11.1273 40.6509 10.9273 40.6509 10.6436V10.5018C40.6509 10.2109 40.7673 10.0073 41 9.89091C41.2327 9.76727 41.5345 9.70545 41.9055 9.70545C42.2764 9.70545 42.5782 9.76727 42.8109 9.89091C43.0436 10.0073 43.16 10.2109 43.16 10.5018V10.6436C43.16 10.9273 43.0436 11.1273 42.8109 11.2436C42.5782 11.3527 42.2764 11.4073 41.9055 11.4073Z" stroke="none"/></g></svg>
                  </button>
                </div>
                <div class="playlist__player-playback">
                  <button aria-label="Previous" id="button-skip-back">
                    <svg role="img" viewBox="0 0 16 16"><path d="M3.3 1a.7.7 0 01.7.7v5.15l9.95-5.744a.7.7 0 011.05.606v12.575a.7.7 0 01-1.05.607L4 9.149V14.3a.7.7 0 01-.7.7H1.7a.7.7 0 01-.7-.7V1.7a.7.7 0 01.7-.7h1.6z" stroke="none"/></svg>
                  </button>
                  <button aria-label="Play" id="button-playpause" class="play">
                    <svg id="icon-play" role="img" viewBox="0 0 16 16"><path d="M3 1.713a.7.7 0 011.05-.607l10.89 6.288a.7.7 0 010 1.212L4.05 14.894A.7.7 0 013 14.288V1.713z" stroke="none" style="transform: translateX(-1px)"/></svg>
                    <svg id="icon-pause" role="img" viewBox="0 0 16 16"><path d="M2.7 1a.7.7 0 00-.7.7v12.6a.7.7 0 00.7.7h2.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7H2.7zm8 0a.7.7 0 00-.7.7v12.6a.7.7 0 00.7.7h2.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7h-2.6z" stroke="none"/></svg>
                  </button>
                  <button aria-label="Next" id="button-skip-forward">
                    <svg role="img" viewBox="0 0 16 16"><path d="M12.7 1a.7.7 0 00-.7.7v5.15L2.05 1.107A.7.7 0 001 1.712v12.575a.7.7 0 001.05.607L12 9.149V14.3a.7.7 0 00.7.7h1.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7h-1.6z" stroke="none"/></svg>
                  </button>
                  <div id="progress">
                    <span class="song-progress"></span>
                    <span class="song-time meta">
                      <span id="song-timestamp">0:00</span>/<span id="song-duration">0:00</span>
                    </span>
                  </div>
                </div>
              </div>
              <div class="playlist__player-list">
                <div class="playlist__player-list__wrapper">
                  <ol></ol>
                  <div class="playlist__player-credits">${this.content.credits}</div>
                </div>
              </div>
            </div>
          </div>
        `
        contentEl.insertAdjacentHTML('beforeend', playerHTML)
      }
    },

    insertShareTools() {
      const link = location.href + '?utm-source=sharing'
      const linkEncoded = encodeURIComponent(link)
      const headEncoded = encodeURIComponent(this.content.title)

      let socialHTML = '<ul class="playlist__share sharing-btns">'
      social.forEach(platform => {
        let link = platform.link
        link = link.replace(/_LINK_/g, link)
        link = link.replace(/_ENCODEDLINK_/g, linkEncoded)
        link = link.replace(/_HEAD_/g, headEncoded)

        socialHTML += `
          <li>
            <a href="${link}" title="Share on ${platform.medium}" data-platform="${platform.medium}" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--${platform.medium}">
              <svg><use xlink:href="#${platform.medium}"></use></svg>
            </a>
          </li>
        `
      })
      socialHTML += '</ul>'

      const mastheadArea = document.querySelector('.masthead-navigation')
      mastheadArea.insertAdjacentHTML('afterbegin', socialHTML)

      if (window.Sharing) {
				Sharing.customize()
			} else {
				const interval = setInterval(() => {
					if (window.Sharing) {
						Sharing.customize()
						clearInterval(interval)
					}
				}, 300)
			}
    },

    saveSelectors() {
      this.background = document.querySelector('.playlist__media')
      this.bgGif = document.querySelector('.playlist__media-gif img')
      this.gifCredit = document.querySelector('.playlist__media-gif figcaption')
      this.infoBlock = document.querySelector('.playlist__player-info')
      this.playPauseBtn = document.getElementById('button-playpause')
      this.toggleInfoBtn = document.getElementById('button-toggle-info')
      this.toggleMediaBtn = document.getElementById('button-toggle-media')
      this.currentSong = document.querySelector('.playlist__player-main .song-title')
      this.currentArtist = document.querySelector('.playlist__player-main .song-meta')
      this.currentTimestamp = document.getElementById('song-timestamp')
      this.currentDuration = document.getElementById('song-duration')
      this.progressBar = document.querySelector('.playlist__player-main .song-progress')
      this.tracklist = document.querySelector('.playlist__player-list')
      this.trackEls = document.getElementsByClassName('playlist__player-list__track')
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

    renderTracklist() {
      const tracklistEl = document.querySelector('.playlist__player-list ol')
      if (tracklistEl) {
        let html = ''
        this.tracks.forEach((track, i) => {
          html += `
            <li class="playlist__player-list__track" data-name="${track.name}" data-track-index="${i}">
              <div class="playlist__player-list__track-info">
                <h2 class="song-title">${track.name}</h2>
                <h3 class="song-meta">${track.artist} (${track.country} ${track.flag})</h3>
              </div>
              <div class="playlist__player-list__track-etc">
                <span class="song-duration meta">${track.duration}</span>
                <a class="song-link link-youtube" href="${track.youtube}" target="_blank" aria-label="Watch on YouTube">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 20 15" fill="none"><path d="M15.8463 0H4.15374C1.85969 0 0 1.85969 0 4.15374V9.99876C0 12.2928 1.85969 14.1525 4.15374 14.1525H15.8463C18.1403 14.1525 20 12.2928 20 9.99876V4.15374C20 1.85969 18.1403 0 15.8463 0ZM13.0371 7.36063L7.56814 9.969C7.42241 10.0385 7.25408 9.93225 7.25408 9.77082V4.39105C7.25408 4.22732 7.42684 4.12121 7.57287 4.19522L13.0418 6.96662C13.2044 7.04901 13.2016 7.2822 13.0371 7.36063Z" stroke="none"/></svg></a>
                <a class="song-link link-spotify" href="${track.spotify}" target="_blank" aria-label="Listen on Spotify">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M9.99992 0.000150004C4.47721 0.000150004 0 4.47731 0 10.0001C0 15.5231 4.47721 20.0001 9.99992 20.0001C15.5232 20.0001 20 15.5233 20 10.0001C20 4.47761 15.5232 0.000600015 9.99978 0.000600015L9.99992 0V0.000150004ZM14.5859 14.4232C14.4068 14.7169 14.0223 14.8102 13.7285 14.6297C11.3807 13.1955 8.42492 12.8708 4.94401 13.6661C4.60861 13.7424 4.27426 13.5323 4.19776 13.1967C4.12096 12.8612 4.33036 12.5268 4.66666 12.4505C8.47592 11.5801 11.7434 11.9548 14.3793 13.5657C14.6732 13.746 14.7663 14.1293 14.5859 14.4232ZM15.8099 11.7003C15.5841 12.067 15.1041 12.1829 14.7375 11.9572C12.0495 10.305 7.95227 9.82644 4.77286 10.7917C4.36051 10.9162 3.92506 10.6839 3.79996 10.2723C3.67576 9.85989 3.90826 9.42533 4.31986 9.29993C7.95152 8.198 12.4664 8.73172 15.5532 10.6287C15.9198 10.8544 16.0356 11.3344 15.81 11.7006V11.7004L15.8099 11.7003ZM15.915 8.86492C12.692 6.95057 7.37462 6.77462 4.29751 7.70854C3.80341 7.8584 3.28081 7.57954 3.13111 7.08528C2.98141 6.59086 3.26011 6.0687 3.75451 5.91855C7.28687 4.84617 13.1589 5.05333 16.8696 7.25628C17.315 7.52014 17.4608 8.09405 17.1968 8.53791C16.934 8.98237 16.3584 9.12893 15.9155 8.86492H15.915Z" stroke="none"/></svg>
                </a>
            </li>
          `
        })

        tracklistEl.innerHTML = html
        this.setActiveTrackInList()
      }
    },

    setUpScrolling() {
      // scroll to top (in case this is a page refresh)
      document.documentElement.scrollTop = 0

      // get tracklist overflow height and apply it to <main>
      this.getTracklistOverflow()

      // update tracklist scroll on page scroll
      let scrollTop = 0
      window.addEventListener('scroll', e => {
        // figure out how much the reader has scrolled
        let deltaY = false
        if (e.deltaY) {
          deltaY = e.deltaY
        } else {
          deltaY = document.documentElement.scrollTop - scrollTop
          scrollTop = document.documentElement.scrollTop
        }

        // apply the scroll distance to the tracklist
        if (deltaY) {
          this.tracklist.scrollTop = this.tracklist.scrollTop || 0
          this.tracklist.scrollTop += deltaY
        }
      }, { passive: true })

      window.addEventListener('debouncedresize', () => this.getTracklistOverflow())
    },

    getTracklistOverflow() {
      const tracklistHeight = this.tracklist.scrollHeight
      const visibleHeight = this.tracklist.clientHeight
      document.body.setAttribute('style', `--listOverflow: ${tracklistHeight - visibleHeight}px`)
    },

    addEvents() {
      // on background click: contract playlist, update random gif
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.playlist__player-wrapper')) {
          this.onBGClick()
        }
      })

      // manage tracklist height on mobile
      if (window.matchMedia('(hover: none)').matches) {
        // expand tracklist on touchstart
        this.tracklist.addEventListener('touchstart', () => this.expandTracklist())

        // contract tracklist on touchend
        this.tracklist.addEventListener('touchend', () => this.contractTracklist())

        // when tracklist is fully minimized, expand it by clicking on player
        const mainPlayer = document.querySelector('.playlist__player-main')
        mainPlayer.addEventListener('click', (e) => {
          if (this.tracklistHidden && !e.target.closest('button')) {
            this.unhideTracklist()
          }
        })
      }

      // toggle media between GIF & music video
      this.toggleMediaBtn.addEventListener('click', () => this.toggleMedia())

      // show/hide page info
      this.toggleInfoBtn.addEventListener('click', () => this.toggleInfo())

      // go to previous track
      const prevBtn = document.getElementById('button-skip-back')
      prevBtn.addEventListener('click', () => this.playPrevTrack())

      // go to next track
      const nextBtn = document.getElementById('button-skip-forward')
      nextBtn.addEventListener('click', () => this.playNextTrack())

      // play/pause
      this.playPauseBtn.addEventListener('click', e => this.managePlayback(e.currentTarget))

      // select a track from the list
      Array.from(this.trackEls).forEach(track => {
        track.addEventListener('click', e => this.playNewTrack(e.currentTarget.dataset.trackIndex, true))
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

      // UNSTARTED = -1; ENDED = 0; PLAYING = 1; PAUSED = 2; BUFFERING = 3; CUED = 5;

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

      if (this.firstInteraction) {
        if (!this.infoHidden) {
          this.toggleInfo()
        }
        this.firstInteraction = false
      }

      if (this.playState === 1 && !this.tracklistHidden) {
        this.hideTracklist()
      } else {
        this.unhideTracklist()
      }
    },

    updateRemainingTime() {
      if (this.playState === YT.PlayerState.PLAYING) {
        setTimeout(() => {
          const duration = this.player.getDuration()
          const current = this.player.getCurrentTime()

          const minutes = parseInt(current / 60, 10)
          let seconds = parseInt(current % 60, 10)
          seconds = (seconds < 10) ? '0' + seconds : seconds

          this.currentTimestamp.innerText = `${minutes}:${seconds}`
          this.progressBar.style.width = `${((100 * current) / duration).toFixed(2)}%`

          this.updateRemainingTime()
        }, 1000)
      }
    },

    setBackground(staticTransition = true, shuffleGifs = true) {
      const track = this.tracks[this.trackNumber]

      if (shuffleGifs) {
        track.gifs = shuffle(track.gifs)
        this.gif = track.gifs[0]
      } else {
        let gifIdx = track.gifs.indexOf(this.gif)
        gifIdx = gifIdx > track.gifs.length - 2 ? 0 : gifIdx + 1
        this.gif = track.gifs[gifIdx]
      }

      if (staticTransition) {
        if (this.selectedMedia === 'video') {
          this.background.classList.remove('show-video')
        }

        this.bgGif.src = `${this.path}/gifs/static/${((Math.random() < 0.5) ? 1 : 2)}.gif`

        setTimeout(() => {
          if (this.selectedMedia === 'video') {
            this.background.classList.add('show-video')
          }

          this.updateGif()
        }, 422)
      } else {
        this.updateGif()
      }
    },

    updateGif() {
      this.bgGif.src = `${this.path}/gifs/${this.gif.file}`

      if (this.gif.label) {
        if (this.gif.link) {
          this.gifCredit.innerHTML = `<a href="${this.gif.link}" target="_blank">${this.gif.label}</a>`
        } else {
          this.gifCredit.innerHTML = this.gif.label
        }
      } else {
        this.gifCredit.innerHTML = ''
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
      const action = el.className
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
      const trackNumber = this.trackNumber + 1
      if (trackNumber >= this.tracks.length) {
        trackNumber = 0 // Loop to beginning
      }

      this.playNewTrack(trackNumber)
    },

    playPrevTrack() {
      const trackNumber = this.trackNumber - 1
      if (trackNumber < 0) {
        trackNumber = this.tracks.length - 1 // Loop to end
      }

      this.playNewTrack(trackNumber)
    },

    playNewTrack(trackIndex, forcePlay = false) {
      trackIndex = parseInt(trackIndex)

      const track = this.tracks[trackIndex]
      if (track) {
        const videoId = this.getVideoId(track)

        this.trackNumber = trackIndex

        const playingStates = [0, 1, 3]
        forcePlay || playingStates.indexOf(this.playState) > -1 ? this.player.loadVideoById(videoId) : this.player.cueVideoById(videoId)
        this.setBackground()
        this.updateTrackInformation()
        this.setActiveTrackInList()
      } else {
        console.warn('Unable to get track information')
      }
    },

    getVideoId(track) {
      return track.youtube.replace('https://www.youtube.com/watch?v=', '')
    },

    onBGClick() {
      if (this.selectedMedia === 'gif') {
        this.setBackground(true, false)
      }
      this.hideTracklist()
    },

    toggleMedia() {
      if (this.selectedMedia === 'gif') {
        this.selectedMedia = 'video'
        this.background.classList.add('show-video')
        this.toggleMediaBtn.classList.add('active')
      } else {
        this.selectedMedia = 'gif'
        this.background.classList.remove('show-video')
        this.toggleMediaBtn.classList.remove('active')
      }
    },

    toggleInfo() {
      if (this.infoHidden) {
        this.infoBlock.classList.remove('fade-out')
        this.toggleInfoBtn.classList.add('active')
        this.infoHidden = false
      } else {
        this.infoBlock.classList.add('fade-out')
        this.toggleInfoBtn.classList.remove('active')
        this.infoHidden = true
      }
    },

    hideTracklist() {
      this.tracklist.classList.add('hide')
      this.tracklistHidden = true
    },

    unhideTracklist() {
      this.tracklist.classList.remove('hide')
      this.tracklistHidden = false
    },

    expandTracklist() {
      this.tracklist.classList.add('expand')
      this.tracklist.classList.remove('hide')
    },

    contractTracklist() {
      this.expandedListTimeout = setTimeout(() => {
        // if there's already a timeout, clear it
        if (this.expandedListTimeout) {
          this.expandedListTimeout = false
        }
        this.tracklist.classList.remove('expand')
      }, 5000)
    }
  }

  Playlist.init()
}())

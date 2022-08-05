(function () {
  const Playlist = {
    init() {
      window.onYouTubeIframeAPIReady = this.onYouTubeIframeAPIReady
      window.Playlist = Playlist

      this.path = '/wp-content/projects/pages/player/'
      this.playState = -1
      this.trackNumber = 0
      this.tracks = this.shuffle(window.tracks || {})
      this.gifs = this.shuffle(window.gifs || {})

      this.insertHTML()
      this.run()
    },

    insertHTML() {
      const contentEl = document.getElementById('content')
      if (contentEl) {
        contentEl.classList.add('playlist')

        contentEl.innerHTML = `
          <div id="main" class="playlist__video">
            <div class="playlist__video-wrapper" >
              <div id="video"></div>
            </div>
            <img id="background">
            <div id="crt"></div>
            <div id="vignette"></div>
          </div>
          <div id="page" class="playlist__player">
            <div class="playlist__player-wrapper">
              <div class="playlist__player-main">
                <div id="info" class="playlist__player-main__info">
                  <div class="inner">
                    <div id="links">
                      <a href="/" class="link-youtube"></a>
                      <a href="/" class="link-spotify"></a>
                    </div>
                    <h2>&nbsp;</h2>
                    <h3>&nbsp;</h3>
                    <div id="progress">
                      <div id="bar"></div>
                      <span id="time">0:00</span>
                    </div>
                  </div>
                </div>
                <div class="playlist__player-main__controls">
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
              <div id="list">
                <ol></ol>
              </div>
            </div>
          </div>
        `
      }
    },

    run() {
      console.log('Run: Track 0:', this.tracks[0].name)
      this.setBackground()
      this.initiatePlayer()
      this.addEvents()
    },

    addEvents() {
      const self = this
      document.body.addEventListener('click', (event) => {
        self.setBackground(true)
      })

      document.getElementById('button-playpause').addEventListener('click', function (e) {
        self.managePlayback(this)
        e.stopPropagation()
      })
    },

    setBackground(x) {
      console.log('setBackground')
      const self = Playlist
      if (self.gifs.length === 0) {
        self.gifs = self.shuffle(gifs)
      }

      const gif = self.gifs.shift()
      const bkgndEl = document.getElementById('background')

      if (x) {
        bkgndEl.src = self.path + '/gifs/static/' + ((Math.random() < 0.5) ? 1 : 2) + '.gif'
        setTimeout(function () {
          bkgndEl.src = self.path + '/gifs/' + gif
        }, 422)
      } else {
        bkgndEl.src = self.path + '/gifs/' + gif
      }
    },

    shuffle: function (array) {
      let i = array.length
      let t, r
      while (0 !== i) {
        r = Math.floor(Math.random() * i)
        i -= 1; t = array[i]; array[i] = array[r]; array[r] = t;
      }
      return array
    },

    initiatePlayer() {
      var tag = document.createElement('script')
      tag.src = location.protocol + '//www.youtube.com/iframe_api'
      var firstScriptTag = document.getElementsByTagName('script')[0]
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    },

    updateTrackInformation() {
      var track = this.tracks[this.trackNumber]
      document.querySelector('#info h2').innerText = track.name
      document.querySelector('#info h3').innerText = track.artist
      document.querySelector('#info #time').innerText = track.duration
      // document.querySelector('#links').innerHTML = [
      // 	'<a href="' + track.youtube + '" class="link-youtube" target="_blank">YT</a>',
      // 	'<a href="' + track.spotify + '" class="link-spotify" target="_blank">SP</a>'
      // ].join('')
      var el = document.querySelector('#links')
      el.querySelector('.link-youtube').href = track.youtube
      el.querySelector('.link-spotify').href = track.spotify
    },

    renderTrackList() {
      console.log('renderTrackList')
      var trackListEl = document.querySelector('#list ol')
      var html = ''
      if (trackListEl) {
        this.tracks.forEach((track, i) => {
          html += `
            <li data-name="${track.name}" data-track-index="${i}">
              <span style="">${track.duration}</span>
              <h2>${track.name}</h2>
              <h3>${track.artist}</h3>
            </li>
          `
        })

        trackListEl.innerHTML = html
        Playlist.setActiveTrackInList()

        // Track from list of Tracks

        setTimeout(function () {
          var trackEls = trackListEl.querySelectorAll('li')
          for (var i = 0, l = trackEls.length; i < l; i++) {
            trackEls[i].addEventListener('click', function () {
              var trackIndex = this.getAttribute('data-track-index')
              Playlist.playTrack(trackIndex)
            })
          }
        }, 42)

      }
    },

    setActiveTrackInList() {
      var trackEls = document.querySelectorAll('#list ol li')
      if (trackEls.length) {
        for (var i = 0, l = trackEls.length; i < l; i++) {
          if (i === parseInt(Playlist.trackNumber, 10)) {
            trackEls[i].className = 'active'
          } else {
            trackEls[i].className = ''
          }
        }
      }
    },

    getVideoId(track) {
      return track.youtube.replace('https://www.youtube.com/watch?v=', '')
    },

    playTrack(trackIndex) {
      var self = Playlist
      var track = self.tracks[trackIndex]
      if (track) {
        self.trackNumber = trackIndex
        var videoId = self.getVideoId(track)
        self.player.loadVideoById(videoId)
        self.updateTrackInformation()
        self.setActiveTrackInList()
      } else {
        console.warn('Unable to get track information')
      }
    },

    playCurrentTrack() {
      console.log('Play', Playlist.player)
      Playlist.player.playVideo()
      Playlist.setActiveTrackInList()
    },

    playNextTrack() {
      // Debug helper: Playlist.player.seekTo( 60*3+40 )
      var self = Playlist
      var numberOfTracks = self.tracks.length

      var trackNumber = self.trackNumber + 1
      if (trackNumber >= numberOfTracks) {
        trackNumber = 0 // Loop to beginning
      }

      self.playTrack(trackNumber)
      self.setActiveTrackInList()
    },

    pauseCurrentTrack() {
      console.log('pauseCurrentTrack')
      Playlist.player.pauseVideo()
    },

    renderPlayer() {
      console.log('renderPlayer', this.tracks)
      /* https://developers.google.com/youtube/player_parameters */
      var track = this.tracks[0]
      var videoId = Playlist.getVideoId(track)
      window.Playlist.player = new YT.Player('video', {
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
          'onReady': this.onPlayerReady,
          'onStateChange': this.onPlayerStateChange
        }
      })

    },

    onPlayerReady(event) {
      Playlist.updateTrackInformation()
    },

    onPlayerStateChange(event) {
      var self = Playlist
      const data = parseInt(event.data, 10)
      self.playState = data
      if (data === YT.PlayerState.PLAYING) {
        // console.log('PLAYING')
        self.managePlayBackButton('pause')
        self.updateRemainingTime()
      }

      if (data === YT.PlayerState.PAUSED) {
        // console.log('PAUSED')
        self.managePlayBackButton('play')
      }

      if (data === YT.PlayerState.ENDED) {
        // console.log('ENDED')
        self.playNextTrack()
      }
    },

    managePlayback(el, x) {
      var action = el.className
      if (action === 'play') {
        this.playCurrentTrack()
      } else {
        this.pauseCurrentTrack()
      }
    },

    managePlayBackButton(status) {
      console.log('managePlayBackButton', status)
      var el = document.getElementById('button-playpause')
      var action = el.className
      el.className = status
    },

    updateRemainingTime() {
      if (this.playState === YT.PlayerState.PLAYING) {
        var self = this
        setTimeout(function () {
          var duration = Playlist.player.getDuration()
          var current = Playlist.player.getCurrentTime()
          var diff = duration - current
          var minutes = parseInt(diff / 60, 10)
          var seconds = parseInt(diff % 60, 10)
          seconds = (seconds < 10) ? '0' + seconds : seconds
          document.querySelector('#info #time').innerText = (minutes > 0) ? minutes + ':' + seconds : seconds
          document.getElementById('bar').style.width = ((100 * current) / duration).toFixed(2) + '%'
          self.updateRemainingTime()
        }, 1000)
      }
    },

    /* YouTube Callback */

    onYouTubeIframeAPIReady() {
      Playlist.renderPlayer()
      Playlist.renderTrackList()
    }
  }

  Playlist.init()
}())

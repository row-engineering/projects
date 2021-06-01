import sprite from './assets/sprite.svg.js'

(function() {
	const AudioPlayer = {
		init() {
			const source = window.audioConfig && audioConfig.src ? audioConfig.src : false
			if (source) {
				this.insertPlayer(source)
				this.saveSelectors()
				this.setInitialState()
				this.addEventListeners()
			}
		},

		insertPlayer(source) {
			const subheader = document.querySelector('.post-subheader')
			if (subheader) {
				const iconSprite = sprite()
				document.body.insertAdjacentHTML('beforeend', iconSprite)

				const markup = `
					<div class="audio-player" data-play="pause" data-volume="on">
						<audio id="audio-player" src="${source}" preload="metadata"></audio>
						<div class="audio-player__playback">
							<button class="audio-player__playback-rewind audio-player__icon">
								<svg><use xlink:href="#skip-backward"></use></svg>
							</button>
							<button class="audio-player__playback-play audio-player__icon">
								<svg id="play-icon"><use xlink:href="#play"></use></svg>
								<svg id="pause-icon"><use xlink:href="#pause"></use></svg>
							</button>
							<button class="audio-player__playback-forward audio-player__icon">
								<svg><use xlink:href="#skip-forward"></use></svg>
							</button>
						</div>
						<div class="audio-player__progress">
							<div class="audio-player__progress__time meta">
								<span class="audio-player__progress__time-played">0:00</span>/<span class="audio-player__progress__time-duration">0:00</span>
							</div>
							<input type="range" max="100" value="0" class="audio-player__progress__seek">
						</div>
						<button class="audio-player__mute audio-player__icon">
							<svg id="unmuted-icon"><use xlink:href="#unmuted"></use></svg>
							<svg id="muted-icon"><use xlink:href="#muted"></use></svg>
						</button>
					</div>
				`
				subheader.insertAdjacentHTML('beforeend', markup)
			}
		},

		saveSelectors() {
			this.audio 			= document.getElementById('audio-player')
			this.player 		= document.querySelector('.audio-player')
			this.play 			= document.querySelector('.audio-player__playback-play')
			this.rewind 		= document.querySelector('.audio-player__playback-rewind')
			this.forward 		= document.querySelector('.audio-player__playback-forward')
			this.mute 			= document.querySelector('.audio-player__mute')
			this.seek 			= document.querySelector('.audio-player__progress__seek')
			this.played 		= document.querySelector('.audio-player__progress__time-played')
			this.duration 	= document.querySelector('.audio-player__progress__time-duration')
		},

		setInitialState() {
			this.playing 	= false
			this.muted 		= false

			if (this.audio.readyState > 0) {
				this.setInitialView()
			} else {
				this.audio.addEventListener('loadedmetadata', () => this.setInitialView() )
			}
		},

		setInitialView() {
			this.seek.max = Math.floor(this.audio.duration)
			this.duration.textContent = this.calculateTime(this.audio.duration)

			// this.displayBuffered()
		},

		addEventListeners() {
			// this.audio.addEventListener('progress', () => this.displayBuffered() )
			this.play.addEventListener('click', () => this.playing ? this.onPause() : this.onPlay() )
			this.rewind.addEventListener('click', () => this.skipBack() )
			this.forward.addEventListener('click', () => this.skipForward() )
			this.mute.addEventListener('click', () => this.toggleMute() )
			this.seek.addEventListener('input', () => this.onSliderInput() )
		},

		onPlay() {
			this.audio.play()
			requestAnimationFrame(() => this.whilePlaying())
			this.playing = true
			this.player.dataset.play = 'play'
		},

		onPause() {
			this.audio.pause()
			cancelAnimationFrame(this.raf)
			this.playing = false
			this.player.dataset.play = 'pause'
		},

		skipBack() {
			this.audio.currentTime -= 15
		},

		skipForward() {
			this.audio.currentTime += 15
			if (this.audio.currentTime === this.audio.duration) {
				this.reset()
			}
		},

		toggleMute() {
			if (this.muted === false) {
				this.audio.muted = true
				this.muted = true
				this.player.dataset.volume = 'off'
			} else {
				this.audio.muted = false
				this.muted = false
				this.player.dataset.volume = 'on'
			}
		},

		onSliderInput() {
			this.audio.currentTime = this.seek.value
			this.updateDisplay()
			if (this.audio.currentTime === Math.floor(this.audio.duration)) {
				this.reset()
			}
		},

		whilePlaying() {
			this.seek.value = Math.floor(this.audio.currentTime)
			this.updateDisplay()
			this.raf = requestAnimationFrame(() => this.whilePlaying())
		},

		reset() {
			this.audio.currentTime = 0
			this.seek.value = 0
			this.updateDisplay()
			this.onPause()
		},

		updateDisplay() {
			this.displayTime()
			this.displayProgress()
		},

		displayTime() {
			this.played.textContent = this.calculateTime(this.audio.currentTime)
		},

		displayProgress() {
			this.player.style.setProperty('--played', `${this.seek.value / this.seek.max * 100}%`)
		},

		displayBuffered() {
			const bufferedAmount = Math.floor(this.audio.buffered.end(this.audio.buffered.length - 1))
			this.player.style.setProperty('--buffered', `${bufferedAmount / this.seek.max * 100}%`)
		},

		calculateTime(secs) {
			const minutes = Math.floor(secs / 60)
			const seconds = Math.floor(secs % 60)
			const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`

			return `${minutes}:${returnedSeconds}`
		}
	}

	AudioPlayer.init()
}())
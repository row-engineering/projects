import sprite from './assets/sprite.svg.js'
import throttle from '../../shared/utils/throttle'

(function() {
	const AudioPlayer = {
		init() {
			this.setSourceAndText()
			if (this.source) {
				document.body.classList.add('article--audio-player')
				this.insertPlayer()
				this.saveSelectors()
				this.setInitialState()
				this.addEventListeners()
				this.recircObserver()
				this.mediaSessionSetup()
			}
		},

		setSourceAndText() {
			this.lang = document.documentElement.lang

			this.setSource()
			this.setLanguageText()
		},

		setSource() {
			this.source = false

			switch (this.lang) {
				case 'ko':
					this.source = [
						{ 'x-m4a': 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2021/06/South_Korea_Accessible_Tech_KR.m4a' }
					]
					break
				default:
					this.source = [
						{ 'x-m4a': 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2021/06/Korea-Blind-Digital-Equality.m4a' }, 
						{ 'mp3': 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2021/06/Korea-Blind-Digital-Equality.mp3' }
					]
					break
			}
		},

		setLanguageText() {
			const text = {
				'en': {
					'listen':  'Listen to this article',
					'minute':  'minute',
					'minutes': 'minutes'
				},
				'ko': {
					'listen':  '듣기',
					'minute':  '분',
					'minutes': '분'
				}
			}
			this.text = text[ this.lang ] || text['en']
		},

		insertPlayer() {
			const subheader = document.querySelector('.post-subheader')
			if (subheader) {
				const iconSprite = sprite()
				document.body.insertAdjacentHTML('beforeend', iconSprite)

				let markup = this.playerMarkup(true)
				subheader.insertAdjacentHTML('beforeend', markup)

				const readingHeader = document.querySelector('.reading-header')
				if (readingHeader) {
					markup = this.playerMarkup(false)
					readingHeader.insertAdjacentHTML('beforeend', markup)
				}

				const article = document.querySelector('main > article')
				if (article) {
					markup = this.mobileStickyPlayerMarkup()
					article.insertAdjacentHTML('beforeend', markup)
				}
			}
		},

		saveSelectors() {
			this.audio 			= document.getElementById('audio-player')
			this.player 		= document.querySelectorAll('.audio-player')
			this.play 			= document.querySelectorAll('.audio-player__play')
			this.rewind 		= document.querySelectorAll('.audio-player__skip-backward')
			this.forward 		= document.querySelectorAll('.audio-player__skip-forward')
			this.speedBtn		= document.querySelectorAll('.audio-player__speed')
			this.volumeRng	= document.querySelectorAll('.audio-player__volume__range-input')
			this.volumeBtn	= document.querySelectorAll('.audio-player__volume__button')
			this.seek 			= document.querySelectorAll('.audio-player__seek')
			this.played 		= document.querySelectorAll('.audio-player__time-played')
			this.duration 	= document.querySelectorAll('.audio-player__time-duration')
			this.durDos			= document.querySelectorAll('.audio-player__message__length')
		},

		setInitialState() {
			this.active 	= false
			this.playing 	= false
			this.muted 		= false
			this.playRate	= 1
			this.volume		= 100

			if (this.audio.readyState > 0) {
				this.setInitialView()
			} else {
				this.audio.addEventListener('loadedmetadata', () => this.setInitialView())
			}
		},

		setInitialView() {
			this.seek.forEach(seek => seek.max = Math.floor(this.audio.duration))
			this.duration.forEach(duration => duration.textContent = this.calculateTime(this.audio.duration))
			this.durDos.forEach(duration => duration.textContent = this.calculateMinutes(this.audio.duration))
		},

		addEventListeners() {
			this.audio.addEventListener('progress', () => this.displayBuffered())
			this.play.forEach(play => play.addEventListener('click', () => this.playing ? this.onPause() : this.onPlay()))
			this.rewind.forEach(rewind => rewind.addEventListener('click', () => this.skipBack()))
			this.forward.forEach(forward => forward.addEventListener('click', () => this.skipForward()))
			this.speedBtn.forEach(speedBtn => speedBtn.addEventListener('click', () => this.togglePlaybackRate()))
			this.volumeRng.forEach(volumeRng => volumeRng.addEventListener('input', (e) => this.adjustVolume(e)))
			this.volumeBtn.forEach(volumeBtn => volumeBtn.addEventListener('click', () => this.toggleMute()))
			this.seek.forEach(seek => seek.addEventListener('input', (e) => this.onSliderInput(e)))
		},

		onPlay() {
			if (!this.active) {
				this.active = true
				this.player.forEach(player => player.dataset.active = 'true')
				this.displayBuffered()
			}

			this.audio.play()
			requestAnimationFrame(() => this.whilePlaying())
			this.playing = true
			this.player.forEach(player => player.dataset.play = 'play')
			this.eventLog( 'play' ) 
		},

		onPause() {
			this.audio.pause()
			cancelAnimationFrame(this.raf)
			this.playing = false
			this.player.forEach(player => player.dataset.play = 'pause')
			this.eventLog( 'pause' ) 
		},

		skipBack(offset = 15) {
			this.audio.currentTime -= offset
			this.eventLog( 'skip-back' ) 
		},

		skipForward(offset = 15) {
			this.audio.currentTime += offset
			if (this.audio.currentTime === this.audio.duration) {
				this.reset()
			}
			this.eventLog( 'skip-forward' ) 
		},

		togglePlaybackRate() {
			switch (this.playRate) {
				case 1:
					this.playRate = 1.5
					break
				case 1.5:
					this.playRate = 2
					break
				case 2:
					this.playRate = .75
					break
				case .75:
					this.playRate = 1
					break
			}
			this.audio.playbackRate = this.playRate
			this.speedBtn.forEach(speedBtn => speedBtn.innerText = `${this.playRate}x`)
			this.eventLog( 'adjust-playback' ) 
		},

		adjustVolume(e) {
			this.volume = parseInt(e.target.value)
			this.audio.volume = this.volume / 100
			this.player.forEach(player => player.style.setProperty('--volume', `${this.volume}%`))

			if (this.volume === 0) {
				this.mute()
			} else if (this.muted) {
				this.unmute()
			}
		},

		toggleMute() {
			if (this.muted === false) {
				this.mute()
				this.player.forEach(player => player.style.setProperty('--volume', '0%'))
			} else {
				this.unmute()
				this.player.forEach(player => player.style.setProperty('--volume', `${this.volume}%`))
			}
		},

		mute() {
			this.audio.muted = true
			this.muted = true
			this.player.forEach(player => player.dataset.volume = 'off')
			this.eventLog( 'mute' ) 
		},

		unmute() {
			this.audio.muted = false
			this.muted = false
			this.player.forEach(player => player.dataset.volume = 'on')
			this.eventLog( 'unmute' ) 
		},

		onSliderInput(e) {
			this.audio.currentTime = e.currentTarget.value
			this.updateDisplay()
			if (this.audio.currentTime === Math.floor(this.audio.duration)) {
				this.reset()
			}
		},

		whilePlaying() {
			this.seek.forEach(seek => seek.value = Math.floor(this.audio.currentTime))
			this.updateDisplay()
			this.raf = requestAnimationFrame(() => this.whilePlaying())
		},

		reset() {
			this.active = false
			this.player.forEach(player => player.dataset.active = 'false')

			this.audio.currentTime = 0
			this.seek.forEach(seek => seek.value = 0)
			this.updateDisplay()
			this.onPause()
		},

		updateDisplay() {
			this.displayTime()
			this.displayProgress()
		},

		displayTime() {
			this.played.forEach(played => played.textContent = this.calculateTime(this.audio.currentTime))
		},

		displayProgress() {
			const percent = this.seek[0].value / this.seek[0].max * 100
			this.player.forEach(player => {
				player.style.setProperty('--played', `${percent}%`)
				if (percent <= 50) {
					player.style.setProperty('--progressLeft', `${percent * 2 / 100 * 180}deg`)
					player.style.setProperty('--progressRight', '0deg')
				} else {
					player.style.setProperty('--progressLeft', '180deg')
					player.style.setProperty('--progressRight', `${(percent - 50) * 2 / 100 * 180}deg`)
				}
			})
		},

		displayBuffered() {
			if (this.audio.buffered.length > 0) {
				const bufferedAmount = Math.floor(this.audio.buffered.end(this.audio.buffered.length - 1))
				this.player.forEach(player => player.style.setProperty('--buffered', `${bufferedAmount / this.seek[0].max * 100}%`))
			}
		},

		calculateTime(secs) {
			const minutes = Math.floor(secs / 60)
			const seconds = Math.floor(secs % 60)
			const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`

			return `${minutes}:${returnedSeconds}`
		},

		calculateMinutes(secs) {
			let minutes = Math.floor(secs / 60)
			let seconds = Math.floor(secs % 60)

			if (seconds > 30 || minutes < 1) minutes++

			return `${minutes} ${minutes > 1 ? this.text.minutes : this.text.minute}`
		},

		playerMarkup(primaryPlayer) {
			const audio = primaryPlayer ? this.setAudioTag() : ''
			return `
				<div class="audio-player" data-play="pause" data-volume="on" data-active="false">
					${audio}
					<button class="audio-player__play audio-player__icon audio-player__icon--large" aria-label="play/pause this article">
						<svg id="play-icon"><use xlink:href="#play"></use></svg>
						<svg id="pause-icon"><use xlink:href="#pause"></use></svg>
					</button>
					<div class="audio-player__message">
						<h5>${this.text.listen}</h5>
						<span class="audio-player__message__length meta"></span>
					</div>
					<div class="audio-player__controls">
						<div class="audio-player__playback">
							<div class="audio-player__skip">
								<button class="audio-player__skip-backward audio-player__icon audio-player__icon--small" aria-label="skip backward">
									<svg><use xlink:href="#skip-backward"></use></svg>
								</button>
								<button class="audio-player__skip-forward audio-player__icon audio-player__icon--small" aria-label="skip forward">
									<svg><use xlink:href="#skip-forward"></use></svg>
								</button>
							</div>
						</div>
						<input class="audio-player__seek" type="range" max="100" value="0" aria-label="seek">
						<div class="audio-player__time meta">
							<span class="audio-player__time-played">0:00</span><span class="audio-player__time-slash">/</span><span class="audio-player__time-duration">0:00</span>
						</div>
						<div class="audio-player__volume">
							<div class="audio-player__volume__range">
								<input class="audio-player__volume__range-input" type="range" max="100" value="100" aria-label="adjust volume">
							</div>
							<button class="audio-player__volume__button audio-player__icon audio-player__icon--small" aria-label="mute/unmute">
								<svg id="unmuted-icon"><use xlink:href="#unmuted"></use></svg>
								<svg id="muted-icon"><use xlink:href="#muted"></use></svg>
							</button>
						</div>
						<button class="audio-player__speed meta" aria-label="toggle playback speed">1x</button>
					</div>
				</div>
			`
		},

		mobileStickyPlayerMarkup() {
			return `
				<div class="audio-player audio-player--mobile" data-play="play" data-active="false">
					<div class="progress-circle__inner">
						<button class="audio-player__play audio-player__icon audio-player__icon--large" aria-label="play/pause this article">
							<svg id="play-icon"><use xlink:href="#play"></use></svg>
							<svg id="pause-icon"><use xlink:href="#pause"></use></svg>
						</button>
					</div>
					<div class="progress-circle__outer">
						<div class="progress-circle__bar progress-circle__bar--left"><div class="progress-circle__progress"></div></div>
						<div class="progress-circle__bar progress-circle__bar--right"><div class="progress-circle__progress"></div></div>
					</div>
				</div>
			`
		},

		setAudioTag() {
			let audioTag = ''
			if (typeof this.source === 'string') {
				audioTag = `
					<audio id="audio-player" src="${this.source}" preload="metadata"></audio>
				`
			} else if (Array.isArray(this.source)) {
				let srcs = ''
				this.source.forEach(src => {
					for (const type in src) {
						srcs += `<source src="${src[type]}" type="audio/${type}">`
					}
				})
				audioTag =	`<audio id="audio-player" preload="metadata">${srcs}</audio>`
			}
			return audioTag
		},

		recircObserver() {
			// TO DO: If/when this is formalized within the CMS, incorporate this within reading header logic
			if (window.matchMedia('(min-width: 992px)').matches) {
				const recirc = document.querySelector('.footer-recirc')
				if (recirc) {
					const self = this
					// hide the desktop downpage player when recirc comes into view
					const setRecircClass = function() {
						const recircInView = recirc.getBoundingClientRect().top <= window.innerHeight
						if (recircInView) {
							document.body.classList.add('recirc-in-view')
							window.setTimeout(self.onPause.bind(self), 150)
						} else {
							document.body.classList.remove('recirc-in-view')
						}
					}
					window.addEventListener('scroll', () => throttle(setRecircClass, 100), { capture: true, passive: true })
				}
			}
		},

		mediaSessionSetup() {
			if ('mediaSession' in navigator) {
				// metadata
				let [title, authors, artwork] = this.mediaSessionMetadata()
				navigator.mediaSession.metadata = new MediaMetadata({
					title: title,
					artist: authors,
					album: 'Rest of World',
					artwork: artwork
				})

				// event listeners
				navigator.mediaSession.setActionHandler('play', () => this.onPlay())
				navigator.mediaSession.setActionHandler('pause', () => this.onPause())
				navigator.mediaSession.setActionHandler('stop', () => this.reset())
				navigator.mediaSession.setActionHandler('seekbackward', (details) => this.skipBack(details.seekOffset))
				navigator.mediaSession.setActionHandler('seekforward', (details) => this.skipForward(details.seekOffset))
				navigator.mediaSession.setActionHandler('seekto', (details) => {
					if (details.fastSeek && 'fastSeek' in audio) {
						this.audio.fastSeek(details.seekTime)
					} else {
						audio.currentTime = details.seekTime
					}
				})
			}
		},

		mediaSessionMetadata() {
			let title = '', authors = '', artwork = []

			const hed = document.querySelector('.post-header__text__title')
			const byline = document.querySelector('.post-subheader__byline')
			const image = document.querySelector('.post-header__image img')

			if (hed) {
				title = hed.innerText
			}

			if (byline) {
				authors = byline.textContent.trim().replace('By ', '')
			}

			if (image) {
				const src = image.src.match(/(\/wp-content\/uploads\/[\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}.(jpg|jpeg|png)/)
				if (src) {
					const path = src[1]
					const ext = src[2]
					artwork = [
						{ src: `${path}-160x160.${ext}`, sizes: '160x160', type: `image/${ext}` },
						{ src: `${path}-320x320.${ext}`, sizes: '320x320', type: `image/${ext}` },
						{ src: `${path}-640x640.${ext}`, sizes: '640x640', type: `image/${ext}` },
						{ src: `${path}-900x900.${ext}`, sizes: '900x900', type: `image/${ext}` },
					]
				}
			}

			return [title, authors, artwork]
		},

		eventLog( eventAction ) {
			if (window.ga) {
				window.ga('send', 'event', 'Audio-Player', eventAction, location.pathname )
			}
		}
	}

	AudioPlayer.init()
}())
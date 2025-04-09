(function () {
	const SkypeMemorial = {
		init() {
			document.body.className += ' skype-memorial shadow-ban'

			this.groupContent()
			this.initAudioPlayers()
			this.addObservers()
		},

		groupContent() {
			this.groupIntro()
			this.groupBody()
		},

		groupIntro() {
			const contentDivider = document.querySelector('.post-content > hr, .post-content > .chapter_break')
			if (contentDivider) {

				// stairway to heaven image

				const stairwayImgPath = `${_row.fastlyCDN}/projects/2025/skype-memorial/assets/heavenly-bg.webp`
				const stairwayToHeaven = document.createElement('figure')
				stairwayToHeaven.className = 'skype-memorial__heaven image'
				stairwayToHeaven.innerHTML = `<img srcset="${stairwayImgPath}?width=1400&dpr=1 2800w, ${stairwayImgPath}?width=900&dpr=1 1800w, ${stairwayImgPath}?width=400&dpr=1 800w" src="${stairwayImgPath}?width=400&dpr=1" sizes="100vw" alt=""/>`

				// cloud image

				const cloudImgPath = `${_row.fastlyCDN}/projects/2025/skype-memorial/assets/cloud-border.webp`
				const cloudTransition = document.createElement('figure')
				cloudTransition.className = 'skype-memorial__cloud image image--landscape image--fullwidth'
				cloudTransition.innerHTML = `<img srcset="${cloudImgPath}?width=1400&dpr=2 2800w, ${cloudImgPath}?width=900&dpr=2 1800w, ${cloudImgPath}?width=400&dpr=2 800w" src="${cloudImgPath}?width=400&dpr=2" sizes="100vw" alt=""/>`

				// create containers for intro & content

				const introContainer = document.createElement('div')
				introContainer.className = 'skype-memorial__intro'

				const contentContainer = document.createElement('div')
				contentContainer.className = 'skype-memorial__content'

				// move elements into intro/content containers

				const headerContent = document.querySelectorAll('.post-header, .post-subheader, .post-image-credit')
				headerContent.forEach(el => introContainer.appendChild(el))

				let introContent = true
				const articleContent = document.querySelectorAll('.post-content > *')
				for (const el of articleContent) {
					if (introContent) {
						if (el === contentDivider) {
							introContent = false
							el.parentElement.removeChild(el)
						} else {
							introContainer.appendChild(el)
						}
					} else {
						contentContainer.appendChild(el)
					}
				}

				// insert containers & images into DOM

				const articleContainer = document.querySelector('.post')
				articleContainer.insertAdjacentElement('afterbegin', introContainer)
				introContainer.insertAdjacentElement('afterbegin', stairwayToHeaven)
				introContainer.insertAdjacentElement('afterend', contentContainer)
				contentContainer.insertAdjacentElement('afterbegin', cloudTransition)

				// show content once header background is ready
				const heavenBG = document.querySelector('.skype-memorial__heaven img')
				if (heavenBG.complete) {
					document.body.classList.add('skype-ready')
				} else {
					heavenBG.addEventListener('load', () => {
						document.body.classList.add('skype-ready')
					})
				}
			}
		},

		groupBody() {
			let group, headerGroup

			const els = document.querySelectorAll('.skype-memorial__content > *:not(.skype-memorial__cloud)')
			els.forEach(el => {
				if (el.tagName === 'P') {
					el.classList.add('skype-memorial__factoid')
				} else if (el.classList.contains('video-candy')) {
					el.classList.add('skype-memorial__video')
				} else {
					if (el.tagName === 'H2') {
						el.classList.add('skype-memorial__story-header__name')

						group = document.createElement('div')
						group.className = 'skype-memorial__story'
						el.insertAdjacentElement('beforebegin', group)

						headerGroup = document.createElement('div')
						headerGroup.className = 'skype-memorial__story-header'
						headerGroup.appendChild(el)
						group.appendChild(headerGroup)
					} else if (el.tagName === 'H5' && headerGroup) {
						el.classList.add('skype-memorial__story-header__meta')
						headerGroup.appendChild(el)
					} else {
						el.className = 'skype-memorial__story-content'
						if (!group) {
							group = document.createElement('div')
							group.className = 'skype-memorial__story'
							el.insertAdjacentElement('beforebegin', group)
						}
						group.appendChild(el)
					}
				}
			})
		},

		addObservers() {
			this.addPopInVideoObserver()
		},

		addPopInVideoObserver() {
			const videos = document.querySelectorAll('.video-candy')
			const popin = (entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const el = entry.target
						el.classList.add('pop-in')
						observer.unobserve(el)
					}
				})
			}
			const observer = new IntersectionObserver(entries => popin(entries), { threshold: 1, rootMargin: '0px 50%' })
			videos.forEach(v => observer.observe(v))
		},

		/**
		 * AUDIO
		 */

		initAudioPlayers() {
			const players = document.querySelectorAll('figure.audio')
			players.forEach(player => new AudioPlayer(player))
		},
	}

	class AudioPlayer {
		constructor(player) {
			this.container = player

			this.insertNewPlayer()
			this.saveSelectors()
			this.getAudioDuration()
			this.addPlaybackEventListeners()
		}

		insertNewPlayer() {
			const audio = this.container.querySelector('audio')
			const figcaption = this.container.querySelector('figcaption')
			const caption = figcaption ? figcaption.innerText : 'Listen to the memory'
			const src = audio.dataset.src ? audio.dataset.src : audio.src
			this.container.innerHTML = `
				<div class="skype-memorial__audio">
					<div class="skype-player" data-play="pause" data-volume="on" data-active="false">
						<audio class="skype-player__track" preload="metadata" src="${src}"></audio>
						<div class="skype-player__intro">
							<button class="skype-player__cta">
								<div class="skype-player__cta__icon skype-player__icon skype-player__icon--large">
									<svg id="play-icon" class="play-icon"><use xlink:href="#play"></use></svg>
								</div>
								<div class="skype-player__cta__msg">
									<span class="skype-player__cta__msg-text">${caption}</span>
								</div>
							</button>
						</div>
						<div class="skype-player__controls">
							<button class="skype-player__play skype-player__icon skype-player__icon--large" aria-label="Play/pause">
								<svg id="play-icon" class="play-icon"><use xlink:href="#play"></use></svg>
								<svg id="pause-icon"><use xlink:href="#pause"></use></svg>
							</button>
							<input class="skype-player__seek" type="range" max="100" value="0" aria-label="seek">
							<div class="skype-player__time meta">
								<span class="skype-player__time-played">0:00</span><span class="skype-player__time-slash">/</span><span class="skype-player__time-duration">0:00</span>
							</div>
						</div>
					</div>
				</div>
			`
			this.container.classList.remove('unloaded')
		}

		saveSelectors() {
			this.audio  = this.container.querySelector('audio')
			this.player = this.container.querySelector('.skype-player')
			this.cta    = this.container.querySelector('.skype-player__cta')
			this.play   = this.container.querySelector('.skype-player__play')
			this.seek   = this.container.querySelector('.skype-player__seek')
			this.played = this.container.querySelector('.skype-player__time-played')
		}

		getAudioDuration() {
			const durationEl = this.container.querySelector('.skype-player__time-duration')
			if (this.audio.readyState >= 1) {
				durationEl.textContent = this.calculateTime(this.audio.duration)
				this.configureSeekBar()
			} else {
				this.audio.addEventListener('loadedmetadata', () => {
					durationEl.textContent = this.calculateTime(this.audio.duration)
					this.configureSeekBar()
				})
			}
		}

		configureSeekBar() {
			this.seek.max = Math.floor(this.audio.duration)
			this.seek.step = 0.1
		}

		addPlaybackEventListeners() {
			this.cta.addEventListener('click', () => this.initialize())
			this.play.addEventListener('click', () => this.playing ? this.onPause() : this.onPlay())
			this.seek.addEventListener('input', (e) => this.onSliderInput(e.currentTarget.value))
			this.audio.addEventListener('progress', () => this.displayBuffered())
			this.audio.addEventListener('ended', () => this.reset())
		}

		initialize() {
			this.active = true
			this.player.dataset.active = 'true'
			this.onPlay()
		}

		onPlay() {
			this.audio.play()
			requestAnimationFrame(() => this.whilePlaying())
			this.playing = true
			this.player.dataset.play = 'play'

			if (this.audio.readyState > 0) {
				this.eventLog( 'audio_play' )
			} else {
				this.audio.addEventListener('loadedmetadata', () => this.eventLog( 'audio_play' ))
			}
		}

		onPause() {
			this.audio.pause()
			cancelAnimationFrame(this.raf)
			this.playing = false
			this.player.dataset.play = 'pause'
		}

		onSliderInput(seekTime) {
			const audioPaused = this.audio.paused

			if (seekTime < Math.floor(this.audio.duration)) {
				this.audio.currentTime = seekTime
				if (!audioPaused) {
					this.audio.play()
				}
			} else {
				this.reset()
				return
			}

			this.updateDisplay()
		}

		whilePlaying() {
			this.updateDisplay()
			this.displayBuffered()
			this.raf = requestAnimationFrame(() => this.whilePlaying())
		}

		updateDisplay() {
			this.displayTime()
			this.displayProgress()
		}

		displayTime() {
			this.played.textContent = this.calculateTime(this.audio.currentTime)
		}

		displayProgress() {
			this.seek.value = this.audio.currentTime
			const percent = this.audio.currentTime / this.audio.duration * 100
			this.player.style.setProperty('--played', `${percent}%`)
		}

		displayBuffered() {
			if (this.audio.buffered.length === 0) {
				return
			}
			const bufferedTime = Math.ceil(this.audio.buffered.end(this.audio.buffered.length - 1))
			this.player.style.setProperty('--buffered', `${bufferedTime / this.audio.duration * 100}%`)
		}

		calculateTime(secs) {
			const minutes = Math.floor(secs / 60)
			const seconds = Math.floor(secs % 60)
			const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`

			return `${minutes}:${returnedSeconds}`
		}

		reset() {
			this.active = false
			this.onPause()
			this.audio.currentTime = 0
			this.seek.value = 0
			this.player.dataset.active = 'false'
			this.updateDisplay()
		}

		eventLog( eventName, addtlParams = {} ) {
			// const params = Object.assign({
			// 	audio_title: this.data.title,
			// 	audio_duration: Math.floor(this.audio.duration),
			// 	audio_url: this.audio.src
			// }, addtlParams)
			// gtag('event', eventName, params)
		}
	}

	if (document.readyState !== 'loading') {
		SkypeMemorial.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => SkypeMemorial.init())
	}
}())
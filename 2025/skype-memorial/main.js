import avatars from './avatars.js'
import emoji from './emoji.js'
import social from '../../shared/social'
import loadScript from '../../shared/utils/load-script'

(function () {

	const phoneSVG = '<svg id="phone-icon" class="phone-icon" viewBox="0 0 32 27"><path xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" d="M0.74425 7.00772C0.0795684 5.77192 0.785537 4.42214 1.80017 3.11608C5.58717 -1.62909 6.3882 0.23655 8.02038 2.05873C11.9781 6.47651 11.3002 4.81386 10.1211 9.17245C9.70669 10.7031 13.3433 13.7058 14.8504 14.9166C16.3643 16.1185 20.0979 19.0026 21.5266 18.2825C25.5948 16.2313 23.8075 15.925 29.0093 18.8223C31.1545 20.0176 33.1692 20.401 29.2636 25.0518C28.1829 26.3047 26.9941 27.2694 25.6316 26.8855C16.989 24.0858 5.325 14.7694 0.74425 7.00772Z"/></svg>'

	/********************* ARTICLE *********************/

	const SkypeMemorial = {
		reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,

		init() {
			document.body.classList.add('skype-memorial', 'shadow-ban')
			if (this.reduceMotion) {
				document.body.classList.add('reduce-motion')
			}

			this.groupContent()
			this.initAudioPlayers()
			this.initVideos()
			this.addObservers()
		},

		groupContent() {
			this.createSections()
			this.modifyIntro()
			this.groupBody()
			this.modifyOutro()
		},

		createSections() {
			const contentDividers = Array.from(document.querySelectorAll('.post-content > hr, .post-content > .chapter_break'))
			if (contentDividers) {

				// create containers

				const introContainer = document.createElement('div')
				introContainer.className = 'skype-memorial__intro'

				const contentContainer = document.createElement('div')
				contentContainer.className = 'skype-memorial__content'

				const storiesContainer = document.createElement('div')
				storiesContainer.className = 'skype-memorial__stories'

				const outroContainer = document.createElement('div')
				outroContainer.className = 'skype-memorial__outro'

				// move elements into intro/content containers

				const headerContent = document.querySelectorAll('.post-header, .post-subheader, .post-image-credit')
				headerContent.forEach(el => introContainer.appendChild(el))

				let introContent = true, outroContent = false
				const articleContent = document.querySelectorAll('.post-content > *')
				for (const el of articleContent) {
					if (introContent) {
						if (el === contentDividers[0]) {
							introContent = false
							el.parentElement.removeChild(el)
						} else {
							introContainer.appendChild(el)
						}
					} else if (!outroContent) {
						if (contentDividers.includes(el)) {
							outroContent = true
							el.parentElement.removeChild(el)
						} else {
							storiesContainer.appendChild(el)
						}
					} else {
						outroContainer.appendChild(el)
					}
				}

				// insert into DOM

				const articleContainer = document.querySelector('.post')
				articleContainer.insertAdjacentElement('afterbegin', introContainer)
				introContainer.insertAdjacentElement('afterend', contentContainer)
				contentContainer.insertAdjacentElement('beforeend', storiesContainer)
				contentContainer.insertAdjacentElement('afterend', outroContainer)
			}
		},

		modifyIntro() {
			const introContainer = document.querySelector('.skype-memorial__intro')
			const contentContainer = document.querySelector('.skype-memorial__content')

			// hed

			const hed = document.querySelector('.post-header__text__title')
			const logoSVGPath = '/wp-content/projects/2025/skype-memorial/assets/skype-blue.svg'
			const hedHTML = `
				<span>${hed.innerText.replace(' Skype', '')}</span>
				<img class="float" src="${logoSVGPath}" alt="Skype"/>
				<span>2003-2025</span>
			`
			hed.innerHTML = hedHTML

			// stairway to heaven image

			const stairwayImgPath = `${_row.fastlyCDN}/projects/2025/skype-memorial/assets/heavenly-bg.webp`
			const stairwayToHeaven = document.createElement('figure')
			stairwayToHeaven.className = 'skype-memorial__heaven image'
			stairwayToHeaven.innerHTML = `<img srcset="${stairwayImgPath}?width=1400&dpr=1 2800w, ${stairwayImgPath}?width=900&dpr=1 1800w, ${stairwayImgPath}?width=400&dpr=1 800w" src="${stairwayImgPath}?width=400&dpr=1" sizes="100vw" alt=""/>`

			// cloud image

			const cloudImgPath = '/wp-content/projects/2025/skype-memorial/assets/cloud-border-v2.svg'
			const cloudTransition = document.createElement('figure')
			cloudTransition.className = 'skype-memorial__cloud image image--landscape image--fullwidth'
			cloudTransition.innerHTML = `<img src="${cloudImgPath}" sizes="100vw" alt=""/>`

			introContainer.insertAdjacentElement('afterbegin', stairwayToHeaven)
			contentContainer.insertAdjacentElement('afterbegin', cloudTransition)

			// intro emojis

			this.addIntroEmoji(introContainer)

			// show content once header background is ready

			const heavenBG = document.querySelector('.skype-memorial__heaven img')
			if (heavenBG.complete) {
				document.body.classList.add('skype-ready')
			} else {
				heavenBG.addEventListener('load', () => {
					document.body.classList.add('skype-ready')
				})
			}
		},

		addIntroEmoji(introContainer) {
			const imgPath = this.reduceMotion ? '.webp' : '.png';

			function escapeEmoji(str) {
				return [...str].map(c => `\\u{${c.codePointAt(0).toString(16)}}`).join('');
			}

			const sortedEmoji = [...emoji].sort((a, b) => b.char.length - a.char.length);

			const emojiMap = Object.fromEntries(sortedEmoji.map(e => [e.char, e.name]));
			const emojiRegex = new RegExp(
				sortedEmoji.map(e => escapeEmoji(e.char)).join('|'),
				'gu'
			);

			const introParagraphs = introContainer.querySelectorAll('p')
			introParagraphs.forEach(p => {
				p.innerHTML = p.innerHTML.replace(emojiRegex, match => {
					const name = emojiMap[match];
					const imageName = 'Emoticon_' + name;
					const path = `/wp-content/projects/2025/skype-memorial/assets/emoji/${imageName}${imgPath}`;
					return `<img class="emoji" src="${path}" alt="${match}">`;
				})
			})
		},

		groupBody() {
			let group, headerGroup

			const els = document.querySelectorAll('.skype-memorial__stories > *')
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
						this.insertAvatars(headerGroup, el)
					} else if (el.tagName === 'H5' && headerGroup) {
						el.classList.add('skype-memorial__story-header__meta')
						headerGroup.appendChild(el)
					} else {
						el.className = 'skype-memorial__story-content'
						this.tweakPullquoteStyle(el)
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

		insertAvatars(headerGroup, name) {
			const imgPath = this.getAvatarPath(name.id)
			const avatarHTML = `
				<div class="skype-memorial__avatar-container">
					<figure class="skype-memorial__avatar">
						<div class="avatar-block">
							<div class="avatar-icon">${phoneSVG}</div>
							<div class="avatar-image">
								<img src="${imgPath}" alt="${name.innerText}'s profile picture" loading="lazy" />
							</div>
						</div>
					</figure>
				</div>
			`

			headerGroup.insertAdjacentHTML('beforebegin', avatarHTML)
		},

		initVideos() {
			this.videoCalls = []
			const videoiframes = document.querySelectorAll('.video-candy iframe')
			loadScript('vimeo/player.min.js', () => this.addVideoCallScreen(videoiframes))
		},

		tweakPullquoteStyle(storyEl) {
			const pullquotes = storyEl.querySelectorAll('.pullquote.quote-treatment')
			pullquotes.forEach(pq => {
				const text = pq.querySelector('.highlight')
				text.innerText = `“${text.innerText}”`
			})
		},

		modifyOutro() {
			const outro = document.querySelector('.skype-memorial__outro')
			const brokenHeartHTML = `
				<figure class="skype-memorial__outro-img">
					<img src="/wp-content/projects/2025/skype-memorial/assets/emoji/Emoticon_BrokenHeart.png" alt="Animated skype emoji of a broken heart" loading="lazy"/>
				</figure>
			`
			outro.insertAdjacentHTML('afterbegin', brokenHeartHTML)
			this.addShareTools()
		},

		addShareTools() {
			const outro = document.querySelector('.skype-memorial__outro')
			if (outro) {
				const hed = 'When the world connected on Skype'
				const link = location.href + '?utm-source=sharing'
				const linkEncoded = encodeURIComponent(link)

				let socialLinks = ''
				social.forEach(platform => {
					let link = platform.link
					link = link.replace(/_HEAD_/g, hed)
					link = link.replace(/_LINK_/g, link)
					link = link.replace(/_ENCODEDLINK_/g, linkEncoded)

					socialLinks += `
						<a class="share-btns__btn share-icon share-icon--${platform.medium}" href="${link}" title="Share on ${platform.medium}" data-platform="${platform.medium}" target="_blank" rel="noopener noreferrer">
							<svg><use xlink:href="#${platform.medium}"></use></svg>
						</a>
					`
				})

				const socialHTML = `
					<div class="skype-memorial__outro-social">
						${socialLinks}
					</div>
				`
				outro.insertAdjacentHTML('beforeend', socialHTML)

				if (window.Sharing) {
					Sharing.customize(content)
				} else {
					window.addEventListener('sharingReady', () => Sharing.customize())
				}
			}
		},

		addObservers() {
			this.addAvatarObserver()
			this.addPopInVideoObserver()
			this.animationsOOVObservers()
		},

		addAvatarObserver() {
			const avatars = document.querySelectorAll('.skype-memorial__avatar')
			if (!this.reduceMotion) {
				const calling = (entries) => {
					entries.forEach((entry) => {
						const el = entry.target
						if (entry.isIntersecting) {
							avatars.forEach(a => {
								const image = a.querySelector('.avatar-image')
								el === a ? image.classList.add('popout') : image.classList.remove('popout')
							})
						} else {
							const image = el.querySelector('.avatar-image')
							image.classList.remove('popout')
						}
					})
				}
				const rootMargin = innerWidth < 768 ? '0px 0px -40% 0px' : '0px 0px -50% 0px'
				const observer = new IntersectionObserver(entries => calling(entries), { threshold: 0.1, rootMargin })
				avatars.forEach(a => observer.observe(a))
			} else {
				avatars.forEach(a => {
					const image = a.querySelector('.avatar-image')
					image.classList.add('popout')
				})
			}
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

		animationsOOVObservers() {
			if (!this.reduceMotion) {
				// pause all animations when tab is not visible
				document.addEventListener('visibilitychange', function () {
					document.hidden ? document.body.classList.add('reduce-motion') : document.body.classList.remove('reduce-motion')
				})

				// pause header animation when scrolled out of view
				const headerLogo = document.querySelector('.post-header__text__title img')
				const animate = (entries) => {
					const entry = entries[0]
					entry.isIntersecting ? headerLogo.classList.add('float') : headerLogo.classList.remove('float')
				}
				const observer = new IntersectionObserver(entries => animate(entries), { threshold: .01, rootMargin: '10%' })
				observer.observe(headerLogo)
			}
		},

		addVideoCallScreen(videos) {
			if (window.Vimeo && Vimeo.Player) {
				videos.forEach(iframe => {
					const videoCandy = iframe.closest('.video-candy')
					videoCandy.classList.add('calling')
					const callerId = videoCandy.querySelector('figcaption .figcaption__caption').innerText.trim()
					iframe.setAttribute('alt', `Video of ${callerId}`)
					const profilePicId = callerId.trim().toLowerCase().replace(/\s+/g, '-');
					const imgPath = this.getAvatarPath(profilePicId)

					const markup = `
						<div class="incoming-call">
							<div class="incoming-call__header"><p>Incoming call</p></div>
							<div class="incoming-call__image"><img src="${imgPath}" alt="${callerId}'s profile picture" loading="lazy"></div>
							<h3>${callerId}</h3>
							<div class="buttons__container"><div class="end-call btn">${phoneSVG}</div><div class="pickup-call btn">${phoneSVG}</div></div>
						</div>
					`

					videoCandy.insertAdjacentHTML('beforeend', markup)
					const imgWrapper  = videoCandy.querySelector('.image__wrapper')
					imgWrapper.insertAdjacentHTML('beforeend', `<div class="hangup">${phoneSVG}</div>`)
					imgWrapper.insertAdjacentHTML('afterbegin', '<div class="logo"></div>')
					if (iframe.src)	{
						this.initVimeoObject(videoCandy)
					}

					const observer = new MutationObserver(mutations => {
						mutations.forEach(mutationRecord => {
							const iframe = mutationRecord.target
							if (iframe.src && iframe.src.indexOf('vimeo') > -1) {
								const videoCandy = iframe.closest('.video-candy')
								this.initVimeoObject(videoCandy)
							}
						})
					})
					observer.observe(iframe, { attributes : true, attributeFilter : ['src'] })
				})
			}
		},

		initVimeoObject(videoCandy) {
			const iframe = videoCandy.querySelector('iframe')
			const playBtn = videoCandy.querySelector('.pickup-call')
			const hangupBtn = videoCandy.querySelector('.hangup')

			let player = new Vimeo.Player(iframe)
			player.setLoop(false)

			let playerReady = false
			player.ready().then(() => { playerReady = true })
			this.videoCalls.push({ player, iframe, playerReady })

			player.on('ended', () => {
				player.setCurrentTime(0)
				player.pause()
				videoCandy.classList.add('calling')
			})

			hangupBtn.addEventListener('click', () => {
				player.setCurrentTime(0)
				player.pause()
				videoCandy.classList.add('calling')
			})

			playBtn.addEventListener('click', () => {
				videoCandy.classList.remove('calling')
				const video = this.videoCalls.find(v => v.iframe === iframe)
				if (video.playerReady) {
					video.player.play()
				} else {
					video.player.ready().then(() => {
						video.playerReady = true
						video.player.play()
					})
				}
			})
		},

		getAvatarPath(id) {
			let imgPath = `${_row.fastlyCDN}/themes/orbis/assets/media/fallback-headshot.jpg`
			if (avatars.includes(id)) {
				imgPath = `${_row.fastlyCDN}/projects/2025/skype-memorial/assets/avatars/${id}-421.webp`
			}
			imgPath += '?width=90&dpr=2&crop=1:1'

			return imgPath
		},

		initAudioPlayers() {
			const players = document.querySelectorAll('figure.audio')
			players.forEach(player => new AudioPlayer(player))
		},
	}

	/********************* AUDIO PLAYER *********************/

	class AudioPlayer {
		constructor(player) {
			this.container = player
			this.playing   = false
			this.muted 		 = false
			this.volume		 = 100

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
								<div class="skype-player__cta__icon skype-player__play-btn">
									${phoneSVG}
								</div>
								<div class="skype-player__cta__msg">
									<span class="skype-player__cta__msg-text">${caption}</span>
								</div>
							</button>
						</div>
						<div class="skype-player__controls">
							<button class="skype-player__play skype-player__play-btn" aria-label="Play/pause">
								${phoneSVG}
							</button>
							<div class="skype-player__volume">
								<div class="skype-player__volume__range">
									<input class="skype-player__volume__range-input" type="range" max="100" value="100" aria-label="adjust volume">
								</div>
								<button class="skype-player__volume-btn" aria-label="mute/unmute">
									<svg id="unmuted-icon"><use xlink:href="#volume-unmuted"></use></svg>
									<svg id="muted-icon"><use xlink:href="#volume-muted"></use></svg>
								</button>
							</div>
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
			this.audio     = this.container.querySelector('audio')
			this.player    = this.container.querySelector('.skype-player')
			this.cta       = this.container.querySelector('.skype-player__cta')
			this.play      = this.container.querySelector('.skype-player__play')
			this.seek      = this.container.querySelector('.skype-player__seek')
			this.volumeRng = this.container.querySelector('.skype-player__volume__range-input')
			this.volumeBtn = this.container.querySelector('.skype-player__volume-btn')
			this.played    = this.container.querySelector('.skype-player__time-played')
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
			this.volumeRng.addEventListener('input', (e) => this.adjustVolume(e))
			this.volumeBtn.addEventListener('click', () => {
				// on mobile, you need click to open the volume slider, so we don't want it to toggle mute, too
				window.matchMedia('(hover: hover)').matches ? this.toggleMute() : this.volumeBtn.parentElement.classList.toggle('active')
			})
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

		adjustVolume(e) {
			this.volume = parseInt(e.target.value)
			this.audio.volume = this.volume / 100
			this.player.style.setProperty('--volume', `${this.volume}%`)

			if (this.volume === 0) {
				this.mute()
			} else if (this.muted) {
				this.unmute()
			}
		}

		toggleMute() {
			if (this.muted === false) {
				this.mute()
				this.player.style.setProperty('--volume', '0%')
			} else {
				this.unmute()
				this.player.style.setProperty('--volume', `${this.volume}%`)
			}
		}

		mute() {
			this.audio.muted = true
			this.muted = true
			this.player.dataset.volume = 'off'
		}

		unmute() {
			this.audio.muted = false
			this.muted = false
			this.player.dataset.volume = 'on'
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
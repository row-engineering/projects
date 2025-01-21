// https://restofworld.org/2024/riders-in-the-smog-gig-workers-pollution/

import loadScript from '../../shared/utils/load-script'

(function () {
	const Pollution = {
		init() {
			this.smoggyText()
			this.videoStyling()
			this.embedSizeListener()
		},

		smoggyText() {
			this.saveHeaderVars()
			this.styleHeadline()
			this.blurHeader()
			this.blurHeadings()
			this.blurHeaderOnScroll()
		},

		saveHeaderVars() {
			this.title = document.querySelector('.post-header__text__title')
			this.header = document.querySelector('.post-header__text')
			this.conveyor = document.querySelector('.conveyor')
			if (this.conveyor) {
				this.lastScreen = this.conveyor.querySelector('.conveyor .conveyor-screen:last-child')
				this.conveyorHeight = this.conveyor.clientHeight
			}
		},

		styleHeadline() {
			let words = this.title.innerText.split(' ')
			let lastWord = words.pop()
			this.title.innerHTML = words.join(' ') + ' <span class="highlight">' + lastWord + '</span>'
		},

		blurHeaderOnScroll() {
			window.addEventListener('scroll', () =>  this.blurHeader())
		},

		blurHeader() {
			let bottom = this.lastScreen.getBoundingClientRect().bottom
			if (bottom > 0) {
				let percent = 10 - ((this.lastScreen.getBoundingClientRect().bottom / this.conveyorHeight) * 10)
				this.header.setAttribute('style', `--blur: ${percent}px; --opacity: calc(1 - ${percent}/10);`)
			}

			// fix bug where if user scrolls up too quickly, conveyor isn't fixed
			let conveyor = this.conveyor.getBoundingClientRect()
			if (conveyor.bottom >= window.innerHeight) {
				this.header.classList.add('fixed')
			} else {
				this.header.classList.remove('fixed')
			}
		},

		blurHeadings() {
			let headings = document.querySelectorAll('.post-content h1, .post-content h2, .post-content h3')
			let that = this
			const blurOut = function (entries) {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						function scrollFade() {
							let element = entry.target
							let totalHeight = window.innerHeight
							if (element === that.title) {
								totalHeight = (totalHeight / 2) - that.title.getBoundingClientRect().height
							}

							let percent = 5 - ((element.getBoundingClientRect().y / totalHeight) * 5)
							element.setAttribute('style', `--blur: ${percent}px; --opacity: calc(1 - ${percent}/10);`)
							if (element.getBoundingClientRect().y < 0) {
								window.removeEventListener('scroll', scrollFade);
							}
						}
						window.addEventListener('scroll', scrollFade);
					}
				})
			}

			const headerObserver = new IntersectionObserver((entries) => blurOut(entries), { threshold: [0, .5, 1] })
			headings.forEach((heading) => {
				headerObserver.observe(heading)
			})
		},

		videoStyling() {
			this.videos = {
				orientation: this.getVideoOrientation(),
				containers: this.getVideoContainers()
			}

			this.videos.containers.forEach(contObj => {
				this.insertVideo(contObj)
				this.styleHeading(contObj.el)
			})

			loadScript( 'vimeo/player.min.js', () => this.addPauseAbility() )

			window.addEventListener('debouncedresize', () => this.setVideoOrientation())
		},

		getVideoContainers() {
			return [...document.querySelectorAll('.smog-video')].map(el => {
				return { el }
			})
		},

		insertVideo(contObj) {
			const landscapeVideoClass = contObj.el.className.match(/smog-video-landscape-([\d]+)/)
			if (landscapeVideoClass) {
				contObj.landscapeID = landscapeVideoClass[1]

				const portraitVideoClass = contObj.el.className.match(/smog-video-portrait-([\d]+)/)
				if (portraitVideoClass) {
					contObj.portraitID = portraitVideoClass[1]
				}

				const container = contObj.el.querySelector('.image__container')
				if (container) {
					const videoHTML = '<iframe width="100%" height="100%" scrolling="no" frameborder="0"></iframe>'
					container.insertAdjacentHTML('beforeend', videoHTML)

					contObj.iframe = container.querySelector('iframe')

					if (this.videos.orientation === 'portrait' && contObj.portraitID) {
						contObj.iframe.dataset.src = this.getVimeoURL(contObj.portraitID)
						contObj.el.classList.remove('video-landscape')
						contObj.el.classList.add('video-portrait')
					} else {
						contObj.iframe.dataset.src = this.getVimeoURL(contObj.landscapeID)
						contObj.el.classList.remove('video-portrait')
						contObj.el.classList.add('video-landscape')
					}

				}
			}
		},

		getVimeoURL(vimeoID) {
			return `https://player.vimeo.com/video/${vimeoID}?loop=1&playsinline=1&autoplay=1&autopause=0&background=1`
		},

		getVideoOrientation() {
			return window.matchMedia('(orientation: portrait) and (max-width: 600px)').matches ? 'portrait' : 'landscape'
		},

		setVideoOrientation() {
			const orientation = this.getVideoOrientation()
			if (this.videos.orientation !== orientation) {
				this.videos.containers.forEach(contObj => {
					if (contObj.iframe && contObj.portraitID) {	// if no portrait ID, then it's not responsive anyway so we skip
						let newURL
						if (orientation === 'portrait') {
							newURL = this.getVimeoURL(contObj.portraitID)
							contObj.el.classList.remove('video-landscape')
							contObj.el.classList.add('video-portrait')
						} else {
							newURL = this.getVimeoURL(contObj.landscapeID)
							contObj.el.classList.remove('video-portrait')
							contObj.el.classList.add('video-landscape')
						}

						if (contObj.iframe.src) {
							contObj.iframe.src = newURL
						} else {
							contObj.iframe.dataset.src = newURL
						}
					}
				})
				this.videos.orientation = orientation
			}
		},

		styleHeading(el) {
			const placeTime = el.querySelector('.figcaption__caption strong')
			if (placeTime) {
				const bits = placeTime.innerText.split(', ')
				if (bits.length >= 2) {
					const time = bits.pop()
					const place = bits.join(', ')

					const headingHTML = `
						<h5 class="smog-video__heading">
							<span class="video-place">${place}</span>
							<span class="video-time">${time}</span>
						</h5>
					`
					el.insertAdjacentHTML('beforebegin', headingHTML)

					placeTime.parentElement.removeChild(placeTime)
				}
			}
		},

		addPauseAbility() {
			if (window.Vimeo && Vimeo.Player) {
				this.videos.containers.forEach(contObj => {
					if (contObj.iframe.src)	{
						this.initVimeoObject(contObj)
					}

					const observer = new MutationObserver(mutations => {
						mutations.forEach(mutationRecord => {
							const iframe = mutationRecord.target
							if (iframe.src && iframe.src.indexOf('vimeo') > -1) {
								this.initVimeoObject(contObj)
								if (contObj.pauseBtn) {
									contObj.pauseBtn.dataset.state = 'playing'
								}
							}
						})
					})
					observer.observe(contObj.iframe, { attributes : true, attributeFilter : ['src'] })
				})
			}
		},

		initVimeoObject(contObj) {
			contObj.vimeo = new Vimeo.Player(contObj.iframe)
			// getAutopause only completes the first time the video is loaded on the page
			contObj.vimeo.getAutopause().then(paused => {
				this.addPauseBtn(contObj, paused)
				this.addPauseBtnListener(contObj)
			})
		},

		addPauseBtn(contObj, paused) {
			const container = contObj.el
			const playState = paused ? 'paused' : 'playing'

			const buttonHTML = `
				<button class="smog-video__pause-btn" data-state="${playState}" aria-label="toggle playing video">
					<svg class="play-icon"><use xlink:href="#play"></use></svg>
					<svg class="pause-icon"><use xlink:href="#pause"></use></svg>
				</button>
			`
			container.insertAdjacentHTML('afterbegin', buttonHTML)
			contObj.pauseBtn = container.querySelector('.smog-video__pause-btn')
		},

		addPauseBtnListener(contObj) {
			contObj.pauseBtn.addEventListener('click', () => {
				contObj.vimeo.getPaused().then(paused => {
					if (paused) {
						contObj.vimeo.play()
						contObj.pauseBtn.dataset.state = 'playing'
					} else {
						contObj.vimeo.pause()
						contObj.pauseBtn.dataset.state = 'paused'
					}
				})
			})
		},

		embedSizeListener() {
			const dataEmbeds = document.querySelectorAll('.embed--restofworld')
			window.addEventListener('message', e => {
				if (e.origin === location.origin) {
					dataEmbeds.forEach(embed => {
						const iframe = embed.querySelector('iframe')
						if (iframe && iframe.contentWindow === e.source) {
							if (typeof e.data === 'number') {
								iframe.height = `${e.data}px`
							}
						}
					})
				}
			})
		}
	}

	Pollution.init()
}())
import gsap from '../../vendor/gsap/minified/gsap.min'
import ScrollTrigger from '../../vendor/gsap/minified/ScrollTrigger.min'

class ScrollVideo {
	constructor(conveyor, opts = {}) {
		if (!conveyor) {
			return
		}

		this.id        = Math.random().toString(36).slice(2, 6)
		this.options   = opts
		this.container = false
		this.video     = false

		gsap.registerPlugin(ScrollTrigger)

		this.insertMarkup(conveyor)
		if (this.getElements()) {
			this.initVideoScroll()
		}
	}

	insertMarkup(conveyor) {
		const video = this.getResponsiveVideo(conveyor)
		const videoSrc = video.src ? video.src : video.dataset.src
		const textScreens = conveyor.querySelectorAll('.conveyor-screen__text-container')
		const textScreensHTML = Array.from(textScreens).map(t => {
			let extraClass, screenText
			if (t.innerText.trim().length) {
				extraClass = ''
				screenText = `<div class="scrolly-video__text-wrapper conveyor-screen__text-container">${t.innerText}</div>`
			} else {
				extraClass = 'scrolly-video__text-screen--spaceholder'
				screenText = ''
			}

			return `<div class="scrolly-video__text-screen ${extraClass}">${screenText}</div>`
		}).join('')

		const html = `
			<div class="scrolly-video" data-id="${this.id}">
				<div class="scrolly-video__video">
					<video preload="metadata" muted pause playsinline>
						<source src="${videoSrc}?1" type="video/mp4">
					</video>
				</div>
				<div class="scrolly-video__text">
					${textScreensHTML}
				</div>
			</div>
		`
		conveyor.outerHTML = html
	}

	getResponsiveVideo(conveyor) {
		let responsiveVideo

		const videos = conveyor.querySelectorAll('.conveyor-screen:first-child video')
		if (videos.length === 1) {
			responsiveVideo = videos[0]
		} else {
			responsiveVideo = innerWidth >= innerHeight ? videos[0] : videos[1]
		}

		return responsiveVideo
	}

	getElements() {
		this.container = document.querySelector(`.scrolly-video[data-id="${this.id}"]`)
		if (!this.container) {
			console.warn('No container element found for scroll trigger')
			return false
		}

		this.video = this.container.querySelector('video')
		if (!this.video) {
			console.warn('No video element found for scroll trigger')
			return false
		}

		return true
	}

	initVideoScroll() {
		this.video.addEventListener('loadedmetadata', () => {
			ScrollTrigger.create({
				trigger: this.container,
				start: 'top top',
				end: 'bottom bottom',
				scrub: true, // Smooth scrubbing effect tied to scroll position
				pin: false, // Don't pin the video (assuming it's elsewhere in your layout)
				markers: false, // Set to true for debugging
				onUpdate: self => {
					// Calculate the time in the video based on scroll progress
					// self.progress is a value between 0 and 1 representing scroll progress
					if (this.video.duration) {
						let progress = self.progress
						if (this.options.progressMap) {
							progress = this.interpolateProgress(self.progress)
						}
						this.video.currentTime = (progress * this.video.duration).toFixed(4)
					}
				},
				onEnter: () => {
					// Make sure video is paused when entering to avoid autoplay
					this.video.pause()
					this.container.classList.add('scrolly-video--fixed')
				},
				onLeave: () => {
					// When scrolling past the conveyor, ensure video is at the end
					this.video.currentTime = this.video.duration
					this.container.classList.remove('scrolly-video--fixed')
					this.container.classList.add('scrolly-video--exited')
				},
				onEnterBack: () => {
					// When scrolling back into the conveyor from below
					this.video.pause()
					this.container.classList.remove('scrolly-video--exited')
					this.container.classList.add('scrolly-video--fixed')
				},
				onLeaveBack: () => {
					// When scrolling before the conveyor, ensure video is at the start
					this.video.currentTime = 0
					this.container.classList.remove('scrolly-video--fixed')
				}
			})
		})

		// Preload the video
		this.video.load()
	}

	interpolateProgress(scrollProgress) {
		let progress = scrollProgress

		for (const segment of this.options.progressMap) {
			const [scrollStart, scrollEnd] = segment.scroll
			const [videoStart, videoEnd] = segment.video

			if (scrollProgress >= scrollStart && scrollProgress <= scrollEnd) {
				// console.log(scrollProgress)
				const segmentProgress = (scrollProgress - scrollStart) / (scrollEnd - scrollStart)
				progress = videoStart + (segmentProgress * (videoEnd - videoStart))
			}
		}

		return progress
	}
}

const ScrollVid = {
	init(config = {}) {
		const configuredVideos = Object.keys(config)
		const conveyors = document.querySelectorAll('.conveyor.scrollytell')
		conveyors.forEach(conveyor => {
			const firstScreenVideo = conveyor.querySelector('.conveyor-screen:first-child video')
			if (firstScreenVideo) {
				const videoKey = configuredVideos.find(c =>
					conveyor.classList.contains(c)
				)
				const opts = videoKey ? { progressMap: config[videoKey] } : {}

				new ScrollVideo(conveyor, opts)
			}
		})
	}
}

export default ScrollVid
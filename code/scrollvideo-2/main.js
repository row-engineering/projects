// TO DO: switch to minified before publishing

import gsap from '../../vendor/gsap/minified/gsap.min'
import ScrollTrigger from '../../vendor/gsap/src/ScrollTrigger'

(function() {
	const ScrollVid = {
		container: false,
		video: false,

		init() {
			gsap.registerPlugin(ScrollTrigger)

			this.insertMarkup()
			if (this.getElements()) {
				this.initVideoScroll()
			}
		},

		insertMarkup() {
			const conveyor = document.querySelector('.conveyor')
			if (conveyor) {
				const video = conveyor.querySelector('video')
				const videoSrc = video.src ? video.src : video.dataset.src
				const textScreens = conveyor.querySelectorAll('.conveyor-screen__text-container')
				const textScreensHTML = Array.from(textScreens).map(t => {
					return `
						<div class="scrolly-video__text-screen">
							<div class="scrolly-video__text-wrapper">${t.innerText}</div>
						</div>
					`
				}).join('')

				const html = `
					<div class="scrolly-video">
						<div class="scrolly-video__video unloaded">
							<video preload="auto" muted pause playsinline>
								<source data-src="${videoSrc}" type="video/mp4">
							</video>
						</div>
						<div class="scrolly-video__text">
							${textScreensHTML}
						</div>
					</div>
				`
				conveyor.outerHTML = html

				if (window.LazyLoad) {
					LazyLoad.observe()
				} else {
					window.addEventListener('lazyloadReady', () => LazyLoad.observe())
				}
			}
		},

		getElements() {
			this.container = document.querySelector('.scrolly-video')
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
		},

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
							this.video.currentTime = self.progress * this.video.duration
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
	}

	ScrollVid.init()
})()
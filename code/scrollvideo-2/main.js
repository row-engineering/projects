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
				const html = `
					<div class="scrolly-video">
						<div class="scrolly-video__video">
							<video preload="auto" muted playsinline>
								<source src="${videoSrc}" type="video/mp4">
								Your browser does not support the video tag.
							</video>
						</div>
						<div class="scrolly-video__text">
							<div class="scrolly-video__text-screen">
								<div class="scrolly-video__text-wrapper">Mario Awad is one of Lebanon’s main suppliers of a cryptocurrency stablecoin called Tether (USDT).</div>
							</div>
							<div class="scrolly-video__text-screen">
								<div class="scrolly-video__text-wrapper">Over-the-counter (OTC) suppliers like him are part of a complex and legally murky ecosystem through which cryptocurrency is purchased abroad, sent to Lebanon, and then distributed through a network of dealers to be sold to clients in exchange for cash.</div>
							</div>
							<div class="scrolly-video__text-screen">
								<div class="scrolly-video__text-wrapper">The Port of Beirut explosion on August 4, 2020, devastated the city and was a breaking point for many in the country.</div>
							</div>
							<div class="scrolly-video__text-screen">
								<div class="scrolly-video__text-wrapper">“The explosion was a pivotal moment in deciding to leave,” said 27-year-old Mohamed Noureddine. “Looking back, I knew it wasn’t safe to live here, but it took the explosion to confirm it. I’ve lived abroad before, so I see the lack of human value here. There’s no accountability in this country.”</div>
							</div>
						</div>
					</div>
				`
				conveyor.outerHTML = html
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

	window.addEventListener('DOMContentLoaded', () => {
		ScrollVid.init()
	})
})()
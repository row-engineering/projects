// TO DO: switch to minified before publishing

import gsap from '../../vendor/gsap/minified/gsap.min';
import ScrollTrigger from '../../vendor/gsap/src/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

class ScrollVideo {
	constructor(id, videoData, insertSel, insertLoc) {
		// TO DO: add more checks (for video URLs, id, etc etc)
		const insertEl = document.querySelector(insertSel)
		if (!insertEl) return

		this.id = id
		this.videoData = videoData
		this.container = false
		this.videoContainer = false
		this.video = false

		this.insertContainer(insertEl, insertLoc)
		this.insertVideo()
		this.insertCaptions()
		this.setStaticPosition()
		this.initScrollTrigger()
	}

	insertContainer(insertEl, insertLoc) {
		insertEl.insertAdjacentHTML(insertLoc, `<div id="${this.id}-scrollyvid" class="scrollyvid"></div>`)
		this.container = document.body.querySelector(`#${this.id}-scrollyvid`)
	}

	insertVideo(id) {
		this.container.insertAdjacentHTML('beforeend', `<div class="scrollyvid-video"><video preload="auto" muted pause playsinline src="${r.isMobile() ? this.videoData.src.mobile : this.videoData.src.desktop}"></video></div>`)
		this.videoContainer = document.body.querySelector(`#${this.id}-scrollyvid .scrollyvid-video`)
		this.video = this.videoContainer.querySelector('video')
	}

	insertCaptions() {
		const contentHeight = parseInt(this.videoData.numFrames / this.videoData.framerate * window.innerHeight)

		let captionHTML = `<div class="scrollyvid-text" style="height: ${contentHeight}px">`
		this.videoData.captions.forEach(c => {
			captionHTML += `<div class="scrollyvid-text__caption" style="top: ${parseInt(contentHeight * c.startPt)}px"><span>${c.text}</span></div>`
		})
		captionHTML += '</div>'

		this.container.insertAdjacentHTML('beforeend', captionHTML)
	}

	initScrollTrigger() {
		const timeline = gsap.timeline({
			defaults: { duration: 1 },
			scrollTrigger: {
				trigger: `#${this.id}-scrollyvid .scrollyvid-text`,
				start: 'top top',
				end: 'bottom bottom',
				scrub: true,
				toggleClass: {
					targets: `#${this.id}-scrollyvid`,
					className: 'scrollyvid--fixed'
				},
				onToggle: self => { if (!self.isActive) this.setStaticPosition() }
				// onUpdate: self => {
				// 	Blackouts.setProgress(self.progress.toFixed(3))
				// 	// console.log('progress:', self.progress.toFixed(3), 'direction:', self.direction, 'velocity', self.getVelocity());
				// }
			}
		})

		if (this.video.readyState === 4) {
			timeline.fromTo(
				this.video,
				{ currentTime: 0 },
				{ currentTime: this.video.duration || 1 }
			)
		} else {
			this.video.addEventListener('loadeddata', () => {
				timeline.fromTo(
					this.video,
					{ currentTime: 0 },
					{ currentTime: this.video.duration || 1 }
				)
			})
		}
	}

	setProgress(prog) {
		if (prog > this.videoData.startPt && prog < this.videoData.endPt) {
			let adjPt = (prog - this.videoData.startPt) / (this.videoData.endPt - this.videoData.startPt)
			adjPt = adjPt > 1 ? 1 : adjPt < 0 ? 0 : adjPt
			let forward = this.videoData.scrollPt < adjPt
			this.videoData.scrollPt = adjPt

			const lastFrame = this.videoData.lastFrame || 0
			const targetFrame = this.videoData.numFrames * this.videoData.scrollPt
			const frameDiff = (targetFrame - lastFrame) / this.videoData.frameSteps
			console.log('lastFrame: ' + lastFrame, 'targetFrame: ' + targetFrame, 'frameDiff: ' + frameDiff);
			if (this.videoData.times.length < this.videoData.frameSteps / 2) {
				for (let i = 1; i <= this.videoData.frameSteps; i++) {
					const t = lastFrame + i * frameDiff
					const l = this.videoData.times[this.videoData.times.length - 1]
					console.log('l: ' + l, 't: ' + t);
					if (l === undefined) {
						this.videoData.times.push(t);
						console.log('l === undefined')
						continue;
					}
					if (forward) {
						if (t < l) {
							console.log('forward && t < l')
							continue;
						}
					} else {
						if (t > l) {
							console.log('backward && t > l')
							continue;
						}
					}
					this.videoData.times.push(t)
					console.log('push times')
				}
				this.tick = setTimeout(() => {
					console.log('return update')
					return this.update()
				})
			}
		}
	}

	update() {
		console.log(this.videoData.times)
		if (this.videoData.times.length) {
			const t = this.videoData.times.shift()
			this.videoEl.currentTime = t / this.videoData.framerate
			this.videoData.lastFrame = t
			console.log('lastFrame: ' + this.videoData.lastFrame);
			console.log('currentTime: ' + this.videoEl.currentTime);
		}
	}

	setStaticPosition() {
		const rect = this.container.getBoundingClientRect()
		rect.top >= 0 ? this.videoContainer.classList.add('position-top') : this.videoContainer.classList.remove('position-top')
	}

	// scrollScrub() {
	// 	const text = document.querySelector('.intro-video__text');
	// 	const video = document.querySelector('.post-header video');

	// 	const textHeight = text.clientHeight;
	// 	const viewportHeight = window.innerHeight

	// 	const scrollableHeight = textHeight - viewportHeight;

	// 	let videoDuration;
	// 	let currentTime = 0;

	// 	function handleScrollEvent() {
	// 		currentTime = window.scrollY / scrollableHeight * videoDuration;
	// 		video.currentTime = currentTime;
	// 	}

	// 	function handleLoadedData() {
	// 		videoDuration = video.duration;
	// 		window.addEventListener('scroll', handleScrollEvent);
	// 	}

	// 	if (video.readyState === 4) {
	// 		handleLoadedData()
	// 	} else {
	// 		video.addEventListener('loadeddata', handleLoadedData);
	// 	}
	// }
}

export default ScrollVideo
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

(function() {
	window.Blackouts = {
		videos: [
			{
				id: 'intro',
				insertSel: '.post-header',
				insertLoc: 'beforeend',
				videoData: {
					src: {
						mobile: 'https://int.nyt.com/newsgraphics/2021/tulsa-massacre-centennial-videos/topper/topper-video-v9-640.mp4',
						desktop: 'https://int.nyt.com/newsgraphics/2021/tulsa-massacre-centennial-videos/topper/topper-video-v9-1600.mp4'
						// desktop: 'https://nytimes.com/newsgraphics/2019/07/10/video-upload-notre-dame/427aa56d1c54e9fbb1eded200504f49f57b5c780/sequence2-1600.mp4'
						// desktop: 'https://www.washingtonpost.com/wp-stat/graphics/2019/national/bears-ears/castle_butte_with_silence_q12.mp4'
					},
					numFrames: 260,
					framerate: 30,
					frameSteps: 10,	// actually have no idea
					startPt: 0.01,
					endPt: 0.97,
					scrollPt: 0,
					times: [],
					captions: [
						{
							startPt: 0,
							class: 'headline fs lede',
							text: document.querySelector('.post-header__text').innerHTML + document.querySelector('.post-subheader').outerHTML
						},
						{
							startPt: 0.3,
							text: 'A century ago, a prosperous Black neighborhood in Tulsa, Okla., perished at the hands of a violent white mob.'
						},
						{
							startPt: 0.5,
							text: 'The Tulsa Race Massacre of 1921 killed hundreds of residents, burned more than 1,250 homes and erased years of Black success.'
						},
						{
							startPt: 0.7,
							text: 'Imagine a community of great possibilities and prosperity built by Black people for Black people. Places to work. Places to live. Places to learn and shop and play. Places to worship.'
						},
						{
							startPt: 0.8,
							text: 'Now imagine it being ravaged by flames.'
						}
					],
				}
			},
			{
				id: 'inter-1',
				insertSel: '.post-content > p:nth-child(6)',
				insertLoc: 'afterend',
				videoData: {
					src: {
						// video with more keyframes: https://assets.codepen.io/39255/output_960.mp4
						mobile: 'https://s3.amazonaws.com/projects.tampabay.com/projects/2019/investigations/scientology-clearwater-real-estate/opening_scene_mobile.mp4',
						desktop: 'https://s3.amazonaws.com/projects.tampabay.com/projects/2019/investigations/scientology-clearwater-real-estate/opening_scene_desktop.mp4'
					},
					numFrames: 692,
					framerate: 30,
					frameSteps: 10,
					startPt: 0.01,
					endPt: 0.97,
					scrollPt: 0,
					times: [],
					captions: [
						{
							startPt: 0,
							text: 'Scientology came to downtown Clearwater in 1975. It bought <span class="highlight">a hotel</span> and wrote plans to take control of the city.'
						},
						{
							startPt: 0.151,
							text: 'The church’s campus grew slowly over decades. Its members bought <span class="highlight">property</span> on surrounding blocks.'
						},
						{
							startPt: 0.3,
							text: 'Then in 2017, companies controlled by parishioners began buying retail property at an unprecedented rate.'
						},
						{
							startPt: 0.433,
							text: 'They <span class="highlight">doubled</span> the church’s footprint in less than three years.'
						},
						{
							startPt: 0.476,
							text: 'The impact is clearest in the <span class="highlight">heart of downtown</span>.'
						},
						{
							startPt: 0.585,
							text: 'Take away the church footprint, a few condo towers and all buildings owned by the government.'
						},
						{
							startPt: 0.628,
							text: 'Look how little is <span class="highlight">left</span>.'
						},
						{
							startPt: 0.731,
							text: 'Then walk down Cleveland Street — downtown’s main artery.'
						},
						{
							startPt: 0.932,
							text: 'Leading up to the waterfront, <span class="highlight">22</span> of the first 33 buildings now have ties to Scientology.'
						}
					],
				}
			},
		],

		init() {
      // TO DO: finalize collection URL
      const feed = '/feed/collection/blackouts/json'
      const req = new XMLHttpRequest()
      req.addEventListener('load', () => this.run(req))
      req.open('GET', feed)
      req.send()
    },

		run(req) {
      this.collection     = false
			this.loading        = false
      this.lastLoadedIdx  = -1
      this.chapters       = []
      this.chapterEls     = document.getElementsByClassName('blackouts__chapter')

      try {
        this.collection = JSON.parse(req.responseText)
      } catch(e) {
        console.log('Fetching Blackouts collection data failed')
      }

      if (this.collection) {
        document.body.classList.add('blackouts')

        this.initChapters()
        this.saveSelectors()

        if (this.lastLoadedIdx < 0) {
          this.loadIndexPage()
        } else {
          this.groupContent()
        }

        this.initVideos()
      }
		},

		initChapters() {
      this.collection.items.forEach((chapter, idx) => {
        const isCurrent = chapter.link === location.pathname
        this.chapters.push({
          path: chapter.link,
          loaded: isCurrent
        })
        if (isCurrent) {
          this.lastLoadedIdx = idx
        }
      })

			window.addEventListener('throttledscroll', () => this.onScroll())
		},

    saveSelectors() {
      this.postContent = document.querySelector('.post-content')
      this.postFooter = document.querySelector('article > footer')
    },

    loadIndexPage() {
      this.postContent.innerHTML = ''
      this.loadNextChapter()
    },

		groupContent() {
			const container = document.createElement('section')
			container.className = 'blackouts__chapter post-content'
			container.dataset.path = location.pathname

			Array.from(this.postContent.children).forEach(c => container.appendChild(c))

			this.postContent.appendChild(container)
		},

		onScroll() {
      const approachingBottom = this.postFooter.getBoundingClientRect().top <= (window.innerHeight * 2)
			const notLastChapter = this.lastLoadedIdx < this.chapters.length - 1
			if (approachingBottom && notLastChapter && !this.loading) {
			  this.loadNextChapter()
      }

			this.updateURL()
		},

		loadNextChapter() {
      const nextChapter = this.chapters[this.lastLoadedIdx + 1]
      if (!nextChapter.loaded) {
        this.loadChapter(nextChapter)
        this.lastLoadedIdx++
      }
		},

		loadChapter(chapter) {
			this.loading = true

			const req = new XMLHttpRequest()
			req.addEventListener('load', () => this.processChapter(req, chapter))
			req.open('GET', chapter.path)
			req.send()
		},

		processChapter(req, chapter) {
			const section = document.createElement('section')
			section.innerHTML = req.responseText

			const content = section.querySelector('.post-content')
			if (content) {
				content.className = 'blackouts__chapter post-content'
				content.dataset.path = chapter.path
				this.postContent.appendChild(content)

				if (window.LazyLoad) {
					LazyLoad.observe()
				} else {
					const interval = setInterval(() => {
						if (window.LazyLoad) {
							LazyLoad.observe()
							clearInterval(interval)
						}
					}, 300)
				}
			}

			this.chapters[this.lastLoadedIdx].loaded = true
			this.loading = false
		},

		updateURL() {
			const sections = Array.from(this.chapterEls)
			for (let i = 0, l = sections.length; i < l; i++) {
				const section = sections[i]
				const rect = section.getBoundingClientRect()
				if (rect.top <= innerHeight * .333 && rect.bottom > innerHeight) {
					if (location.pathname !== section.dataset.path) {
						history.replaceState({}, '', section.dataset.path)
					}
					break
				}
			}
		},

    initVideos() {
			this.videos.forEach(v => new ScrollVideo(v.id, v.videoData, v.insertSel, v.insertLoc))
		}
	}

	Blackouts.init()
}())
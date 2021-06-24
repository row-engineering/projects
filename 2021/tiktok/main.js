/*

TODO

- Update file base path to CDN
- ...Rename this so it doesn't look like a tech pub can't spell TikTok?

*/

import config from './config'

import throttle from  '../../shared/utils/throttle'

(function() {

	const TKTK = {
	
		init() {
			this.isMobile = !window.matchMedia('(min-width: 768px)').matches
			this.is2G = false
			var connection = navigator.connection || false
			if (connection) {
				if (connection.effectiveType.indexOf('2g') > -1 ) {
					this.is2G = true
				}
			}
			this.run()
		},
	
		run() {
			this.articleHeader = document.querySelector('header.post-header') || false
			if (!this.articleHeader) return
	
			if (this.isMobile) {
				this.experienceForMobile()
			} else {
				this.loadScript( 'rellax/rellax.min.js', this.experienceForDesktop )
			}
	
			window.addEventListener('resize', () => throttle(() => this.checkRes(), 300))
		},
	
		experienceForMobile() {
			this.insertVideoHeader()
		},
	
		insertVideoHeader() {
			if (document.querySelector('.video-header')) return
	
			const video = `
				<div id="tiktok-header" class="video-header">
					<iframe id="russia-innopolis-video" width="100%" height="100%" frameborder="0" src="https://player.vimeo.com/video/566205362?autoplay=1&amp;loop=1&amp;autopause=0&amp;background=1"></iframe>
				</div>
			`
			this.articleHeader.insertAdjacentHTML('afterbegin', video)
		},
	
		experienceForDesktop() {
			this.initParallaxHeader()
			this.initParallaxRails()
			this.watchHeader()
	
			this.rellax = new Rellax('.rellax')
		},
	
		initParallaxHeader() {
			if (document.querySelector('.parallax-header')) return
	
			const headerText = document.querySelector('.post-header__text')
			const [headerTop, headerBottom] = this.getHeaderPosition(headerText)
	
			this.stickyHeader(headerText, headerTop)
			this.insertParallaxHeader(headerBottom)
		},
	
		getHeaderPosition(headerText) {
			let top = '159px'
			let bottom = '65vw'
	
			if (headerText) {
				top = `${window.pageYOffset + headerText.getBoundingClientRect().top}px`
				bottom = `${window.pageYOffset + headerText.getBoundingClientRect().bottom + 40}px`
			}
	
			return [top, bottom]
		},
	
		stickyHeader(headerText, pos) {
			headerText.classList.add('sticky')
			headerText.style.top = pos
		},
	
		insertParallaxHeader(pos) {
			let html = `<div id="tiktok-header" class="parallax-header" style="top:${pos}">`
			config.videos.header.forEach(video => {
				const path = video.path
				const id = path.replace('.', '-')
				const src = `https://149346090.v2.pressablecdn.com/${config.base}/${path}`
	
				html += `
					<div class="parallax-header__video rellax" data-rellax-speed="${video.speed}">
						<video id="${id}" autoplay disablepictureinpicture muted loop width="250">
							<source src="${src}" type="video/mp4">
						</video>
					</div>
				`
			})
			html += '</div>'
	
			this.articleHeader.insertAdjacentHTML('afterend', html)
		},
	
		initParallaxRails() {
			if (window.matchMedia('(min-width: 992px)').matches) {
				const inlineVideos = document.querySelectorAll('.embed--video')
				inlineVideos.forEach(video => {
					video.dataset.parallaxSpeed = this.getSpeed()
					video.classList.add('rellax')
				})
			}
		},
	
		watchHeader() {
			this.playing = true
			this.parallaxHeader = document.querySelector('.parallax-header')
			this.parallaxVideos = this.parallaxHeader.querySelectorAll('.parallax-header__video video')
	
			window.addEventListener('scroll', () => throttle(() => this.pauseOOV(), 300))
		},
	
		pauseOOV() {
			const rect = this.parallaxHeader.getBoundingClientRect()
			const inView = (rect.top >= 0 && rect.top < window.innerHeight) || (rect.bottom >= 0 && rect.bottom < window.innerHeight)
			inView ? this.playVideos() : this.pauseVideos()
		},
	
		pauseVideos() {
			if (this.playing) {
				this.parallaxVideos.forEach(v => v.pause())
				this.playing = false
			}
		},
	
		playVideos() {
			if (!this.playing) {
				this.parallaxVideos.forEach(v => v.play())
				this.playing = true
			}
		},
	
		checkRes() {
			if (this.isMobile && window.matchMedia('(min-width: 768px)').matches) {
				this.isMobile = false
				this.loadScript( 'rellax/rellax.min.js', this.experienceForDesktop )
			} else if (!this.isMobile && window.matchMedia('(max-width: 767px)').matches) {
				if (this.rellax) this.rellax.destroy()
				this.isMobile = true
				this.experienceForMobile()
			}
		},
	
		getSpeed() {
			const min = 17
			const max = 42
			return Math.floor(Math.random() * (max - min + 1)) + min
		},
	
		loadScript(script, callback) {
			const el = document.createElement('script')
			const self = this
			el.src = '/wp-content/projects/vendor/' + script
			el.onload = function(){
				callback.bind(self).call()
			}
			document.body.insertAdjacentElement('beforeend', el)
		}
	}
	
	TKTK.init()
}())
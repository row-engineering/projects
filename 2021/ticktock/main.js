/*

TODO

- Fix parallax glitchiness when you first start scrolling
- Update file base path to CDN
- ...Rename this so it doesn't look like a tech pub can't spell TikTok?

*/

import shuffle from  '../../shared/utils/shuffle'
import throttle from  '../../shared/utils/throttle'

const TickTock = {

	config: {
		'base' : '/wp-content/uploads/2021/06/',
		'videos': {
			'header': [
				'aloe1-edit.mp4',
				'basketball-edit.mp4',
				'dollshair-edit.mp4',
				'gloves2-edit.mp4',
				'jeans1-edit.mp4',
				'lighters-edit.mp4',
				'mickeymouse-edit.mp4',
				'tissues-edit.mp4',
				'wig-edit.mp4',
			],
			'inline': [
				'gloves.mp4',
				'daipers.mp4',
				'stuffedanimal.mp4',
			]
		},
		'speed': {
			'min': 16,
			'max': 24,
		}
	},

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
		// this.convertHeadline()

		if (this.isMobile) {
			this.experienceForMobile()
		} else {
			this.loadScript( 'rellax/rellax.min.js', this.experienceForDesktop )
		}
	},

	experienceForMobile() {
		console.log('Mobile experience');
	},

	experienceForDesktop() {
		const header = document.querySelector('header.post-header') || false
		if (!header) return

		this.insertTiktokHeader(header)

		this.playing = true
		this.tiktokHeader = document.getElementById('tiktok-header')
		this.headerVideos = this.tiktokHeader.querySelectorAll('.tiktok-header__video video')

		this.watchTiktokHeader()
	},

	insertTiktokHeader(header) {
		let html = '<div id="tiktok-header" class="tiktok-header">'

		const videos = shuffle( this.config.videos.header )
		videos.forEach(video => {
			const id = video.replace('.', '-');
			const src = this.config.base + video;

			html += `
				<div class="tiktok-header__video rellax" data-rellax-speed="${this.getSpeed()}">
					<video id="${id}" autoplay disablepictureinpicture muted loop width="250">
						<source src="${src}" type="video/mp4">
					</video>
				</div>
			`
		})

		html += '</div>'

		header.insertAdjacentHTML('afterend', html)

		setTimeout(function(){ new Rellax('.rellax') }, 12)
	},

	getSpeed() {
		const s = this.config.speed
		return Math.floor(Math.random() * (s.max - s.min + 1)) + s.min
	},

	watchTiktokHeader() {
		window.addEventListener('scroll', () => throttle(() => this.pauseVideosOOV(), 100))
	},

	pauseVideosOOV() {
		const rect = this.tiktokHeader.getBoundingClientRect()
		const inView = (rect.top >= 0 && rect.top < window.innerHeight) || (rect.bottom >= 0 && rect.bottom < window.innerHeight)
		inView ? this.playVideos() : this.pauseVideos()
	},

	pauseVideos() {
		if (this.playing) {
			this.headerVideos.forEach(v => v.pause())
			this.playing = false
		}
	},

	playVideos() {
		if (!this.playing) {
			this.headerVideos.forEach(v => v.play())
			this.playing = true
		}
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
};
TickTock.init();
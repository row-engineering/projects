import ScrollVid from '../../code/scrollvideo/main'

(function () {
	const Satellites = {
		init() {
			this.replaceChapterBreaks()
			this.initScrollyTelling()
		},

		replaceChapterBreaks() {
			const dividers = document.querySelectorAll('hr, .chapter_break')
			dividers.forEach(d => {
				// replace WP default HRs, in case the article JS hasn't yet
				const chapterBreak = document.createElement('span')
				chapterBreak.className = 'chapter_break'
				chapterBreak.innerHTML = '<span class="circle"></span>'
				d.parentNode.replaceChild(chapterBreak, d)
			})
		},

		initScrollyTelling() {
			const config = {
				'video-2': [
					{ scroll: [0, 0.07692307692], video: [0, 0] }, 																	// screen 1: don't play video
					{ scroll: [0.07692307692, 0.1538461538], video: [0, 0.08620689655] },						// screen 2: 1:11.6
					{ scroll: [0.1538461538, 0.2307692308], video: [0.08620689655, 0.1379310345] },	// screen 2: .6:11.6
					{ scroll: [0.2307692308, 1], video: [0.1379310345, 1] },												// screen 3-12: 10:11.6
				]
			}
			ScrollVid.init(config)
		}
	}

	if (document.readyState !== 'loading') {
		Satellites.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => Satellites.init())
	}
}())
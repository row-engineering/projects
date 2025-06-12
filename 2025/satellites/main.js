import ScrollVid from '../../code/scrollvideo/main'
import triggerPts from './header-scenes'

(function () {
	const Satellites = {
		postHeader: document.querySelector('.post-header'),
		headerImgs: document.getElementsByClassName('satellites-header__bg-img'),
    windowHeight: window.innerHeight,
		triggerPt: false,

		init() {
			this.customHeader()
			this.replaceChapterBreaks()
			this.setClosingGradientHeight()
			this.initScrollyTelling()
			this.resizeListener()

			document.body.classList.add('satellites')
		},

		customHeader() {
			this.insertHeaderImgs()
			window.addEventListener('scroll', () => this.setHeaderState())
		},

		insertHeaderImgs() {
			const satelliteImg = `${_row.fastlyCDN}/projects/2025/satellites/assets/satellite.webp`
			const count = r.isMobile() ? 8 : 16

			let html = '<div class="satellites-header__bg">'
			for (let i = 0; i < count; i++) {
				html += `<img class="satellites-header__bg-img" src="${satelliteImg}">`
			}
			html += '</div>'

			const headerImg = document.querySelector('.post-header__image .image__wrapper')
			if (headerImg) {
				headerImg.insertAdjacentHTML('afterbegin', html)
			}
		},

		setHeaderState() {
			const rect = this.postHeader.getBoundingClientRect()
			if (rect.top <= 0 && rect.bottom >= this.windowHeight) {
				document.body.classList.add('header--fixed')
				document.body.classList.remove('header--exited')
				this.setHeaderScene(rect.top, rect.height)
			} else {
				document.body.classList.remove('header--fixed')
				document.body.classList.add('header--exited')
			}
		},

		setHeaderScene(headerTop, headerHeight) {
			const pctScrolled = Math.floor(Math.abs(headerTop)/(headerHeight - this.windowHeight) * 100 * 10) / 10	// round to 1 decimal place
			const triggerPt = this.findTriggerPt(pctScrolled)

			if (this.triggerPt === triggerPt) return
			this.triggerPt = triggerPt

			const scene = triggerPts[triggerPt]
			;[...this.headerImgs].forEach((el, idx) => {
				const configIdx = idx % scene.length
				el.style.opacity = scene[configIdx]
			})
		},

		findTriggerPt(pctScrolled) {
			let triggerPt = 0
			for (let pt of Object.keys(triggerPts)) {
				pt = parseFloat(pt)
				if (pctScrolled > pt) {
					triggerPt = pt
				} else {
					break
				}
			}

			return triggerPt
		},

		replaceChapterBreaks() {
			const dividers = document.querySelectorAll('hr, .chapter_break')
			dividers.forEach((d, idx) => {
				// replace WP default HRs, in case the article JS hasn't yet
				const chapterBreak = document.createElement('span')
				chapterBreak.className = 'chapter_break'
				chapterBreak.innerHTML = '<span class="circle"></span>'
				d.parentNode.replaceChild(chapterBreak, d)

				// add background image of star ellipse
				const ellipseImgPath = `${_row.fastlyCDN}/projects/2025/satellites/assets/ellipse.webp`
				const ellipse = `<span class="star-ellipse" style="background-image: url(${ellipseImgPath})"></span>`
				chapterBreak.insertAdjacentHTML('beforeend', ellipse)
			})
		},

		setClosingGradientHeight() {
			const chapterBreaks = document.querySelectorAll('.chapter_break')
			const lastChapter = chapterBreaks[chapterBreaks.length - 1]
			const main = document.querySelector('main')

			const lastChapterHeight = main.getBoundingClientRect().bottom - lastChapter.getBoundingClientRect().bottom
			document.body.style = `--gradient-height: ${Math.round(lastChapterHeight)}px`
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
		},

		resizeListener() {
			window.addEventListener('debouncedresize', () => {
				this.windowHeight = innerHeight
				this.setClosingGradientHeight()
			})
		}
	}

	if (document.readyState !== 'loading') {
		Satellites.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => Satellites.init())
	}
}())
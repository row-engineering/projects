import ScrollVid from '../../code/scrollvideo/main'
import triggerPts from './header-scenes'

(function () {
	const Satellites = {
		postHeader: document.querySelector('.post-header'),
		satellitesContainer: document.getElementsByClassName('satellites-header__bg-satellites'),
		satellites: document.getElementsByClassName('satellites-header__bg-satellites__img'),
    windowHeight: window.innerHeight,
		triggerPt: false,
		totalImgs: r.isDesktop() ? 55 : 45,

		init() {
			this.customHeader()
			this.replaceChapterBreaks()
			this.setClosingGradientHeight()
			this.initScrollyTelling()
			this.resizeListener()

			document.body.classList.add('satellites')

			if (window.testSwarm) {
				this.satellitesContainer[0].classList.add('swarm')
			}
		},

		customHeader() {
			this.insertHeaderImgs()
			window.addEventListener('scroll', () => this.setHeaderState())
		},

		insertHeaderImgs() {
			const satelliteImg = `${_row.fastlyCDN}/projects/2025/satellites/assets/satellite-2.webp`

			let html = `
				<div class="satellites-header__bg">
					<div class="satellites-header__bg-earth">
						<img src="${_row.fastlyCDN}/projects/2025/satellites/assets/earth.webp">
					</div>
					<div class="satellites-header__bg-satellites">
			`
			for (let i = 0; i < this.totalImgs; i++) {
				html += `<div class="satellites-header__bg-satellites__img"><img src="${satelliteImg}"></div>`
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
			const scrollPct = Math.floor(Math.abs(headerTop) / (headerHeight - this.windowHeight) * 100 * 10) / 10	// round to 1 decimal place
			const normalizedScroll = scrollPct / 100

			if (window.testSwarm) {
				if (normalizedScroll >= .35 && normalizedScroll < .7) {
					this.satellitesContainer[0].classList.add('swarm-intensifies')
					this.satellitesContainer[0].classList.remove('swarm-maximus')
				} else if (normalizedScroll >= .7) {
					this.satellitesContainer[0].classList.remove('swarm-intensifies')
					this.satellitesContainer[0].classList.add('swarm-maximus')
				}
			}

			// Apply custom curve - starts slow, accelerates dramatically at the end
			let logCurve
			if (normalizedScroll === 0) {
				logCurve = 0
			} else if (normalizedScroll < 0.35) {
				logCurve = (normalizedScroll / 0.35) * 0.25
			} else {
				const adjustedScroll = (normalizedScroll - 0.35) / 0.65
				logCurve = 0.25 + (Math.pow(adjustedScroll, 2.5) * 0.75)
			}

			// Calculate base number of images to show, starting at 1 for any scroll
			let baseImagesToShow = Math.max(1, Math.floor(logCurve * this.totalImgs))

			// Add occasional double-image appearance (roughly 10% of positions)
			let imagesToShow = baseImagesToShow
			const doubleImagePositions = this.generateDoubleImagePositions()
			for (const position of doubleImagePositions) {
				if (baseImagesToShow >= position && baseImagesToShow < position + 2) {
					imagesToShow = Math.min(position + 2, this.totalImgs)
					break
				}
			}

			imagesToShow = Math.min(imagesToShow, this.totalImgs)

			;[...this.satellites].forEach((satellite, index) => {
				const satelliteNumber = index + 1
				satellite.style.opacity = satelliteNumber <= imagesToShow ? 1 : 0
			})
		},

		generateDoubleImagePositions() {
			const positions = []
			const targetCount = Math.floor(this.totalImgs * 0.1) // ~10% of positions
			const baseSpacing = this.totalImgs / targetCount

			for (let i = 0; i < targetCount; i++) {
				// Create organic distribution, and no doubled images within the first 8 images
				const basePosition = Math.floor(baseSpacing * i + baseSpacing * 0.3) + 8

				// Add slight variation based on index (deterministic)
				const variation = (i * 7) % 3 - 1 // -1, 0, or 1
				const position = Math.max(1, Math.min(this.totalImgs - 2, basePosition + variation))

				positions.push(position)
			}

			return positions.sort((a, b) => a - b)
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
					{ scroll: [0, 0.0769],       video: [0, 0] },           // intro screen
					{ scroll: [0.07692, 0.1923], video: [0, 0.1739] },      // atmosphere
					{ scroll: [0.1923, 0.2308],  video: [0.1739, 0.2296] }, // exosphere
					{ scroll: [0.2308, 1],       video: [0.2296, 1] },      // LEO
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
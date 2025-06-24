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
		},

		customHeader() {
			this.insertHeaderImgs()
			this.generateDoubleSatellitePositions()
			window.addEventListener('scroll', () => this.setHeaderState())
		},

		insertHeaderImgs() {
			const satelliteImg = `${_row.fastlyCDN}/projects/2025/satellites/assets/satellite-3.webp`

			let html = `
				<div class="satellites-header__bg">
					<div class="satellites-header__bg-earth">
						<img src="${_row.fastlyCDN}/projects/2025/satellites/assets/earth-2.webp">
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

			const logCurve = this.generateSatelliteAppearanceLogCurve(normalizedScroll)
			const baseImagesToShow = Math.max(1, Math.floor(logCurve * this.totalImgs))

			let imagesToShow = baseImagesToShow
			for (const position of this.doubleSatellitePositions) {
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

		// Create custom curve for satellites appearing - starts very slow, then accelerates dramatically
		generateSatelliteAppearanceLogCurve(normalizedScroll) {
			let logCurve
			if (normalizedScroll === 0) {
				logCurve = 0
			} else if (normalizedScroll < 0.4) {
				// Much slower initial phase - using square root for gentle start
				const slowPhase = normalizedScroll / 0.4
				logCurve = Math.sqrt(slowPhase) * 0.15
			} else {
				// Accelerated chaos phase - steeper curve for mounting intensity/chaos
				const adjustedScroll = (normalizedScroll - 0.4) / 0.6
				logCurve = 0.15 + (Math.pow(adjustedScroll, 3.5) * 0.85)
			}
			return logCurve
		},

		// about 10% of the time, two satellites should appear in the header at once
		generateDoubleSatellitePositions() {
			const positions = []
			const targetCount = Math.floor(this.totalImgs * 0.1)
			const baseSpacing = this.totalImgs / targetCount

			for (let i = 0; i < targetCount; i++) {
				// Create organic distribution, and no doubled images within the first 8 images
				const basePosition = Math.floor(baseSpacing * i + baseSpacing * 0.3) + 8

				// Add slight variation based on index (deterministic)
				const variation = (i * 7) % 3 - 1 // -1, 0, or 1
				const position = Math.max(1, Math.min(this.totalImgs - 2, basePosition + variation))

				positions.push(position)
			}

			this.doubleSatellitePositions = positions.sort((a, b) => a - b)
		},

		replaceChapterBreaks() {
			const dividers = document.querySelectorAll('hr, .chapter_break')
			dividers.forEach((d, idx) => {
				// replace WP default HRs, in case the article JS hasn't yet
				const chapterBreak = document.createElement('span')
				chapterBreak.className = 'chapter_break'

				// each subsequent chapter break gets +1 satellite images
				for (let i = 0; i < idx + 1; i++) {
					chapterBreak.innerHTML += `<img src="${_row.fastlyCDN}/projects/2025/satellites/assets/satellite-3.webp"></span>`
				}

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
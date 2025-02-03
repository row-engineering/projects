// https://restofworld.org/2022/blackouts/

import config from './config'
import loadScript from '../../shared/utils/load-script'

(function () {
	const GazaArchive = {
		postHeader: document.querySelector('.post-header'),
		introText: document.getElementsByClassName('gaza-header__intro-text'),
		introPosts: document.getElementsByClassName('gaza-header__posts-media'),
		intro404s: document.getElementsByClassName('gaza-header__posts-404'),

		init() {
			scrollTo(0, 0)
			document.body.classList.add('gaza--fixed-header')

			this.postHeader.classList.add('gaza-header')
			this.postHeader.classList.add('scene-intro')
			this.postHeader.innerHTML = ''

			this.triggerPt    = 0
			this.windowHeight = innerHeight
			this.isMobile     = r.isMobile()
			this.autoplay     = !this.skipVideo()
			this.triggerPts   = this.sortTriggerPtsNumerically()

			this.insertAssets()
			this.insertText()
			this.insertTimeline()
			this.watchScroll()

			if (!this.isMobile) {
				this.parallax = true
				this.initParallax()
			}
		},

		skipVideo() {
			const connection = navigator.connection || false;
			const slowNetwork = connection && (connection.effectiveType.indexOf('3g') > -1 || connection.effectiveType.indexOf('2g') > -1)
			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			
			return (slowNetwork || reducedMotion)
		},

		sortTriggerPtsNumerically() {
			return Object.keys(config.triggerPts).map(pt => parseFloat(pt)).sort((a, b) => a - b)
		},

		insertAssets() {
			let assetsHTML = ''

			config.assets.forEach(asset => {
				assetsHTML += `
					<div class="gaza-header__posts-post" data-rellax-speed="${this.desktopRellaxSpeed()}">
						${this.getAssetHTML(asset)}
						<div class="gaza-header__posts-404">
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 88.1">
								<path d="M45.7,28.8c0-5.7,8.6-5.7,8.6,0v21.3c0,5.7-8.6,5.7-8.6,0V28.8z M46.6,12.2L11.5,70.8c-1.3,2.6,0.4,5.8,3.4,5.8h70   c3,0,4.8-3.3,3.4-5.9L53.3,12.1C51.7,9.7,48.1,9.8,46.6,12.2z M4.2,66.3L39,8.1c4.1-8.2,16.5-8.5,21.5-0.6   c9.9,15.1,27.6,43.1,35.2,58.8c4.8,8.2-1,18.8-10.8,18.9H14.9C5.1,85.1-0.5,74.8,4.2,66.3z M50,67.7c-2.4,0-4.4-1.9-4.4-4.3   c0-2.4,1.9-4.3,4.4-4.3c2.4,0,4.3,1.9,4.3,4.3C54.3,65.8,52.4,67.7,50,67.7z"/>
							</svg>
							<span>Content Removed</span>
						</div>
					</div>
				`
			})

			assetsHTML = `<div class="gaza-header__posts">${assetsHTML}</div>`

			this.postHeader.insertAdjacentHTML('beforeend', assetsHTML)
		},

		getAssetHTML(asset) {
			const imgExtensions = ['jpg', 'jpeg', 'png', 'webp']
			const vidExtensions = ['mp4']
			const assetPath = 'https://fastly.restofworld.org/projects/2025/gaza-archives/assets'

			if (!Array.isArray(asset)) {
				asset = [asset]
			}

			let assetHTML = ''
			
			asset.forEach((fileName, idx) => {
				let assetClass = []
				if (idx === 0) {
					assetClass.push('gaza-header__posts-media__mobile')
				}
				if (idx === asset.length - 1) {
					assetClass.push('gaza-header__posts-media__desktop')
				}
				assetClass = assetClass.join(' ')

				const extension = fileName.split('.').pop()
				const sizes = '(min-width: 1900px) 320px, (orientation: landscape) 18vw, (min-width: 768px) 18vw, 48vw'
				const assetSrc = `${assetPath}/${fileName}?width=180&dpr=1.5`
				const assetSrcset = `${assetPath}/${fileName}?width=180&dpr=1.5 180w, ${assetPath}/${fileName}?width=320&dpr=1.5 320w`
				if (imgExtensions.includes(extension)) {
					assetHTML += `<img class="${assetClass}" src="${assetSrc}" srcset="${assetSrcset}" sizes="${sizes}">`
				} else if (vidExtensions.includes(extension)) {
					const autoplay = this.autoplay ? 'autoplay' : ''
					const posterSrc = assetSrc.replace('.mp4', '.jpg')
					assetHTML += `
						<video class="${assetClass}" width="100%" height="100%" ${autoplay} loop muted playsinline poster="${posterSrc}">
							<source src="${assetSrc}" srcset="${assetSrcset}" sizes="${sizes}" type="video/mp4">
						</video>
					`
				}
			})

			assetHTML = `<div class="gaza-header__posts-media">${assetHTML}</div>`

			return assetHTML
		},

		insertText() {
			let introHTML = '<div class="gaza-header__intro">'
			config.text.forEach(text => {
				let textClass = 'gaza-header__intro-text'
				let textHTML = ''
				if (text.type === 'intro') {
					text.content.forEach(graph => textHTML += `<p>${graph}</p>`)
				} else if (text.type === 'hed') {
					textClass += ' gaza-header__intro-text--hed'
					textHTML += `<h1>${text.content}</h1>`
				}
				introHTML += `<div class="${textClass}">${textHTML}</div>`
			})
			introHTML += '</div>'

			this.postHeader.insertAdjacentHTML('beforeend', introHTML)
		},

		insertTimeline() {
			const list = document.querySelector('h3 + p + ol')
			if (list) {
				const timeline = document.createElement('div')
				timeline.className = 'gaza-timeline'

				let timelineHTML = '<div class="gaza-timeline__wrapper">'

				const listItems = list.querySelectorAll('li')
				const description = list.previousElementSibling
				const title = description.previousElementSibling

				list.parentElement.removeChild(title)
				list.parentElement.removeChild(description)

				timelineHTML += `
					<div class="gaza-timeline__item gaza-timeline__item--title">
						<h3>${title.innerText}</h3>
						<p>${description.innerText}</p>
					</div>
				`
				for (let i = 0, l = listItems.length; i < l; i++) {
					timelineHTML += `
						<div class="gaza-timeline__item">
							<span>${i + 1}</span>
							<p>${listItems[i].innerText}</p>
						</div>
					`
				}
				timelineHTML += '</div>'

				timeline.innerHTML = timelineHTML
				list.parentElement.replaceChild(timeline, list)
			}
		},

		initParallax() {
			loadScript( 'rellax/rellax.row.min.js', () => {
				document.body.classList.add('gaza--parallax')
				this.rellax = new Rellax('.gaza-header__posts-post')
			})
		},

		desktopRellaxSpeed() {
			let min = 1.8, max = 2
			return Math.round((Math.random() * (max - min) + min) * 10) / 10
		},

		watchScroll() {
			const onScroll = () => {
				const rect = this.postHeader.getBoundingClientRect()
				if (rect.bottom >= this.windowHeight) {
					if (!document.body.classList.contains('gaza--fixed-header')) {
						document.body.classList.add('gaza--fixed-header')
					}
					this.setScene(rect.top, rect.height)
				} else {
					if (document.body.classList.contains('gaza--fixed-header')) {
						document.body.classList.remove('gaza--fixed-header')
					}
				}
				requestAnimationFrame(onScroll)
			}
			requestAnimationFrame(onScroll)

			window.addEventListener('debouncedresize', () => {
				this.windowHeight = innerHeight

				if (r.isMobile() !== this.isMobile) {
					this.isMobile = r.isMobile()

					if (this.isMobile && this.parallax) {
						this.rellax.destroy()
						document.body.classList.remove('gaza--parallax')
					} else if (!this.isMobile && !this.parallax) {
						this.initParallax()
					}
				}
			})
		},

		setScene(headerTop, headerHeight) {
			const pctScrolled = Math.floor(Math.abs(headerTop)/(headerHeight - this.windowHeight) * 100 * 10) / 10	// round to 1 decimal place
			const triggerPt = this.findTriggerPt(pctScrolled)

			// console.log(pctScrolled, Math.abs(headerTop), headerHeight - this.windowHeight)
			if (this.triggerPt === triggerPt) return

			this.triggerPt = triggerPt

			const sceneConfig = config.triggerPts[triggerPt]
			// console.log('scene:', this.triggerPt, sceneConfig)

			if (sceneConfig.class) {
				this.postHeader.className = this.postHeader.className.replace(/\s\b(scene\-[\w\-]+)\b/, '')
				this.clearInlineStyles()
				this.postHeader.classList.add(sceneConfig.class)
			}

			if (sceneConfig.text) {
				[...this.introText].forEach((el, idx) => {
					const configIdx = idx % sceneConfig.text.length
					el.style.opacity = sceneConfig.text[configIdx]
				})
			}

			if (sceneConfig.media) {
				if (sceneConfig.media['post']) {
					[...this.introPosts].forEach((el, idx) => {
						const configIdx = idx % sceneConfig.media['post'].length
						el.style.opacity = sceneConfig.media['post'][configIdx]
						if (el.tagName === 'VIDEO') {
							sceneConfig.media['post'][configIdx] > 0 ? el.play() : el.pause()
						}
					})
				}

				if (sceneConfig.media['404']) {
					[...this.intro404s].forEach((el, idx) => {
						const configIdx = idx % sceneConfig.media['404'].length
						el.style.opacity = sceneConfig.media['404'][configIdx]
					})
				}
			}
		},

		findTriggerPt(pctScrolled) {
			let triggerPt = 0
			for (let pt of this.triggerPts) {
				pt = parseFloat(pt)
				if (pctScrolled > pt) {
					triggerPt = pt
				} else {
					break
				}
			}

			return triggerPt
		},

		clearInlineStyles() {
			[...this.introText, ...this.introPosts, ...this.intro404s].forEach(el => {
				el.removeAttribute('style')
			})
		}
	}

	if (document.readyState !== 'loading') {
		GazaArchive.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => GazaArchive.init())
	}

	// utility function for calculating stops for config.js
	// window.calculateStops = function(start, interval, numStops) {
	// 	let stops = []
	// 	for (let i = 0; i < numStops; i++) {
	// 		const stop = Math.floor((start + (interval * i)) * 10) / 10
	// 		stops.push(stop)
	// 	}
	// 	return stops
	// }
}())
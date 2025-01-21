import config from './config'
import loadScript from '../../shared/utils/load-script'

(function () {
	const GazaArchive = {
		triggerPt: 0,
		windowHeight: innerHeight,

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

			this.insertAssets()
			this.insertText()
			this.watchScroll()
	
			loadScript( 'rellax/rellax.row.min.js', () => this.initParallax() )
		},

		insertAssets() {
			const imgExtensions = ['jpg', 'jpeg', 'png', 'webp']
			const vidExtensions = ['mov', 'mp4']
			const assetPath = `${_row.cdn}/wp-content/projects/2025/gaza-archives/assets`

			let assetsHTML = '<div class="gaza-header__posts">'
			config.assets.forEach(asset => {
				let assetHTML = ''
				const extension = asset.split('.').pop()
				if (imgExtensions.includes(extension)) {
					assetHTML = `<img class="gaza-header__posts-media" src="${assetPath}/${asset}">`
				} else if (vidExtensions.includes(extension)) {
					const mime = extension === 'mp4' ? extension : 'quicktime'	// browser (Chrome) not playing .mov videos unless mime type set to mp4
					assetHTML = `
						<video class="gaza-header__posts-media" width="100%" height="100%" autoplay loop muted playsinline>
							<source src="${assetPath}/${asset}" type="video/mp4">
						</video>`
				}
				assetsHTML += `
					<div class="gaza-header__posts-post" data-rellax-speed="${this.randomRellaxSpeed()}">
						${assetHTML}
						<div class="gaza-header__posts-404">
							<span>⚠️</span>
							<span>Content Removed</span>
						</div>
					</div>
				`
			})
			assetsHTML += '</div>'

			this.postHeader.insertAdjacentHTML('beforeend', assetsHTML)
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

		randomRellaxSpeed() {
			const min = 1
			const max = 1.5
			return Math.round((Math.random() * (max - min) + min) * 10) / 10
		},

		initParallax() {
			this.rellax = new Rellax('.gaza-header__posts-post')
		},

		watchScroll() {
			window.addEventListener('scroll', () => {
				const rect = this.postHeader.getBoundingClientRect()
				if (rect.top <= 0 && rect.bottom >= this.windowHeight) {
					document.body.classList.add('gaza--fixed-header')
					this.setScene(rect.top, rect.height)
				} else {
					document.body.classList.remove('gaza--fixed-header')
				}
			})
			window.addEventListener('debouncedresize', () => this.windowHeight = innerHeight)
		},

		setScene(headerTop, headerHeight) {
			const pctScrolled = Math.floor(Math.abs(headerTop)/(headerHeight - this.windowHeight) * 100)
			const triggerPt = this.findTriggerPt(pctScrolled)

			// console.log(pctScrolled, Math.abs(headerTop), headerHeight - this.windowHeight)
			if (this.triggerPt === triggerPt) return

			this.triggerPt = triggerPt

			const sceneConfig = config.triggerPts[triggerPt]
			// console.log('scene:', this.triggerPt, sceneConfig)

			this.postHeader.className = this.postHeader.className.replace(/\s\b(scene\-[\w\-]+)\b/, '')
			if (sceneConfig.class) {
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
			for (let pt in config.triggerPts) {
				pt = parseInt(pt)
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

	GazaArchive.init()
}())
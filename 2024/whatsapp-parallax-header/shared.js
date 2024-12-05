const ParallaxHeader = {
	init(subdirectory, layerConfig) {
		this.initAnimatedHeader(subdirectory, layerConfig)
		this.replaceChapterBreaks()
		this.addPullquoteIcons()
	},

	/************************* ANIMATED HEADER *************************/

	initAnimatedHeader(subdirectory, layerConfig) {
		if (!subdirectory || !layerConfig) {
			return
		}

		this.subdirectory = subdirectory
		this.layerConfig = layerConfig

		const connection = navigator.connection || false;
		const slowNetwork = connection && (connection.effectiveType.indexOf('3g') > -1 || connection.effectiveType.indexOf('2g') > -1)
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		if (slowNetwork || reducedMotion) {
			return
		}

		this.container = document.querySelector('.post-header__image .image__wrapper')
		if (!this.container) {
			return
		}

		const min = location.host.split('.')[1] === 'org' ? '.min' : ''
		this.loadScript( `rellax/rellax.row${min}.js`, this.run )
	},

	run() {
		document.body.classList.add('parallax-header')

		this.breakpoint = this.getBreakpoint()
		this.layers = document.getElementsByClassName('parallax-header__layer')

		this.addImgLayers()
		this.addResizeListener()
		this.pauseOOV()

		this.rellax = new Rellax('.parallax', { horizontal: true })
	},

	addImgLayers() {
		this.layerConfig.forEach(layer => {
			const imgContainer = document.createElement('div')
			const img = document.createElement('img')
			const path = `${_row.cdn}/wp-content/projects/2024/whatsapp-parallax-header/${this.subdirectory}/assets`
			img.src = `${path}/${layer.name}-${this.breakpoint}.webp?${_row.cache_key.projects}`

			if (layer.parallax) {
				imgContainer.dataset.rellaxSpeed = layer.parallax[0]
				imgContainer.dataset.rellaxXsSpeed = layer.parallax[1]

				if (layer.animClass.includes('parallax--horizontal')) {
					imgContainer.dataset.rellaxVerticalScrollAxis = 'x'
				}
			}

			imgContainer.className = `parallax-header__layer ${layer.animClass}`
			imgContainer.insertAdjacentElement('beforeend', img)
			this.container.insertAdjacentElement('beforeend', imgContainer)
		})

		// update lazy load classes
		const llContainer = this.container.closest('.unloaded')
		if (llContainer) {
			llContainer.classList.add('loaded')
			llContainer.classList.remove('unloaded')
			llContainer.classList.remove('preload')
		}
	},

	addResizeListener() {
		window.addEventListener('debouncedresize', () => this.updateLayerSrcs())
	},

	updateLayerSrcs() {
		const breakpoint = this.getBreakpoint()
		if (breakpoint !== this.breakpoint) {
			Array.from(this.layers).forEach(l => {
				const img = l.querySelector('img')
				img.src = img.src.replace(`-${this.breakpoint}.`, `-${breakpoint}.`)
			})
			this.breakpoint = breakpoint
		}
	},

	getBreakpoint() {
		return r.isMobile() && innerHeight > innerWidth ? 'mobile' : 'desktop'
	},

	pauseOOV() {
		const observer = new IntersectionObserver(entries => {
			const entry = entries[0]
			entry.isIntersecting ? this.container.classList.add('in-view') : this.container.classList.remove('in-view')
		}, { threshold: .01, rootMargin: '0px 0px' })
		observer.observe(this.container)

		document.addEventListener('visibilitychange', () => {
			document.hidden ? this.container.classList.remove('in-view') : this.container.classList.add('in-view')
		})
	},

	/************************* INLINE FLOURISHES *************************/

	replaceChapterBreaks() {
		const dividers = document.querySelectorAll('hr, .chapter_break')
		dividers.forEach(d => {
			// replace WP default HRs, in case the article JS hasn't yet
			const chapterBreak = document.createElement('span')
			chapterBreak.className = 'chapter_break'
			chapterBreak.innerHTML = `<img src="${_row.cdn}/wp-content/projects/2024/whatsapp-parallax-header/separator.webp">`
			d.parentNode.replaceChild(chapterBreak, d)
		})
	},

	addPullquoteIcons() {
		const pullquotes = document.querySelectorAll('.pullquote')
		pullquotes.forEach((pq, i) => {
			const iconIdx = i % 3 + 1
			const icon = document.createElement('img')
			const blockquote = pq.querySelector('blockquote')
			icon.src = `${_row.cdn}/wp-content/projects/2024/whatsapp-parallax-header/notification-${iconIdx}.webp`
			blockquote.insertAdjacentElement('beforeend', icon)
			pq.classList.add('pullquote-flourish')
		})
	},

	/************************* UTILITIES *************************/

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

export default ParallaxHeader
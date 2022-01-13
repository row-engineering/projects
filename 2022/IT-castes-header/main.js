(function() {
	const ParallaxHeader = {
		init() {
			// if the connection is slow, skip parallax to keep the page lightweight
			const connection = navigator.connection || false;
			const slowNetwork = connection && (connection.effectiveType.indexOf('3g') > -1 || connection.effectiveType.indexOf('2g') > -1)
			// if the user has selected that they prefer reduced motion, skip parallax
			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			if (slowNetwork || reducedMotion) {
				return
			}

			this.container = document.querySelector('.image__wrapper.parallax')
			if (!this.container) return

			const min = location.host.split('.')[1] === 'org' ? '.min' : ''
			this.loadScript( `rellax/rellax${min}.js`, this.run )
		},

		run() {
			document.body.classList.add('parallax-header')
			this.addImgLayers()
			this.rellax = new Rellax('.parallax-header__layer')
		},

		addImgLayers() {
			// add layers
			const layersCount = 4
			const layerNames = ['background', 'keys-1', 'keys-2', 'keys-3']
			const layerMvmts = [0, 2, 4, 6]
			for (let i = 1; i <= layersCount; i++) {
				const img = document.createElement('div')
				const path = '/wp-content/projects/2022/IT-castes-header/assets'
				const file = layerNames[i - 1]
				const ext = i === 1 ? 'jpg' : 'png'
        const bkpt = !r.isDesktop() && innerHeight > innerWidth ? 'mobile' : 'desktop'
				img.style.backgroundImage = `url(${path}/${file}-${bkpt}.${ext})`
				img.dataset.rellaxSpeed = layerMvmts[i - 1]
        img.className = 'parallax-header__layer'
				this.container.insertAdjacentElement('beforeend', img)
			}

			// update lazy load classes
			const llContainer = this.container.closest('.unloaded')
			if (llContainer) {
				llContainer.classList.add('loaded')
				llContainer.classList.remove('unloaded')
				llContainer.classList.remove('preload')
			}

			// remove parallax classes
			// this.container.classList.remove('parallax')
			// this.container.parentElement.classList.remove('image-container--parallax')
			// window.dispatchEvent( new Event('parallaxdestroy') )

			// // remove fallback image
			// const pic = this.container.querySelector('picture') || this.container.querySelector('img')
			// if (pic) this.container.removeChild(pic)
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

	ParallaxHeader.init()
}())
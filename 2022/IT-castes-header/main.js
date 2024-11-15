// https://restofworld.org/2022/tech-india-caste-divides/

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

			this.container = document.querySelector('.post-header__image .image__wrapper')
			if (!this.container) return

			const min = location.host.split('.')[1] === 'org' ? '.min' : ''
			this.loadScript( `rellax/rellax.row${min}.js`, this.run )
		},

		run() {
			document.body.classList.add('parallax-header')

      this.breakpoint = this.getBreakpoint()
      this.layers = document.getElementsByClassName('parallax-header__layer')

			this.addImgLayers()
      this.addResizeListener()

      this.rellax = new Rellax('.parallax-header__layer')
		},

		addImgLayers() {
			// add layers
			const layersCount = 4
			const layerNames = ['background', 'keys-1', 'keys-2', 'keys-3']
			const layerMvmts = [[0, 0], [4, 6], [7, 9], [10, 12]]
			for (let i = 1; i <= layersCount; i++) {
				const img = document.createElement('div')
				const path = '/wp-content/projects/2022/IT-castes-header/assets'
				const file = layerNames[i - 1]
				const ext = i === 1 ? 'jpg' : 'png'
				img.style.backgroundImage = `url(${path}/${file}-${this.breakpoint}.${ext})`
				img.dataset.rellaxSpeed = layerMvmts[i - 1][0]
				img.dataset.rellaxMobileSpeed = layerMvmts[i - 1][1]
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
		},

    addResizeListener() {
      window.addEventListener('debouncedresize', () => this.updateLayerSrcs())
    },

    updateLayerSrcs() {
      const breakpoint = this.getBreakpoint()
      if (breakpoint !== this.breakpoint) {
        Array.from(this.layers).forEach(l => {
          l.style.backgroundImage = l.style.backgroundImage.replace(`-${this.breakpoint}.`, `-${breakpoint}.`)
        })
        this.breakpoint = breakpoint
      }
    },

    getBreakpoint() {
      return r.isMobile() && innerHeight > innerWidth ? 'mobile' : 'desktop'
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
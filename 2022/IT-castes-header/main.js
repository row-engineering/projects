(function() {
	const ParallaxHeader = {
		init() {
			this.container = document.querySelector('.image__wrapper.parallax')

			if (!this.container) return

			this.container.style.alignItems = 'flex-start'
			this.parallax()
		},

		parallax() {
			// if the connection is slow, skip parallax to keep the page lightweight
			const connection = navigator.connection || false;
			const slowNetwork = connection && (connection.effectiveType.indexOf('3g') > -1 || connection.effectiveType.indexOf('2g') > -1)
			// if the user has selected that they prefer reduced motion, skip parallax
			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			if (slowNetwork || reducedMotion) {
				return
			}

			const script = document.createElement('script')
			script.src = '/wp-content/themes/orbis/static-assets/js/vendor/parallax.js'
			script.onload = this.addParallaxLayers.bind(this)
			document.body.insertAdjacentElement('beforeend', script)
		},

		addParallaxLayers() {
			// add layers
			const layersCount = 4
			const layerNames = ['background', 'keys-1', 'keys-2', 'keys-3']
			const layerMvmts = [.05, .35, .45, .75]
			for (let i = 1; i <= layersCount; i++) {
				const img = document.createElement('img')
				const path = '/wp-content/projects/2022/IT-castes-header/assets'
				const file = layerNames[i - 1]
				const ext = i === 1 ? 'jpg' : 'png'
				img.src = `${path}/${file}-desktop.${ext}`
				img.srcset = `${path}/${file}-desktop.${ext} 2800w, ${path}/${file}-mobile.${ext} 1140w`
				img.sizes = '100vw'
				img.dataset.depth = layerMvmts[i - 1]
				this.container.insertAdjacentElement('beforeend', img)
			}

			// update lazy load classes
			const wrapper = this.container.closest('.unloaded')
			if (wrapper) {
				wrapper.classList.add('loaded')
				wrapper.classList.remove('unloaded')
				wrapper.classList.remove('preload')
			}

			// remove fallback image
			const pic = this.container.querySelector('picture') || this.container.querySelector('img')
			if (pic) this.container.removeChild(pic)

			// init parallax
			const scalarX = r.isMobile() ? 5 : 1
			const scalarY = r.isMobile() ? 8 : 5
			const limitX = r.isMobile() ? 25 : false
			const limitY = r.isMobile() ? 25 : false
			this.parallax = new Parallax(this.container, {
				scalarX,
				scalarY,
				limitX,
				limitY,
				frictionX: .05,
				frictionY: .05
			})
		}
	}

	ParallaxHeader.init()
}())
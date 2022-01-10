(function() {
	const ParallaxHeader = {
		init() {
			this.container = document.querySelector('.image__wrapper.parallax')

			if (!this.container) return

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

			const min = location.host.split('.')[1] === 'org' ? '.min' : ''
			const path = `/wp-content/themes/orbis/static-assets/js/vendor/parallax${min}.js`

			const script = document.createElement('script')
			script.src = path
			script.onload = this.addParallaxLayers.bind(this)
			document.body.insertAdjacentElement('beforeend', script)
		},

		addParallaxLayers() {
			// add layers
			const layersCount = 5
			const layerNames = ['background', 'man', 'keys-1', 'keys-2', 'keys-3']
			const layerMvmts = [.05, .1, .35, .45, .75]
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
			this.parallax = new Parallax(this.container, {
				scalarX: 1,
				scalarY: 5,
				frictionX: .15,
				frictionY: .15,
			})
		}
	}

	ParallaxHeader.init()
}())
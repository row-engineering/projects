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

			this.rellax = new Rellax('.parallax', { horizontal: true })
    },

    addImgLayers() {
      // add layers
      const layers = [
				{
					name: 'bg',
					animClass: '',
					parallax: false,
				},
				{
					name: 'clouds-left-shake',
					animClass: 'sway parallax',
					parallax: [11, 4],
				},
				{
					name: 'clouds-right-shake',
					animClass: 'sway parallax',
					parallax: [-11, -4],
				},
				{
					name: 'earth',
					animClass: 'swell',
					parallax: false,
				},
				{
					name: 'phone',
					animClass: 'bob',
					parallax: false,
				},
				{
					name: 'clouds-left-slow',
					animClass: 'sway parallax',
					parallax: [4, .5],
				},
				{
					name: 'clouds-left-fast',
					animClass: 'sway parallax',
					parallax: [17, 7],
				},
				{
					name: 'clouds-right-slow',
					animClass: 'sway parallax',
					parallax: [-4, -.5],
				},
				{
					name: 'clouds-right-fast',
					animClass: 'sway parallax',
					parallax: [-17, -7],
				},
			]

      layers.forEach((layer, i) => {
				const imgContainer = document.createElement('div')
				const img = document.createElement('div')
				const path = '/wp-content/projects/2024/whatsapp-parallax-header/takeover/assets'
        const ext = i === 0 ? 'jpg' : 'png'
        img.style.backgroundImage = `url(${path}/${layer.name}-${this.breakpoint}.${ext})`

				if (layer.parallax) {
					imgContainer.dataset.rellaxSpeed = layer.parallax[0]
					imgContainer.dataset.rellaxMobileSpeed = layer.parallax[1]
					imgContainer.dataset.rellaxVerticalScrollAxis = 'x'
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
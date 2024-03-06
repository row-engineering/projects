(function() {
	const FacialRecHeader = {
		layers: [0, 0, 0, 3, 6],

		init() {
			this.header = document.querySelector('.post-header--conveyor')
			if (this.header) {
				this.insertTransparentLayers()
				this.addAnimationListeners()
			}
		},

		insertTransparentLayers() {
			const headerImgs = this.header.querySelectorAll('.conveyor-screen__asset .image__wrapper')
			headerImgs.forEach((img, idx) => {
				if (this.layers[idx]) {
					for (let i = 1, l = this.layers[idx]; i <= l; i++) {
						const layerHTML = `<div class="targeting-layer" style="background-image: url(/wp-content/projects/2024/facial-recognition/layers/squares-${idx + 1}-${i}.png)"></div>`
						img.insertAdjacentHTML('beforeend', layerHTML)
					}
					img.classList.add('js-animate')
				}
			})
		},

    addAnimationListeners() {
      const observer = new IntersectionObserver((entries) => {
        const entry = entries[0]
				const el = entry.target
        if (entry.isIntersecting) {
          el.classList.add('animating')
				} else {
          el.classList.remove('animating')
        }
      }, { threshold: .01, rootMargin: '34%' })

      const firstInteractionCB = () => {
				const animatableImgs = this.header.querySelectorAll('.conveyor-screen__asset .image__wrapper.js-animate')
				animatableImgs.forEach(el => {
					if (r.inView(el)) {
						r.classList.add('animating')
					}
					observer.observe(el)
				})
        window.removeEventListener('scroll', firstInteractionCB)
      }

      window.addEventListener('scroll', firstInteractionCB)
    }
	}

	FacialRecHeader.init()
}())
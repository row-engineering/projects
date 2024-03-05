(function() {
	const FacialRecHeader = {
		layers: [0, 0, 0, 4, 4],

		init() {
			this.header = document.querySelector('.post-header--conveyor')
			if (this.header) {
				this.insertTransparentLayers()
				// this.addAnimationListeners()
			}
		},

		insertTransparentLayers() {
			const headerImgs = this.header.querySelectorAll('.conveyor-screen__asset .image__wrapper')
			headerImgs.forEach((img, idx) => {
				if (this.layers[idx]) {
					for (let i = 1, l = this.layers[idx]; i <= l; i++) {
						const layerHTML = `<div class="targeting-layer" style="background-image: url(/wp-content/projects/2024/facial-recognition/layers/facial-rec-header-${idx + 1}-squares-${i}.png)"></div>`
						img.insertAdjacentHTML('beforeend', layerHTML)
					}
					// img.classList.add('animatable')
				}
			})
		},

    // addAnimationListeners() {
    //   const observer = new IntersectionObserver((entries) => {
    //     const entry = entries[0]
    //     if (entry.intersectionRatio === 0) {
    //       el.classList.remove('animating')
    //       return false
    //     } else {
    //       const el = entry.target
    //       el.classList.add('animating')
    //     }
    //   }, { threshold: .35 })

    //   const firstInteractionCB = () => {
		// 		const animatableImgs = this.header.querySelectorAll('.conveyor-screen__asset .image__wrapper.animatable')
		// 		animatableImgs.forEach(el => observer.observe(el))
    //     window.removeEventListener('scroll', firstInteractionCB)
    //   }

    //   window.addEventListener('scroll', firstInteractionCB)
    // }
	}

	FacialRecHeader.init()
}())
(function() {
	const ConveyorHeader = {
		checkForGallery() {
			this.gallery = document.querySelector('.sift:first-child')
			if (this.gallery) {
				this.init()
			} else {
				let count = 0
				const interval = setInterval(() => {
					count++
					this.gallery = document.querySelector('.sift:first-child')
					if (this.gallery || count > 10) {
						clearInterval(interval)
						if (this.gallery) {
							this.init()
						}
					}
				}, 100)
			}
		},

		init() {
			document.body.classList.add('conveyor-header')
			
			const postHeader = document.querySelector('.post-header')
			postHeader.insertAdjacentElement('beforebegin', this.gallery)

			LazyLoad.observe()
			
			const rect = this.gallery.getBoundingClientRect()
			if (rect.top < 0 && rect.bottom >= windowHeight) {
				this.gallery.classList.add('sift--fixed')
			}
		}
	}

	ConveyorHeader.checkForGallery()
}())
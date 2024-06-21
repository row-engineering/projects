import Lightbox from '../../code/lightbox/main'

(function() {
	const PhotoEssay = {
		init() {
			this.insertContainers()

			// if (window.LazyLoad) {
			// 	LazyLoad.observe()
			// } else {
			// 	window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			// }

			Lightbox.init()
		},

		insertContainers() {
			const blocks = document.querySelectorAll('.post-content > *')
			blocks.forEach(b => {
				const container = document.createElement('div')
				container.className = this.getContainerClasses(b)				
				b.insertAdjacentElement('beforebegin', container)
				container.insertAdjacentElement('afterbegin', b)
			})
		},

		getContainerClasses(block) {
			let classes = 'essay__block'
			const portraitImgs = block.querySelectorAll('.image--portrait')
			if (portraitImgs.length > 1) {
				classes += ` essay__block--portrait-gallery essay__block--portrait-gallery-${portraitImgs.length}`
			}
			return classes
		}
	}

	PhotoEssay.init()
}())
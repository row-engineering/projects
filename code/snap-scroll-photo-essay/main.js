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
				container.className = 'essay__block'
				b.insertAdjacentElement('beforebegin', container)
				container.insertAdjacentElement('afterbegin', b)
			})
		}
	}

	PhotoEssay.init()
}())
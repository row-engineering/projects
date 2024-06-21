import Lightbox from '../../code/lightbox/main'

(function() {
	const PhotoEssay = {
		init() {
			this.modifyHeader()
			this.insertContainers()

			// if (window.LazyLoad) {
			// 	LazyLoad.observe()
			// } else {
			// 	window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			// }

			Lightbox.init()
		},

		modifyHeader() {
			this.switchFeaturedImage()
			this.moveSubheader()
		},

		switchFeaturedImage() {
			const featuredImage = document.querySelector('.post-header__image')
			if (featuredImage) {
				const sources = featuredImage.querySelectorAll('source')
				const portraitSource = Array.from(sources).filter(s => s.media.indexOf('orientation: portrait') > -1)
				if (portraitSource) {
					const portraitSrcset = portraitSource[0].srcset
					const img = featuredImage.querySelector('img')
					img.srcset = portraitSrcset
					sources.forEach(s => s.remove())
				}
			}
		},

		moveSubheader() {
			const subheader = document.querySelector('.post-subheader')
			const headerText = document.querySelector('.post-header__text')
			if (subheader && headerText) {
				headerText.insertAdjacentElement('beforeend', subheader)
			}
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
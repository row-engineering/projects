(function() {
  const YTJournalists = {
    init() {
			this.galleries = document.querySelectorAll('.gallery')

			this.galleries.forEach(g => {
				this.addGalleryClasses(g)
				this.insertVideos(g)
			})
    },

		addGalleryClasses(gallery) {
			const imageCount = gallery.querySelectorAll('.image').length
			const allPortrait = !gallery.querySelector('.image--landscape')
			if (imageCount === 2 && allPortrait) {
				gallery.classList.add('gallery--narrow')
			}
		},

		insertVideos(gallery) {
			const videoFallbacks = gallery.querySelectorAll('[class*="vimeo-"]')
			videoFallbacks.forEach(img => {
				const idSearch = img.className.match(/vimeo-([\d]+)/)
				if (idSearch) {
					const vimeoID = idSearch[1]
					this.insertVideo(img, vimeoID)
				}
			})
		},

		insertVideo(img, vimeoID) {
			const container = img.querySelector('.image__container')
			if (container) {
				const videoHTML = `
					<iframe width="100%" height="100%" scrolling="no" frameborder="0" data-src="https://player.vimeo.com/video/${vimeoID}?loop=1&amp;playsinline=1&amp;autoplay=1&amp;autopause=0&amp;background=1"></iframe>
				`
				container.insertAdjacentHTML('beforeend', videoHTML)
			}
		}
  }

  YTJournalists.init()
}())
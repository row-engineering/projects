(function() {
	const VideoGallery = {
		init() {
			this.videos = document.querySelectorAll('.video-gallery__video')

			if (!this.videos) return

			const bookmark = this.videos[0].previousElementSibling
			const galleryHTML = `
				<div class="video-gallery">
					<div class="video-gallery__wrapper">
						<div class="video-gallery__container">
						</div>
					</div>
				</div>
			`
			bookmark.insertAdjacentHTML('afterend', galleryHTML)

			this.container = document.querySelector('.video-gallery__container')
			this.activeIdx = 0

			this.initVideoNav()

			this.videos.forEach((video) => {
				this.placeInContainer(video)
				video.addEventListener('click', (e) => this.updateActive(e.currentTarget))
			})
		},

		initVideoNav() {
			this.videos[0].classList.add('video-gallery__video--active')

			if (this.videos[1]) {
				this.videos[1].dataset.dir = 'next'
			}
		},

		placeInContainer(video) {
			video.parentElement.removeChild(video)
			this.container.insertAdjacentElement('beforeend', video)
		},

		updateActive(video) {
			const curr = this.videos[this.activeIdx]
			const dir = video.dataset.dir

			curr.classList.remove('video-gallery__video--active')
			if (curr.nextElementSibling) curr.nextElementSibling.dataset.dir = ''
			if (curr.previousElementSibling) curr.previousElementSibling.dataset.dir = ''

			video.classList.add('video-gallery__video--active')
			if (video.nextElementSibling) video.nextElementSibling.dataset.dir = 'next'
			if (video.previousElementSibling) video.previousElementSibling.dataset.dir = 'prev'

			if (dir === 'next') {
				this.activeIdx++
			} else {
				this.activeIdx--
			}

			let transVal
			if (window.innerWidth < 768) {
				transVal = `calc((33vh + 8px) * -${this.activeIdx})`
			} else if (window.innerWidth < 1224) {
				transVal = this.activeIdx === 0 ? '0' : `calc((300px * -${this.activeIdx}) + 50px)`
			} else {
				transVal = this.activeIdx === 0 ? '0' : `calc((300px * -${this.activeIdx}) + 50vw - 550px)`
			}
			this.container.style.transform = `translateX(${transVal})`
		}
	}

	VideoGallery.init()
})()
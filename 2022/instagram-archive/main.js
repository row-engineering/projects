import config from './config'

(function () {

	const IGArchive = {

		init() {
			this.articleHeader = document.querySelector('header.post-header') || false
			document.body.classList.add('instagram-archive')
			this.loadHeader()
			this.addEventListeners()
		},

		loadHeader() {
			if (!this.articleHeader) return

			let html = '<div id="instagram-header">'
			config.instagramPosts.header.forEach(post => {
				const path = post.path
				const src = `/${config.base}/${path}`

				html += `
				<div class='image__container' data-order=${post.order}>
					<div class='image__wrapper'>
						<img src='${src}'/>
					</div>
				</div>`
			})

			html += '</div>'
			this.articleHeader.insertAdjacentHTML('beforeend', html)
		},

		addEventListeners() {
			const header = document.querySelector('.post-header ')
			const images = document.querySelectorAll('#instagram-header .image__container')

			const unblurImages = function () {
				let size = Math.abs(header.getBoundingClientRect().bottom)
				let increment = size / 240
				images.forEach((image) => {
					let order = image.getAttribute('data-order') || (Math.random() * 10)
					if (Math.abs(header.getBoundingClientRect().top) > (increment * order)) {
						image.style.opacity = 1
						image.style.filter = 'blur(0)'
					} else {
						image.style.opacity = 0
						image.style.filter = 'blur(1.5rem)'
					}
				})
			}
			window.addEventListener('throttledscroll', unblurImages)
		}
	}

	IGArchive.init()
}())
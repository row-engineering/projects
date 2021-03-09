const Lightbox = {
	init() {
		if (document.readyState === 'interactive' || document.readyState === 'complete') {
			if (typeof this.isDOMReady !== 'undefined') {
				clearInterval(this.isDOMReady)
			}

			document.body.classList.add('simple-lightbox')

			this.createLightboxContainer()
			this.saveSelectors()
			this.addExpandListeners()
			this.addCloseListeners()
		} else {
			if (typeof this.isDOMReady === 'undefined') {
				this.isDOMReady = setInterval(() => Lightbox.init(), 100)
			}
		}
	},

	saveSelectors() {
		this.lightbox = document.querySelector('.lightbox')
		this.lightboxContainer = document.querySelector('.lightbox__container')
		this.closeBtn = document.querySelector('.lightbox__button--close')
	},

	createLightboxContainer() {
		const lightboxHTML = `
			<div class="lightbox">
				<div class="lightbox__container"></div>
				<button class="lightbox__button lightbox__button--close" aria-label="close lightbox"></button>
			</div>
		`
		const main = document.querySelector('main#content')
		main.insertAdjacentHTML('beforeend', lightboxHTML)
	},

	addExpandListeners() {
		const images = document.querySelectorAll('.image .image__container')
		if (images) {
			images.forEach(image => {
				image.addEventListener('click', (e) => this.openLightbox(e))
			})
		}
	},

	addCloseListeners() {
		this.closeBtn.addEventListener('click', () => this.close())

		window.addEventListener('keyup', e => {
			if (e.key === 'Escape') {
				this.close()
			}
		})
	},

	openLightbox(e) {
		this.clearLightbox()
		this.fillLightbox(e)

		this.lightbox.classList.add('lightbox--open')
		document.body.classList.add('lightbox-open')
	},

	clearLightbox() {
		this.lightboxContainer.innerHTML = ''
	},

	fillLightbox(e) {
		const image = e.currentTarget.parentElement
		this.lightboxContainer.insertAdjacentHTML('beforeend', image.outerHTML)
	},

	close() {
		this.lightbox.classList.remove('lightbox--open')
		document.body.classList.remove('lightbox-open')
	}
}

Lightbox.init()

export default Lightbox
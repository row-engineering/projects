const Lightbox = {
	init(containerClass) {
		if (document.readyState === 'interactive' || document.readyState === 'complete') {
			if (typeof this.isDOMReady !== 'undefined') {
				clearInterval(this.isDOMReady)
			}

			document.body.classList.add('simple-lightbox')
			this.containerClass = containerClass ? containerClass : ''

			this.createLightboxContainer()
			this.saveSelectors()
			this.addExpandListeners()
			this.addCloseListeners()
		} else {
			if (typeof this.isDOMReady === 'undefined') {
				this.isDOMReady = setInterval(() => Lightbox.init(containerClass), 100)
			}
		}
	},

	createLightboxContainer() {
		const lightboxHTML = `
			<div class="lightbox">
				<div class="lightbox__container"></div>
				<button class="lightbox__button lightbox__button--close" aria-label="close lightbox">
					<svg><use xlink:href="#X"></use></svg>
				</button>
			</div>
		`
		const main = document.querySelector('main#content')
		main.insertAdjacentHTML('beforeend', lightboxHTML)
	},

	saveSelectors() {
		this.lightbox = document.querySelector('.lightbox')
		this.lightboxContainer = document.querySelector('.lightbox__container')
		this.closeBtn = document.querySelector('.lightbox__button--close')
	},

	addExpandListeners() {
		const media = document.querySelectorAll(`${this.containerClass} .image:not(.post-header__image):not(.recirc-story__image) .image__container, ${this.containerClass} video, ${this.containerClass} iframe[data-src*="vimeo"], ${this.containerClass} iframe[src*="vimeo"]`)
		if (media) {
			media.forEach(item => {
				if (item.nodeName === 'IFRAME') {
					item = item.nextElementSibling // iframe cover
				}
				if (item.nodeName === 'VIDEO' || item.classList.contains('youtube')) {
					item.nextElementSibling.addEventListener('click', (e) => this.openLightbox(e)) //play button
				}
				
				item.addEventListener('click', (e) => this.openLightbox(e))
			})
		}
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
		let clone
		if (image.classList.contains('youtube')) {
			clone = image.cloneNode(false)
		} else {
			clone = image.cloneNode(true)
		}
		const img = clone.querySelector('img')

		clone.classList.add('lightbox-img')
		if (img) {
			img.sizes = '(min-width: 1200px) 1000px, (min-width: 768px) calc(100vw - 200px), calc(100vw - 80px)'

			if (img.style.width) {
				img.style.width = ''
			}
			if (img.style.height) {
				img.style.height = ''
			}

			if (img.dataset.lightboxSrc || img.dataset.lightboxSrcset) {
				if (img.dataset.lightboxSrc) {
					img.src = img.dataset.lightboxSrc
				}
				if (img.dataset.lightboxSrcset) {
					img.srcset = img.dataset.lightboxSrcset
				}
			}
		} else {
			const video = clone.querySelector('video')
			if (video) {
				video.setAttribute('controls','controls')   
				video.setAttribute('width', '100%')
			} else {
				if (clone.classList.contains('youtube')) {
					clone.classList.remove('image')
					clone.innerHTML = `<iframe src="https://www.youtube.com/embed/${clone.dataset.id}" width="100%" frameborder="0" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
				} else {
					const vimeo = clone.querySelector('iframe')
					if (vimeo) {
						let link = new URL((vimeo.src || vimeo.dataSrc))
						if (link) {
							vimeo.src = link.origin + link.pathname + '?loop=1&playsinline=1&autoplay=1&autopause=0'
						}
					}	
				}
			}
		}

		this.lightboxContainer.insertAdjacentElement('beforeend', clone)
	},

	addCloseListeners() {
		this.closeBtn.addEventListener('click', () => this.close())

		window.addEventListener('click', e => {
			if ( e.target.closest('.lightbox--open') && !e.target.closest('.image') && !e.target.closest('video') && !e.target.closest('iframe') ) {
				this.close()
			}
		})

		window.addEventListener('keyup', e => {
			if (e.key === 'Escape') {
				this.close()
			}
		})
	},

	close() {
		this.lightbox.classList.remove('lightbox--open')
		document.body.classList.remove('lightbox-open')
		if (this.lightbox.querySelector('video, iframe')) {
			this.clearLightbox()
		}
	}
}

export default Lightbox
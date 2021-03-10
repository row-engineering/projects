(function() {
	const LightboxGallery = {
		init() {
			document.body.classList.add('lightbox-gallery')

			this.createLightboxContainer()
			this.createLightboxExpandButtons()
			this.saveSelectors()
			this.addLightboxNavListeners()
		},

		saveSelectors() {
			this.lightbox = document.querySelector('.lightbox')
			this.lightboxContainer = document.querySelector('.lightbox__container')
			this.lightboxNav = document.querySelector('.lightbox__nav')
			this.prevBtn = document.querySelector('.lightbox__button--prev')
			this.nextBtn = document.querySelector('.lightbox__button--next')
			this.closeBtn = document.querySelector('.lightbox__button--close')
		},

		createLightboxContainer() {
			const lightboxHTML = `
				<div class="lightbox">
					<div class="lightbox__container"></div>
					<div class="lightbox__nav"></div>
					<button class="lightbox__button lightbox__button--prev"><</button>
					<button class="lightbox__button lightbox__button--next">></button>
					<button class="lightbox__button lightbox__button--close" aria-label="close lightbox"></button>
				</div>
			`
			const main = document.querySelector('main#content')
			main.insertAdjacentHTML('beforeend', lightboxHTML)
		},

		createLightboxExpandButtons() {
			const subjects = document.querySelectorAll('.list-item')
			subjects.forEach(subject => {
				const images = subject.querySelectorAll('.image .image__container')
				if (images) {
					images.forEach((image, idx) => {
						if (idx === 0) {
							const expandButton = '<button class="lightbox__expand meta">View Photos</button>'
							image.insertAdjacentHTML('beforeend', expandButton)
						}

						image.dataset.idx = idx
						image.addEventListener('click', (e) => this.buildLightboxGallery(e))
					})
				}
			})
		},

		addLightboxNavListeners() {
			this.prevBtn.addEventListener('click', () => this.navigate('prev'))
			this.nextBtn.addEventListener('click', () => this.navigate('next'))
			this.closeBtn.addEventListener('click', () => this.close())

			window.addEventListener('keyup', e => {
				if (e.key === 'ArrowLeft' && this.idx > 0) {
					this.navigate('prev')
				} else if (e.key === 'ArrowRight' && this.idx < this.total - 1) {
					this.navigate('next')
				} else if (e.key === 'Escape') {
					this.close()
				}
			})
		},

		buildLightboxGallery(e) {
			this.clearGallery()
			this.fillGallery(e)

			this.lightbox.classList.add('lightbox--open')
		},

		clearGallery() {
			this.lightboxContainer.innerHTML = ''
			this.lightboxNav.innerHTML = ''
		},

		fillGallery(e) {
			const clickedImage = e.currentTarget
			const currentIdx = parseInt(clickedImage.dataset.idx)
			const subject = clickedImage.closest('.list-item')
			const images = subject.querySelectorAll('.image')
			images.forEach((image, idx) => {
				const currentClass = idx === currentIdx ? 'current' : ''
				const buttonHTML = `<div class="lightbox__nav-dot ${currentClass}" data-idx="${idx}"></div>`
				this.lightboxContainer.insertAdjacentHTML('beforeend', image.outerHTML)
				this.lightboxNav.insertAdjacentHTML('beforeend', buttonHTML)
			})
			this.total = images.length
			this.idx = currentIdx
			this.navigate()
		},

		navigate(direction = false) {
			if (direction === 'next') {
				this.idx++
			} else if (direction === 'prev') {
				this.idx--
			}
			this.lightboxContainer.style.transform = `translateX(calc(-100vw * ${this.idx}))`
			this.setActiveDot()
			this.checkNavButtons()
		},

		setActiveDot() {
			const oldDot = document.querySelector('.lightbox__nav-dot.current')
			const newDot = document.querySelector(`.lightbox__nav-dot[data-idx="${this.idx}"]`)
			oldDot.classList.remove('current')
			newDot.classList.add('current')
		},

		checkNavButtons() {
			if (this.idx === 0) {
				this.prevBtn.classList.add('disabled')
				this.nextBtn.classList.remove('disabled')
			} else if (this.idx === this.total - 1) {
				this.prevBtn.classList.remove('disabled')
				this.nextBtn.classList.add('disabled')
			} else {
				this.prevBtn.classList.remove('disabled')
				this.nextBtn.classList.remove('disabled')
			}
		},

		close() {
			this.lightbox.classList.remove('lightbox--open')
		}
	}

	LightboxGallery.init()
}())
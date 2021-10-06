(function() {

	const PhotoEssay = {

		init() {
			this.groupContent()
			this.initLazyLoad()
			this.saveEls()
			this.scrollListener()
		},

		groupContent() {
			const galleries = document.querySelectorAll('.gallery.gallery--conveyor')
			galleries.forEach(gallery => {
				const customClasses = [...gallery.classList].filter(c => c.indexOf('gallery') !== 0)
				const customClasslist = customClasses.join(' ')

				let screensHTML = ''
				const screens = gallery.querySelectorAll('.gallery__image')
				screens.forEach(screen => {
					// override size styles set by gallery JS
					const img = screen.querySelector('img')
					img.style = ''
					img.sizes = img.closest('.image').classList.contains('image--landscape') ? '(orientation: portrait) 300vw, 100vw' : '(orientation: portrait) 100vw, 50vw'

					const imageHTML = screen.querySelector('.image').outerHTML
					const caption = screen.querySelector('.blocks-gallery-item__caption')
					const captionHTML = caption ? `<div class="sift-screen__text-container">${caption.innerHTML}</div>` : ''
					screensHTML += `
					<div class="sift-screen">
						<div class="sift-screen__asset">${imageHTML}</div>
						<div class="sift-screen__text">${captionHTML}</div>
					</div>
					`
				})

				gallery.outerHTML = `<div class="sift ${customClasslist}">${screensHTML}</div>`
			})
		},

		initLazyLoad() {
			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				const interval = setInterval(() => {
					if (window.LazyLoad) {
						LazyLoad.observe()
						clearInterval(interval)
					}
				}, 300)
			}
		},

		saveEls() {
			this.els = []

			document.querySelectorAll('.sift').forEach(sift => {
				this.els.push({
					container: sift,
					screens: sift.querySelectorAll('.sift-screen')
				})
			})
		},

		scrollListener() {
			let windowHeight = window.innerHeight

			window.addEventListener('scroll', () => {
				this.els.forEach(sift => {
					const container = sift.container
					const rect = container.getBoundingClientRect()

					if (rect.top <= 0 && rect.bottom >= windowHeight) {
						container.classList.add('sift--fixed')
						const screens = sift.screens
						screens.forEach(screen => {
							const rect2 = screen.getBoundingClientRect()
							if (rect2.top <= (windowHeight / 5) && rect2.bottom > 0) {
								screen.classList.add('sift-screen--active')
							} else {
								screen.classList.remove('sift-screen--active')
							}
						})
					} else {
						container.classList.remove('sift--fixed')
					}
				})
			})

			window.addEventListener('debouncedresize', () => {
				windowHeight = window.innerHeight
			})
		}
	}

	PhotoEssay.init()
}())
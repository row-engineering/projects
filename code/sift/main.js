import throttle from  '../../shared/utils/throttle'

(function() {

	const PhotoEssay = {

		init() {
			this.groupContent()
			this.saveEls()
			this.scrollListener()
			// this.loadScript( 'rellax/rellax.min.js', this.initParallax )
		},

		groupContent() {
			const galleries = document.querySelectorAll('.gallery')
			galleries.forEach(gallery => {
				let screensHTML = ''

				const screens = gallery.querySelectorAll('.gallery__image')
				screens.forEach(screen => {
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

				gallery.outerHTML = `<div class="sift">${screensHTML}</div>`
			})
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
			const windowHeight = window.innerHeight

			window.addEventListener('scroll', () => {
				this.els.forEach(sift => {
					const container = sift.container
					const rect = container.getBoundingClientRect()

					if (rect.top < 10 && rect.bottom >= (windowHeight / 5)) {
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


		},

		initParallax() {
			this.rellax = new('.rellax')
		},

		loadScript(script, callback) {
			const el = document.createElement('script')
			const self = this
			el.src = '/wp-content/projects/vendor/' + script
			el.onload = function(){
				callback.bind(self).call()
			}
			document.body.insertAdjacentElement('beforeend', el)
		}
	}

	PhotoEssay.init()
}())
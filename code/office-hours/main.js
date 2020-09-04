import ajax from '../../shared/utils/ajax'

(function() {
	const OfficeHours = {
		init() {
			this.container = document.querySelector('.image__wrapper.parallax')

			if (!this.container) return

			this.switchMasthead()
			this.parallax()
			this.arrangeHeader()

			// this.srcset = this.getImgSrcset()

			// this.amendReadingHeader()
		},

		switchMasthead() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.querySelector('.masthead').style.visibility = 'visible'
		},

		parallax() {
			const min = location.host.split('.')[1] === 'org' ? '.min' : ''
			const path = `/wp-content/themes/orbis/static-assets/js/vendor/parallax${min}.js`

			const script = document.createElement('script')
			script.src = path
			script.onload = this.addParallaxLayers.bind(this)
			document.body.insertAdjacentElement('beforeend', script)
		},

		addParallaxLayers() {
			// add layers
			const layersCount = 3
			for (let i = 1; i <= layersCount; i++) {
				const img = document.createElement('img')
				const path = '/wp-content/projects/code/office-hours/assets'
				img.src = `${path}/office_hours_desktop_${i}.png`
				img.srcset = `${path}/office_hours_desktop_${i}.png 2800w, ${path}/office_hours_mobile_${i}.png 1200w`
				img.sizes = '100vw'
				img.dataset.depth = i === 1 ? 0.1 : i * 0.2;
				this.container.insertAdjacentElement('beforeend', img)
			}

			// update lazy load classes
			const wrapper = this.container.closest('.unloaded')
			if (wrapper) {
				wrapper.classList.add('loaded')
				wrapper.classList.remove('unloaded')
				wrapper.classList.remove('preload')
			}

			// remove fallback image
			const pic = this.container.querySelector('picture') || this.container.querySelector('img')
			if (pic) this.container.removeChild(pic)

			// init parallax
			this.parallax = new Parallax(this.container)
		},

		arrangeHeader() {
			const headshot = document.querySelector('.post-content .image--float:first-child')
			const info = headshot.nextElementSibling
			const header = document.querySelector('.post-header__text')

			const headerContents = header.innerHTML
			header.innerHTML = ''
			header.innerHTML = `<div class="office-hours__header">${headerContents}</div>`

			const div = document.createElement('div')
			div.className = 'office-hours__expert'
			div.insertAdjacentElement('afterbegin', headshot)
			div.insertAdjacentElement('beforeend', info)
			header.insertAdjacentElement('beforeend', div)

			const img = headshot.querySelector('img')
			if (img) img.setAttribute('sizes', '(min-width: 992px) 200px, (min-width: 768px) 150px, 110px')
		},

		amendReadingHeader() {
			const readingHeader = document.querySelector('div.reading-header h2') || false
			if (readingHeader) {

				const headerImg = document.querySelector('figure.post-header__image img') || false
				if (headerImg) {
					let imgUrl = ''
					const interval = window.setInterval(function() {
						try {
							imgUrl = window.schema.NewsArticle.image.url
							clearInterval(interval)
							OfficeHours.addImage(readingHeader, imgUrl)
						} catch(e) {}
					}, 300)
				}
			}
		},

		addImage(el, imgUrl) {
			const div = document.createElement( 'div' )
			div.id = 'office-hours-image'
			div.className = 'office-hours-image'
			div.innerHTML = `<img src="${imgUrl}" srcset="${this.srcset}" sizes="(min-width: 992px) 120px, 0px"/>`

			el.parentNode.insertBefore( div, el )
		}
	}

	OfficeHours.init()
}())
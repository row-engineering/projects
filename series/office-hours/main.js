// https://restofworld.xyz/2020/office-hours-2/

(function() {
	const OfficeHours = {
		init() {
			this.container = document.querySelector('.image__wrapper.parallax')

			if (!this.container) return

			this.switchMasthead()
			this.parallax()
			this.arrangeHeader()
			this.formatQuestioneer()
			this.amendReadingHeader()
		},

		switchMasthead() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.querySelector('.masthead').style.visibility = 'visible'
		},

		parallax() {
			// if the connection is slow, skip parallax to keep the page lightweight
			const connection = navigator.connection || false;
			const slowNetwork = connection && (connection.effectiveType.indexOf('3g') > -1 || connection.effectiveType.indexOf('2g') > -1)
			// if the user has selected that they prefer reduced motion, skip parallax
			const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			if (slowNetwork || reducedMotion) {
				this.handleFallbackImg()
				return
			}

			const min = location.host.split('.')[1] === 'org' ? '.min' : ''
			const path = `/wp-content/themes/orbis/static-assets/js/vendor/parallax${min}.js`

			const script = document.createElement('script')
			script.src = path
			script.onload = this.addParallaxLayers.bind(this)
			document.body.insertAdjacentElement('beforeend', script)
		},

		addParallaxLayers() {
			// add layers
			const layersCount = 6
			const layerMvmts = [.05, .35, .2, .45, 1, .05]
			for (let i = 1; i <= layersCount; i++) {
				const img = document.createElement('img')
				const path = '/wp-content/projects/series/office-hours/assets'
				const ext = i === 1 ? 'jpg' : 'png'
				img.src = `${path}/office_hours_desktop-${i}.${ext}`
				img.srcset = `${path}/office_hours_desktop-${i}.${ext} 2800w, ${path}/office_hours_mobile-${i}.${ext} 1200w`
				img.sizes = '100vw'
				img.dataset.depth = layerMvmts[i - 1]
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
			this.parallax = new Parallax(this.container, {
				scalarX: 5,
				scalarY: 3,
				frictionX: .05,
				frictionY: .03,
			})
		},

		arrangeHeader() {
			// fetch elements
			const headshot = document.querySelector('.post-content .image--float:first-child')
			const info = headshot.nextElementSibling
			const header = document.querySelector('.post-header')
			const headerText = header.querySelector('.post-header__text')

			// wrap rubric, title & dek in container div
			const headerContents = headerText.innerHTML
			headerText.innerHTML = ''
			headerText.innerHTML = `<div class="office-hours__header">${headerContents}</div>`

			// move expert headshot & info into the header
			const div = document.createElement('div')
			div.className = 'office-hours__expert'
			div.insertAdjacentElement('afterbegin', headshot)
			div.insertAdjacentElement('beforeend', info)
			headerText.insertAdjacentElement('beforeend', div)

			// wrap the header text in a container
			const wrapper = document.createElement('div')
			wrapper.className = 'post-header__text-wrapper'
			header.insertAdjacentElement('afterbegin', wrapper)
			header.removeChild(headerText)
			wrapper.insertAdjacentElement('afterbegin', headerText)

			// update the headshot sizes attribute
			const img = headshot.querySelector('img')
			if (img) img.setAttribute('sizes', '(min-width: 992px) 200px, (min-width: 768px) 150px, 110px')
		},

		formatQuestioneer() {
			const questioneers = document.querySelectorAll('.post-content h3 + h4')
			questioneers.forEach(q => {
				let parts = q.innerText.split('/')
				parts = parts.map((p, i) => {
					const classAttr = i === 0 ? '' : 'class="meta"'
					return `<span ${classAttr}> ${p.trim()}</span>`
				})
				q.innerHTML = parts.join('')
			})
		},

		amendReadingHeader() {
			const readingHeader = document.querySelector('div.reading-header h2') || false
			if (readingHeader) {

				const headshot = document.querySelector('.office-hours__expert img') || false
				if (headshot) {
					const src = headshot.src || headshot.dataset.src
					const srcset = headshot.srcset || headshot.dataset.srcset

					const div = document.createElement( 'div' )
					div.className = 'reading-header__image'
					div.innerHTML = `<img src="${src}" srcset="${srcset}" sizes="(min-width: 992px) 120px, 0px"/>`

					readingHeader.parentNode.insertBefore(div, readingHeader)
				}
			}
		},

		handleFallbackImg() {
			const path = '/wp-content/projects/series/office-hours/assets'
			this.container.innerHTML = `
				<img src="${path}/office_hours_mobile.jpg"
						 srcset="${path}/office_hours_desktop.jpg 2800w, ${path}/office_hours_mobile.jpg 800w"
						 sizes="100vw"
				/>
			`
			const wrapper = document.querySelector('.post-header__image')
			if (wrapper.classList.contains('unloaded')) {
				wrapper.classList.remove('unloaded')
				wrapper.classList.remove('preload')
				wrapper.classList.add('loaded')
			}
			const headerText = document.querySelector('.post-header__text')
			headerText.classList.add('no-parallax')
			wrapper.classList.add('no-parallax')
		}
	}

	OfficeHours.init()
}())
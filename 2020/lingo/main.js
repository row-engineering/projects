(function() {
	const Lingo = {
		init() {
			// custom header
			this.header = document.querySelector('.post-header')
			this.image = document.createElement('div')
			this.image.className = 'post-header__image'
			this.header.insertAdjacentElement('beforeend', this.image)

			// other customizations
			this.addFeaturedImage()
			this.switchMasthead()
			this.moveMeta()

			// init intersection listeners for desktop scroll
			const isDesktop = window.matchMedia('(min-width: 992px)').matches
			if (isDesktop) this.initStickyImage()

			// init lazy-loading & share btns
			LazyLoad.observe()
			Sharing.customize()
		},

		addFeaturedImage() {
			let image = false
			const interval = window.setInterval(function() {
				try {
					image = window.schema.NewsArticle.image
					clearInterval(interval)
					Lingo.addImage(image.url, image.width)
				} catch(e) {}
			}, 300)
		},

		switchMasthead() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.querySelector('.masthead').style.visibility = 'visible'
		},

		moveMeta() {
			const meta = document.querySelector('.post-subheader')
			const introEnd = document.querySelector('.chapter_break')
			introEnd.insertAdjacentElement('beforebegin', meta)
		},

		addImage(url, width) {
			if (this.image.innerHTML !== '') return

			const relativeUrl = '/wp-content/' + url.split('/wp-content/')[1]
			const parts = relativeUrl.split('.')
			const path = parts[0]
			const ext = parts[1]
			const sizes = ['768x432', '1600x900', '2800x1575']

			let srcset = ''
			sizes.forEach(s => {
				const w = parseInt(s.split('x')[0])
				if (width >= w) srcset += `${path}-${s}.${ext} ${w}w,`
			})

			const img = `<img class="featured-image" srcset="${srcset}" src="${path}-768x432.${ext}" sizes="(min-width: 992px) 50vw, 100vw">`
			this.image.innerHTML = img
		},

		initStickyImage() {
			// this.groupEntries()
			
			this.images = document.querySelectorAll('.image--inline img')
			this.entries = document.querySelectorAll('.chapter_break')

			this.addObserver()
		},

		groupEntries() {
			const dividers = document.querySelectorAll('.chapter_break')
			dividers.forEach(d => d.innerHTML = '')
			const content = document.querySelector('.post-content')
			const entries = content.innerHTML.split('<span class="chapter_break"></span>')
			entries.forEach((e, i) => { entries[i] = `<div class="entry">${e}</div>` })
			content.innerHTML = entries.join('<span class="chapter_break"></span>')
		},

		addObserver() {
			const rootMargin = `-${parseInt(window.innerHeight / 4)}px 0px -${parseInt(window.innerHeight / 2.5)}px`
			const observer = new IntersectionObserver(this.onEntry, { rootMargin: rootMargin } )
			this.entries.forEach((e) => observer.observe(e))
		},

		onEntry(entries) {
			entries.forEach((entry) => {
				if (entry.intersectionRatio === 0) {
					return false
				} else {
					const el = entry.target
					let image = false
					let sibling = el.nextElementSibling
					while (sibling.className !== 'chapter_break') {
						if (sibling.classList.contains('image--inline')) {
							image = sibling.querySelector('img')
							sibling.classList.contains('screenshot') ? Lingo.image.classList.add('screenshot') : Lingo.image.classList.remove('screenshot')
							break
						}
						sibling = sibling.nextElementSibling
					}
					if (image) {
						if (!image.src) image.src = image.dataset.src
						if (!image.srcset) image.srcset = image.dataset.srcset
						Lingo.image.innerHTML = image.outerHTML
					}
				}
			})
		}
	}

	Lingo.init()
})()
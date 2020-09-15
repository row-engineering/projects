(function() {
	const Lingo = {
		init() {
			// custom header
			this.header = document.querySelector('.post-header')
			this.headerImg = document.createElement('div')
			this.headerImg.className = 'post-header__image'
			this.header.insertAdjacentElement('beforeend', this.headerImg)

			// other customizations
			this.addFeaturedImage()
			this.switchMasthead()
			this.moveMeta()

			// init intersection listeners for desktop scroll
			const isDesktop = window.matchMedia('(min-width: 992px)').matches
			if (isDesktop) this.initStickyImage()

			// init lazy-loading
			LazyLoad.observe()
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
			if (this.headerImg.innerHTML !== '') return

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
			this.headerImg.innerHTML = img
		},

		initStickyImage() {
			this.groupEntries()
			this.copyImagesToHeader()
			this.addObserver()
		},

		groupEntries() {
			const dividers = document.querySelectorAll('.chapter_break')
			dividers.forEach(d => d.innerHTML = '')	// remove hidden SVG diacritics
			const content = document.querySelector('.post-content')
			const entries = content.innerHTML.split('<span class="chapter_break"></span>')
			let count = 1
			entries.forEach((e, i) => {
				if (e.indexOf('</h2>') >= 0) {	// contains a dictionary entry
					entries[i] = `<div class="lingo-entry" data-idx="${count}">${e}</div>`
					count++
				}
			})
			content.innerHTML = entries.join('<span class="chapter_break"></span>')

			this.entries = document.querySelectorAll('.lingo-entry')
		},

		copyImagesToHeader() {
			this.entries.forEach((e, i) => {
				const figure = e.querySelector('.image--inline')
				if (figure) {
					figure.dataset.idx = i + 1
					this.headerImg.innerHTML += figure.outerHTML
				}
			})
		},

		addObserver() {
			const rootMargin = `-${parseInt(window.innerHeight / 4)}px 0px -${parseInt(window.innerHeight / 2.5)}px`
			const observer = new IntersectionObserver(this.onEntry, { rootMargin: rootMargin } )
			this.entries.forEach((e) => observer.observe(e))
		},

		onEntry(entries) {
			entries.forEach((entry) => {
				if (entry.intersectionRatio > 0) {
					console.log(entry.target, entry.intersectionRatio)
					Lingo.updateActiveEntry(entry.target)
				}
			})
		},

		updateActiveEntry(entry) {
			const idx = entry.dataset.idx
			console.log(idx)

			// update active image
			const entryImg = this.headerImg.querySelector(`figure[data-idx="${idx}"]`)
			if (entryImg) {
				const activeImg = this.headerImg.querySelector('figure.lingo-active') || false
				if (activeImg) activeImg.classList.remove('lingo-active')
				entryImg.classList.add('lingo-active')
			}

			// update active entry
			const activeEntry = document.querySelector('.lingo-entry.lingo-active') || false
			if (activeEntry) activeEntry.classList.remove('lingo-active')
			entry.classList.add('lingo-active')
		}
	}

	Lingo.init()
})()
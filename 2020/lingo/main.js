(function() {
	const Lingo = {
		init() {
			// custom header
			this.header = document.querySelector('.post-header')
			this.headerImg = document.createElement('div')
			this.headerImg.className = 'post-header__image'
			this.header.insertAdjacentElement('beforeend', this.headerImg)

			// other customizations
			this.moveFeaturedImage()
			this.switchMasthead()
			this.moveMeta()

			// init intersection listeners for desktop scroll
			const isDesktop = r.isDesktop()
			if (isDesktop) this.initStickyImage()
			this.addResizeListener()

			// init lazy-loading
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

		moveFeaturedImage() {
			const img = document.querySelector('.post-content > .image--inline:first-child')
			img.dataset.idx = 0
			this.headerImg.insertAdjacentElement('afterbegin', img)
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
				if (i === 0) {	// lingo intro
					entries[i] = `<div class="lingo-intro lingo-entry" data-idx="0">${e}</div>`
				} else if (e.indexOf('</h2>') >= 0) {	// lingo entry
					entries[i] = `<div class="lingo-entry" data-idx="${count}">${e}</div>`
					count++
				}
			})
			content.innerHTML = entries.join('<span class="chapter_break"></span>')

			this.entries = document.querySelectorAll('.lingo-entry')
		},

		copyImagesToHeader() {
			this.entries.forEach(e => {
				const figure = e.querySelector('.image--inline')
				if (figure) {
					const idx = figure.parentElement.dataset.idx
					figure.dataset.idx = idx
					this.headerImg.innerHTML += figure.outerHTML
				}
			})
		},

		addObserver() {
			const rootMargin = '-40% 0px -55%'
			this.observer = this.observer || new IntersectionObserver(this.onEntry, { rootMargin: rootMargin } )
			this.entries.forEach((e) => this.observer.observe(e))
		},

		onEntry(entries) {
			entries.forEach((entry) => {
				if (entry.intersectionRatio > 0) {
					Lingo.updateActiveEntry(entry.target)
				}
			})
		},

		updateActiveEntry(entry) {
			const idx = entry.dataset.idx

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
		},

		addResizeListener() {
			window.addEventListener('debouncedresize', () => {
				const isDesktop = r.isDesktop()
				if (isDesktop) {
					this.entries ? this.addObserver() : this.initStickyImage()
				} else {
					if (this.entries) {
						this.entries.forEach((e) => this.observer.unobserve(e))
					}
				}
			})
		}
	}

	Lingo.init()
})()

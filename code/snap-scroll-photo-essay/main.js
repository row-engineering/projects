(function() {
	const PhotoEssay = {
		init() {
			document.body.classList.add('dark-mode')
			// cheat the reading state, don't show the downpage masthead version
			document.body.classList.add('show-progress')
			document.body.classList.remove('mast-ahoy')

			this.headerLayout()
			this.contentLayout()
			this.mainScrollContainer()
			this.addEvents()
		},

		/*********
		*	HEADER *
		*********/

		headerLayout() {
			this.switchFeaturedImageSrc()
			this.addPhotogByline()
			this.moveSubheader()
			this.addChevron()

			const header = document.querySelector('.post-header')
			header.classList.add('header-ready')
		},

		switchFeaturedImageSrc() {
			const featuredImage = document.querySelector('.post-header__image')
			if (featuredImage) {
				const sources = featuredImage.querySelectorAll('source')
				const portraitSource = Array.from(sources).filter(s => s.media.indexOf('orientation: portrait') > -1)
				if (portraitSource) {
					const portraitSrcset = portraitSource[0].srcset
					const img = featuredImage.querySelector('img')
					img.srcset = portraitSrcset
					sources.forEach(s => s.remove())
				}
			}
		},

		addPhotogByline() {
			const byline = document.querySelector('.post-subheader__byline')
			if (byline) {
				byline.innerHTML = byline.innerHTML.replace('By ', 'Photography by ')
				byline.innerHTML = byline.innerHTML.replace(' and ', '<br/>Text by ')
			}
		},

		moveSubheader() {
			const subheader = document.querySelector('.post-subheader')
			const headerText = document.querySelector('.post-header__text')
			if (subheader && headerText) {
				headerText.insertAdjacentElement('beforeend', subheader)
			}
		},

		addChevron() {
			const headerText = document.querySelector('.post-header__text')
			const chevronHTML = '<div class="post-header__text__chevron"><svg class="chevron"><use xlink:href="#chevron"></use></svg></div>'
			headerText.insertAdjacentHTML('beforeend', chevronHTML)
		},

		/**********
		*	CONTENT *
		**********/

		contentLayout() {
			this.blockContainers()
			this.backToTopBtn()
		},

		blockContainers() {
			const blocks = document.querySelectorAll('.post-content > *')
			blocks.forEach(b => {
				if (b.classList.contains('gallery') && innerWidth < 640) {
					this.handleGalleryImages(b)
				} else {
					this.containBlock(b)
				}
			})
		},

		handleGalleryImages(gallery) {
			// if images won't fit vertically within the viewport on mobile, separate them
			const images = gallery.querySelectorAll('.image')
			if (gallery.querySelector('.image--portrait') || images.length > 2) {
				images.forEach(fig => this.containBlock(fig, gallery))
				gallery.remove()
			} else {
				this.containBlock(gallery)
			}
		},

		containBlock(el, insertionPoint = el) {
			const container = document.createElement('div')
			container.className = 'essay__block'
			insertionPoint.insertAdjacentElement('beforebegin', container)
			container.insertAdjacentElement('afterbegin', el)
		},

		backToTopBtn() {
			const blocks = document.querySelectorAll('.essay__block')
			const lastBlock = Array.from(blocks).pop()
			const buttonHTML = `
				<button class="essay__back-to-top" aria-label="Return to top of article">
					<svg class="chevron"><use xlink:href="#chevron"></use></svg>
					<span class="meta">Back to top</span>
				</button>
			`
			lastBlock.insertAdjacentHTML('beforeend', buttonHTML)
			lastBlock.classList.add('essay__block--last')
		},

		mainScrollContainer() {
			const scrollContainer = document.querySelector('.post-content')
			const masthead = document.querySelector('.masthead')
			const header = document.querySelector('.post-header')
			const footer = document.querySelector('.post-footer')
			const recirc = document.querySelector('.footer-recirc')
			const siteFooter = document.querySelector('.footer')

			scrollContainer.insertAdjacentElement('afterbegin', header)
			scrollContainer.insertAdjacentElement('afterbegin', masthead)
			scrollContainer.insertAdjacentElement('beforeend', footer)
			scrollContainer.insertAdjacentElement('beforeend', recirc)
			scrollContainer.insertAdjacentElement('beforeend', siteFooter)
		},

		/*********
		*	EVENTS *
		*********/

		addEvents() {
			this.mastheadObserver()
			this.backToTopListeners()
			this.keyboardListeners()

			if (window.LazyLoad) {
				this.adjustLazyLoading()
			} else {
				window.addEventListener('lazyloadReady', () => this.adjustLazyLoading())
			}
		},

		mastheadObserver() {
			// position masthead so it can fade in at the footer
			const postHeader = document.querySelector('.post-header')
			const observer1 = new IntersectionObserver(entries => {
				const inView = entries[0].isIntersecting
				inView ? document.body.classList.remove('sticky-masthead') : document.body.classList.add('sticky-masthead')
			}, { threshold: 0.01 })
			observer1.observe(postHeader)

			// fade in sticky masthead at the footer (which includes .post-footer, .footer-recirc, and .footer)
			const postFooter = document.querySelector('.post-footer')
			const observer2 = new IntersectionObserver(entries => {
				const footerView = entries[0].isIntersecting || entries[0].boundingClientRect.top < 0
				footerView ? document.body.classList.add('fadein-masthead') : document.body.classList.remove('fadein-masthead')
			}, { threshold: 0.5 })
			observer2.observe(postFooter)
		},

		backToTopListeners() {
			const btn = document.querySelector('.essay__back-to-top')
			if (btn) {
				const observer = new IntersectionObserver(entries => {
					const inView = entries[0].isIntersecting
					inView ? btn.classList.add('in-view') : btn.classList.remove('in-view')
				})
				observer.observe(btn)

				btn.addEventListener('click', () => { btn.closest('.post-content').scrollTop = 0 })
			}
		},

		keyboardListeners() {
			const postContent = document.querySelector('.post-content')
			window.addEventListener('keyup', e => {
				if (document.activeElement === document.body) {
					if (e.key === 'ArrowRight') {
						postContent.scrollTop += innerHeight
					} else if (e.key === 'ArrowLeft') {
						postContent.scrollTop -= innerHeight
					}
				}
			})
		},

		adjustLazyLoading() {
			const postContent = document.querySelector('.post-content')
			const els = postContent.querySelectorAll('.post-content [data-src]')

			const options = { root: postContent, rootMargin: '100% 0%', threshold: .01 }
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						const el = entries[0].target
						LazyLoad.loadSrc(el)
						observer.unobserve(el)
					}
				})
			}, options)

			els.forEach(el => observer.observe(el))
		}
	}

	PhotoEssay.init()
}())
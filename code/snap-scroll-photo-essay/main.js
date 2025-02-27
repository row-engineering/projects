// https://restofworld.org/2024/cuba-dancers-social-media-restrictions/

(function() {
	const PhotoEssay = {
		init() {
			document.body.classList.add('dark-mode')
			// cheat the reading state, don't show the downpage masthead version
			document.body.classList.add('show-progress')
			document.body.classList.remove('mast-ahoy')

			this.saveSelectors()
			this.headerLayout()
			this.contentLayout()
			this.mainScrollContainer()
			this.addEvents()

			this.container.scrollTop = 0
			this.container.classList.add('essay-ready')
		},

		saveSelectors() {
			this.container  = document.querySelector('.post-content')
			this.header     = document.querySelector('.post-header')
			this.headerText = this.header.querySelector('.post-header__text')
			this.subheader  = document.querySelector('.post-subheader')
			this.footer     = document.querySelector('.post-footer')
		},

		/*********
		*	HEADER *
		*********/

		headerLayout() {
			this.switchFeaturedImageSrc()
			this.addPhotogByline()
			this.moveSubheader()
			this.addChevron()

			this.header.classList.add('header-ready')
		},

		switchFeaturedImageSrc() {
			const featuredImage = this.header.querySelector('.post-header__image')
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
			const byline = this.subheader.querySelector('.post-subheader__byline')
			if (byline) {
				byline.innerHTML = byline.innerHTML.replace('By ', 'Photography by ')
				byline.innerHTML = byline.innerHTML.replace(' and ', '<br/>Text by ')
			}
		},

		moveSubheader() {
			if (this.subheader && this.headerText) {
				this.headerText.insertAdjacentElement('beforeend', this.subheader)
			}
		},

		addChevron() {
			if (this.headerText) {
				const chevronHTML = '<div class="post-header__text__chevron"><svg class="chevron"><use xlink:href="#chevron"></use></svg></div>'
				this.headerText.insertAdjacentHTML('beforeend', chevronHTML)
			}
		},

		/**********
		*	CONTENT *
		**********/

		contentLayout() {
			this.blockContainers()
			this.lastBlock()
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

		lastBlock() {
			const blocks = document.querySelectorAll('.essay__block')
			const lastBlock = Array.from(blocks).pop()

			this.addEndmark(lastBlock)
			this.backToTopBtn(lastBlock)
		},

		addEndmark(lastBlock) {
			const lastParagraph = lastBlock.querySelector('p')
			if (lastParagraph) {
				const diacritics = ['circumflex-tilde', 'circumflex-hook', 'caron', 'breve', 'cedilla', 'tilde']
				const random = Math.floor(Math.random() * diacritics.length)
				const diacritic = diacritics[random]

				const wordsHTML = lastParagraph.innerHTML.split(' ')
				const lastWord = wordsHTML.pop().replaceAll('&nbsp;', ' ').trim()
				const lastWordText = lastWord.replace(/<\/?[\w]+>/, '')

				const lastWordEndmark = lastWord.replace(lastWordText, `
					<span class="endmark">
						${lastWordText}
						<span class="endmark__background">
							<svg><use xlink:href="#${diacritic}"></use></svg>
						</span>
					</span>
				`)
				wordsHTML.push(lastWordEndmark)
				lastParagraph.innerHTML = wordsHTML.join(' ')
			}
		},

		backToTopBtn(lastBlock) {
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
			const masthead = document.querySelector('.masthead')
			const recirc = document.querySelector('.footer-recirc')
			const siteFooter = document.querySelector('.footer')

			this.container.insertAdjacentElement('afterbegin', this.header)
			this.container.insertAdjacentElement('afterbegin', masthead)
			this.container.insertAdjacentElement('beforeend', this.footer)
			this.container.insertAdjacentElement('beforeend', recirc)
			this.container.insertAdjacentElement('beforeend', siteFooter)
		},

		/*********
		*	EVENTS *
		*********/

		addEvents() {
			this.mastheadObserver()
			this.downChevronListener()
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
			const observer1 = new IntersectionObserver(entries => {
				const inView = entries[0].isIntersecting
				inView ? document.body.classList.remove('sticky-masthead') : document.body.classList.add('sticky-masthead')
			}, { threshold: 0.01 })
			observer1.observe(this.header)

			// fade in sticky masthead at the footer (which includes .post-footer, .footer-recirc, and .footer)
			const observer2 = new IntersectionObserver(entries => {
				const footerView = entries[0].isIntersecting || entries[0].boundingClientRect.top < 0
				footerView ? document.body.classList.add('fadein-masthead') : document.body.classList.remove('fadein-masthead')
			}, { threshold: 0.5 })
			observer2.observe(this.footer)
		},

		downChevronListener() {
			const chevron = document.querySelector('.post-header__text__chevron')
			if (chevron) {
				chevron.addEventListener('click', () => { chevron.closest('.post-content').scrollTop += innerHeight })
			}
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
			window.addEventListener('keyup', e => {
				if (document.activeElement === document.body) {
					if (e.key === 'ArrowRight') {
						this.container.scrollTop += innerHeight
					} else if (e.key === 'ArrowLeft') {
						this.container.scrollTop -= innerHeight
					}
				}
			})
		},

		adjustLazyLoading() {
			const els = this.container.querySelectorAll('.post-content [data-src]')
			const options = { root: this.container, rootMargin: '100% 0%', threshold: .01 }
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						const el = entry.target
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
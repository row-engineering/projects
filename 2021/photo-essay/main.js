import Lightbox from '../lightbox/main'

(function() {
	/*
	 * CHAPTER
	 */
	class Chapter {
		constructor(slides) {
			this.idx = 1
			this.total = slides.length
			this.slides = slides
			this.wrapper = slides[0].parentElement
			this.container = this.wrapper.parentElement

			this.formatSlidesByType()
			this.checkMobileHeaders()
			this.addShareTools()
			this.createSlideNav()

			this.navigation = this.container.querySelector('.chapter-navigation')
			this.arrows 		= this.navigation.querySelector('.chapter-arrows')
			this.prevBtn 		= this.arrows.querySelector('.chapter-arrow--prev')
			this.nextBtn 		= this.arrows.querySelector('.chapter-arrow--next')
			this.endBtn 		= this.arrows.querySelector('.chapter-arrow--end')
			this.dots 			= this.navigation.querySelectorAll('.chapter-dots__dot')

			this.addNavListeners()
		}

		formatSlidesByType() {
			this.slides.forEach((s, i) => {
				const type = this.getSlideType(s, i)
				s.dataset.type = type
			})
		}

		getSlideType(slide, idx) {
			const els = Array.from(slide.children).filter(e => {
				return e.tagName.toLowerCase() === 'p' || e.classList.contains('pullquote') || e.classList.contains('image')
			})
			const tags = Array.from(slide.children).map(e => { return e.tagName.toLowerCase() })
			const images = els.filter(e => { return e.classList.contains('image') })

			let type = 'unknown'
			if (
				idx === 0
				&& tags[0] === 'h2'
				&& tags[1] === 'figure'
				&& tags[2] === 'h3'
				&& tags[3] === 'h4'
				&& tags[4] === 'h5'
				&& images.length === 1) {
					type = 'intro'
			} else if (
				els.length === images.length
				&& images.length === 1
			) {
				type = 'full-bleed'
			} else if (
				els.length === images.length
				&& images.length <= 3
			) {
				type = `gallery-${images.length}`
			} else if (
				els.length <= 4
				&& els[els.length - 1] === images[images.length - 1]
				&& images.length === 1
			) {
				type = 'mixed'
			}

			return type
		}

		checkMobileHeaders() {
			if (window.matchMedia('(max-width: 475px')) {
				const country = this.container.querySelector('.chapter-country span')
				const countryWidth = country.clientWidth + 80	// width + left position
				const contentWidth = window.innerWidth - 40
				// is the country running up against the edge of the screen?
				if (countryWidth > contentWidth) {
					const distanceFromLeft = contentWidth - country.clientWidth
					// can we bump it further to the left, while still keeping it 50px from the edge of the screen?
					if (distanceFromLeft >= 50) {
						country.parentElement.classList.add('position-adjusted')
						country.parentElement.setAttribute('style', `--left: ${distanceFromLeft}px`)
					// if not, reduce the font size, too
					} else {
						country.parentElement.parentElement.classList.add('save-space')
					}
				}
			}
		}

		addShareTools() {
			const introSlide = this.container.querySelector('.chapter-slide[data-type="intro"]')
			const shareBtns = document.querySelector('.sharing-btns')
			if (introSlide && shareBtns) {
				let shareHTML = shareBtns.outerHTML
				let regex = new RegExp(`${window.location.pathname}|${encodeURIComponent(window.location.pathname)}`, 'g')
				shareHTML = shareHTML.replace(regex, `${window.location.pathname}${encodeURIComponent('#/')}${this.container.dataset.slug}`)
				introSlide.insertAdjacentHTML('beforeend', shareHTML)
			}
		}

		createSlideNav() {
			const dots = this.createNavDots()
			const arrows = this.createNavArrows()

			this.container.insertAdjacentHTML('beforeend', `<div class="chapter-navigation">${dots}${arrows}</div>`)
		}

		createNavDots() {
			let dots = ''
			this.slides.forEach((s, i) => {
				const selectedClass = i === 0 ? 'selected' :''
				dots += `<button class="chapter-dots__dot ${selectedClass}" data-idx="${i + 1}"></button>`
			})

			return `<nav class="chapter-dots">${dots}</nav>`
		}

		createNavArrows() {
			if (this.total > 1) {
				const arrowPath = '<svg xmlns="http://www.w3.org/2000/svg" width="31" height="16" viewBox="0 0 31 16"><path d="M30.7071 8.70711C31.0976 8.31659 31.0976 7.68342 30.7071 7.2929L24.3431 0.928934C23.9526 0.53841 23.3195 0.53841 22.9289 0.928934C22.5384 1.31946 22.5384 1.95262 22.9289 2.34315L28.5858 8L22.9289 13.6569C22.5384 14.0474 22.5384 14.6805 22.9289 15.0711C23.3195 15.4616 23.9526 15.4616 24.3431 15.0711L30.7071 8.70711ZM-8.74228e-08 9L30 9L30 7L8.74228e-08 7L-8.74228e-08 9Z"/>'
				const prev = `<button class="chapter-arrow chapter-arrow--prev hidden" data-dir="prev" aria-label="previous slide">${arrowPath}</button>`
				const next = `<button class="chapter-arrow chapter-arrow--next" data-dir="next" aria-label="next slide">${arrowPath}</button>`
				const chapterEnd = this.getEndChapterLink('&#8595;')

				return `<div class="chapter-arrows">${prev}${next}${chapterEnd}</div>`
			}
		}

		getEndChapterLink(arrowPath) {
			const hasNextChapter = this.container.nextElementSibling && this.container.nextElementSibling.classList.contains('list-item')

			let linkContent = ''
			let label = ''
			let linkHash = '#'
			let direction = 'next-chapter'
			if (hasNextChapter) {
				const nextChapter = this.container.nextElementSibling
				const nextLocation = nextChapter.querySelector('h2 .chapter-country').innerText
				const nextSlug = `chapter-${nextChapter.dataset.slug}`
				linkContent = `<span>${nextLocation}</span>${arrowPath}`
				label = nextLocation
				linkHash += nextSlug
			} else {
				const restartArrow = '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="40" viewBox="0 0 45 40"><path d="M44.2856 19.593C44.2856 14.572 42.3755 9.55311 38.5532 5.73187C30.9107 -1.91062 18.4745 -1.91062 10.832 5.73187C6.06318 10.5007 4.2816 17.5065 6.06717 24.4754C6.27243 25.2755 7.0865 25.7578 7.88562 25.5525C8.68475 25.3473 9.16502 24.5312 8.96274 23.7341C7.44222 17.7974 8.93186 11.8598 12.9454 7.84526C19.4231 1.36858 29.9622 1.36858 36.4398 7.84526C42.9165 14.3229 42.9165 24.863 36.4398 31.3407C33.3021 34.4784 29.1301 36.2062 24.6921 36.2062C20.2541 36.2062 16.0821 34.4784 12.9444 31.3407C12.3615 30.7568 11.4149 30.7568 10.831 31.3407C10.2471 31.9246 10.2471 32.8702 10.831 33.4541C14.5327 37.1567 19.456 39.1954 24.6921 39.1954C29.9283 39.1954 34.8506 37.1567 38.5532 33.4541C42.3745 29.6328 44.2856 24.6119 44.2856 19.593Z"></path><path d="M8.96681 24.5651C8.96681 24.1525 8.79742 23.743 8.46561 23.4481L2.48913 18.1312C1.87235 17.5822 0.927749 17.638 0.378726 18.2548C-0.171294 18.8706 -0.115495 19.8162 0.502281 20.3652L6.47877 25.682C7.09555 26.2311 8.04015 26.1753 8.58917 25.5585C8.84226 25.2735 8.96681 24.9178 8.96681 24.5651Z"></path><path d="M14.5695 19.2522C14.5695 18.8835 14.434 18.5139 14.159 18.2249C13.5911 17.6251 12.6455 17.6002 12.0466 18.1681L6.44379 23.48C5.84394 24.047 5.81903 24.9935 6.38699 25.5924C6.95495 26.1922 7.90054 26.2171 8.49939 25.6492L14.1022 20.3373C14.4131 20.0434 14.5695 19.6488 14.5695 19.2522Z"></path></svg>'
				linkContent = restartArrow
				label = 'Return to top'
				direction = 'restart'
			}

			return `<a class="chapter-arrow chapter-arrow--end hidden" href="${linkHash}" aria-label="${label}" data-dir="${direction}">${linkContent}</a>`
		}

		addNavListeners() {
			this.dots.forEach(d => {
				d.addEventListener('click', (e) => this.onDotClick(e))
			});

			[this.prevBtn, this.nextBtn].forEach(a => {
				a.addEventListener('click', (e) => this.onArrowClick(e))
			})
		}

		onDotClick(e) {
			this.idx = parseInt(e.currentTarget.dataset.idx)
			this.navigate()
		}

		onArrowClick(e) {
			if (e.currentTarget.dataset.dir === 'next') {
				this.idx++
			} else {
				this.idx--
			}
			this.navigate()
		}

		navigate() {
			this.wrapper.style.transform = `translateX(-${parseInt(this.idx - 1) * 100}%)`

			this.updateDots()
			this.updateArrows()
			this.checkColorScheme()
		}

		updateDots() {
			this.dots.forEach(d => {
				if (d.classList.contains('selected')) {
					d.classList.remove('selected')
				} else if (`${this.idx}` === d.dataset.idx) {
					d.classList.add('selected')
				}
			})
		}

		updateArrows() {
			if (this.idx === 1) {
				this.prevBtn.classList.add('hidden')
				this.nextBtn.classList.remove('hidden')
				this.endBtn.classList.add('hidden')
			} else if (this.idx === this.total) {
				this.prevBtn.classList.remove('hidden')
				this.nextBtn.classList.add('hidden')
				this.endBtn.classList.remove('hidden')
			} else {
				this.prevBtn.classList.remove('hidden')
				this.nextBtn.classList.remove('hidden')
				this.endBtn.classList.add('hidden')
			}
		}

		checkColorScheme() {
			const alternateScheme = '--background: rgba(0,0,0,.5); --headline: white;'

			const slideType = this.slides[this.idx - 1].dataset.type
			if (slideType === 'full-bleed') {
				this.navigation.style = alternateScheme
				this.arrows.style = ''
			} else if (slideType.indexOf('gallery') === 0) {
				this.navigation.style = ''
				this.arrows.style = alternateScheme
			} else {
				this.navigation.style = ''
				this.arrows.style = ''
			}
		}

		restart() {
			this.idx = 1
			this.navigate()
		}
	}

	/*
	 * ESSAY
	 */
	const PhotoEssay = {
		init() {
			const listTplInitiated = !!document.querySelector('.list-item')
			if (listTplInitiated) {
				if (this.check) {
					clearInterval(this.check)
				}
				this.setup()
			} else {
				if (!this.check) {
					this.check = setInterval(() => this.init(), 100)
				}
			}
		},

		setup() {
			document.body.classList.add('photo-essay')

			this.chapters = []

			this.adjustMarkup()
			this.createDesktopSlides()
			this.createCountryNav()
			this.addListeners()

			Lightbox.init()
		},

		adjustMarkup() {
			this.amendImage()
			this.amendHed()
			this.showPubDate()
			this.chapterHeaders()
			this.modifyNextBtn()
			this.insertMetaHeader()
		},

		amendHed() {
			const hed = document.querySelector('.post-header__text__title')
			if (hed) {
				let words = hed.innerText.split(' ')
				words = words.map((word, idx) => {
					return word.length > 4 || idx === 0 || idx === words.length - 1 ? word : `<span class="text-stroke">${word}</span>`
				})
				hed.innerHTML = words.join(' ')
			}
		},

		amendImage() {
			const headerImg = document.querySelector('.post-header__image')
			const imgContainer = headerImg.querySelector('.image__wrapper')
			if (imgContainer) {
				const img = imgContainer.querySelector('img')
				const alt = img.alt
				const src = img.getAttribute('src')
				if (src) {
					const imgUrl = src.match(/([\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}.(jpg|jpeg|png)/)
					if (imgUrl) {
						const path = imgUrl[1]
						const ext = imgUrl[2]
						const mobileSrcset = `
							${path}-900x900.${ext} 900w,
							${path}-640x640.${ext} 640w,
							${path}-320x320.${ext} 320w,
							${path}-160x160.${ext} 160w
						`
						const desktopSrcset = `
							${path}-1200x2133.${ext} 1200w,
							${path}-600x1066.${ext} 600w
						`
						const newSrc = mobileSrcset.split(',')[1].split(' ')[0].trim()

						const imgMarkup = `
							<picture>
								<source media="(max-width: 767px)" srcset="${mobileSrcset}" sizes="100vw">
								<source media="(min-width: 768px)" srcset="${desktopSrcset}" sizes="50vw">
								<img src="${newSrc}" alt="${alt}">
							</picture>
						`
						imgContainer.innerHTML = imgMarkup

						if (headerImg.classList.contains('unloaded')) {
							headerImg.classList.remove('unloaded')
							headerImg.classList.remove('preload')
							headerImg.classList.add('loaded')
						}
					}
				}
			}
			headerImg.style.display = 'block'
		},

		showPubDate() {
			const date = document.querySelector('.post-subheader__meta-date time')
			const headerText = document.querySelector('.post-header__text')
			const dateDiv = document.createElement('div')
			dateDiv.className = 'post-header__text__date meta'
			dateDiv.insertAdjacentElement('beforeend', date)
			headerText.insertAdjacentElement('beforeend', dateDiv)
		},

		chapterHeaders() {
			const headers = document.querySelectorAll('.list-item h2')
			headers.forEach(h => {
				const parts = h.innerText.split(', ')
				if (parts.length > 1) {
					h.innerHTML = `<span class="chapter-city">${parts[0]},</span><span class="chapter-country"><span>${parts[1]}</span></span>`
				}
			})
		},

		modifyNextBtn() {
			this.mobileNextBtn = document.querySelector('.list__btn--next')
			if (this.mobileNextBtn) {	// not present on desktop
				this.mobileNextBtn.insertAdjacentText('afterbegin', 'Next')
				this.setNextBtnColors()
			}
		},

		setNextBtnColors() {
			const currentSlide = document.body.style.getPropertyValue('--i')
			if (currentSlide && parseInt(currentSlide) % 2 === 0 && currentSlide !== '0') {
				this.mobileNextBtn.style = '--background: var(--bright); --headline: var(--body);'
			} else {
				this.mobileNextBtn.style = '--background: var(--body); --headline: var(--bright);'
			}
		},

		insertMetaHeader() {
			const intro = document.querySelector('.list-item[data-slug="intro"]')
			const logo = document.querySelector('.masthead-branding__logo')
			const title = document.querySelector('.post-header__text__title')
			const sharingBtns = document.querySelector('.sharing-btns')
			if (intro && logo && title && sharingBtns) {
				const html = `
					<div class="photo-essay__meta-header">
						<div class="photo-essay__meta-header__logo">${logo.outerHTML}</div>
						<span class="photo-essay__meta-header__title">${title.innerText}</span>
						<div class="photo-essay__meta-header__sharing">
							<span class="photo-essay__meta-header__sharing-header meta">Share this story</span>
							${sharingBtns.outerHTML}
						</div>
					</div>
				`
				intro.insertAdjacentHTML('afterbegin', html)
			}
		},

		createDesktopSlides() {
			const chapterHeadings = document.querySelectorAll('.list-item h2')
			chapterHeadings.forEach(h => {
				let slides = []

				// add an ID to the slide for chapter-end navigation
				h.closest('.list-item').id = `chapter-${h.id}`

				let nextEl = h
				while (nextEl) {
					// create the slide container
					const container = document.createElement('div')
					container.classList.add('chapter-slide')
					container.dataset.idx = slides.length + 1
					nextEl.insertAdjacentElement('beforebegin', container)

					// end of slide 	=> 	nextEl.tagName.toLowerCase() === 'pre'
					// end of chapter => 	nextEl.classList.contains('list__nav')

					while (nextEl && nextEl.tagName.toLowerCase() !== 'pre' && !nextEl.classList.contains('list__nav')) {
						// move next element into slide
						const next = nextEl.nextElementSibling
						container.insertAdjacentElement('beforeend', nextEl)
						nextEl = next
					}

					slides.push(container)

					if (nextEl) {
						if (nextEl.tagName.toLowerCase() === 'pre') {
							// delete the <pre> demarcation element
							const next = nextEl.nextElementSibling
							nextEl.parentElement.removeChild(nextEl)
							nextEl = next
						} else if (nextEl.classList.contains('list__nav')) {
							// exit the loop
							break
						}
					}
				}

				// create a wrapper for the slides carousel
				const wrapper = document.createElement('div')
				wrapper.classList.add('chapter-wrapper')
				slides[0].parentElement.insertAdjacentElement('afterbegin', wrapper)
				slides.forEach(s => wrapper.insertAdjacentElement('beforeend', s))

				// init slides functionality
				this.chapters.push(new Chapter(slides))
			})
		},

		createCountryNav() {
			const chapters = document.querySelectorAll('.list-item:not([data-slug="intro"]) h2')

			if (chapters) {
				let navItems = ''

				chapters.forEach(heading => {
					const title = heading.innerText
					const slug 	= heading.id
					const href 	= `#${heading.id}`
					navItems += `<li data-slug="${slug}"><a href="${href}">${title}</a></li>`
				})

				const navHTML = `
					<div class="chapter-menu">
						<button class="chapter-menu__button" aria-label="view chapters">
							<span>
								Chapters
								<svg class="down-chevron" xmlns="http://www.w3.org/2000/svg" width="30" height="14" viewBox="0 0 30 14" fill="none"><path d="M29 0.999997L15.2154 13L0.999999 1"></path></svg>
							</span>
							<svg class="geo-pin" xmlns="http://www.w3.org/2000/svg" height="100px" width="100px" viewBox="0 0 100 100" x="0px" y="0px"><circle cx="50" cy="45.94" r="8.69" transform="translate(-8.22 10.99) rotate(-11.6)"/><path d="M50,6A44,44,0,1,0,94,50,44,44,0,0,0,50,6Zm8.64,57.18a54,54,0,0,1-8.21,7.05l-.46.3-.43-.33c-.68-.51-16.48-12.66-16.48-23.79a16.94,16.94,0,0,1,33.88,0C66.94,51.68,64.07,57.48,58.64,63.18Z"/></svg>
						</button>
						<nav class="chapter-menu__nav">
							<ul>
								${navItems}
							</ul>
						</nav>
					</div>
				`

				const sections = document.querySelectorAll('.list-item')
				sections.forEach(s => {
					const currentClassAdded = navHTML.replace(`data-slug="${s.dataset.slug}"`, `data-slug="${s.dataset.slug}" class="current"`)
					s.insertAdjacentHTML('afterbegin', currentClassAdded)
				})
			}
		},

		addListeners() {
			this.addMenuListeners()
			this.addRestartListener()
			this.addResizeListener()

			if (this.mobileNextBtn) {
				this.addNextBtnColorListener()
			}
		},

		addMenuListeners() {
			const menuBtns = document.querySelectorAll('.chapter-menu__button')
			menuBtns.forEach(btn => {
				btn.addEventListener('click', () => {
					const menu = btn.parentElement
					menu.classList.toggle('open')
				})
			})

			const menuLinks = document.querySelectorAll('.chapter-menu a')
			menuLinks.forEach(link => {
				link.addEventListener('click', () => {
					const menu = link.closest('.chapter-menu')
					menu.classList.toggle('open')
				})
			})
		},

		addNextBtnColorListener() {
			window.addEventListener('hashchange', () => this.setNextBtnColors())
		},

		addRestartListener() {
			const restartBtn = document.querySelector('.chapter-arrow--end[data-dir="restart"]')
			if (restartBtn) {
				restartBtn.addEventListener('click', () => {
					this.chapters.forEach(c => c.restart())
				})
			}
		},

		addResizeListener() {
			window.addEventListener('resize', () => {
				if (window.matchMedia('(max-width: 992px)').matches) {
					this.chapters.forEach(c => c.restart())
				}
			})
		}
	}

	PhotoEssay.init()
}())
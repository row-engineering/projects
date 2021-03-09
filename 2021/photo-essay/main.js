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
				type = 'gallery'
			} else if (
				els.length <= 4
				&& els[els.length - 1] === images[images.length - 1]
				&& images.length === 1
			) {
				type = 'mixed'
			}

			return type
		}

		addShareTools() {
			const introSlide = this.container.querySelector('.chapter-slide[data-type="intro"]')
			const shareBtns = document.querySelector('.sharing-btns')
			if (introSlide && shareBtns) {
				let shareHTML = shareBtns.outerHTML
				let regex = new RegExp(`${window.location.pathname}|${encodeURIComponent(window.location.pathname)}`, 'g')
				shareHTML = shareHTML.replace(regex, `${window.location.pathname}#/${this.container.dataset.slug}`)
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
				const chapterEnd = this.getEndChapterLink(arrowPath)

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
				const nextLocation = nextChapter.querySelector('h2').innerText
				const nextSlug = `chapter-${nextChapter.dataset.slug}`
				linkContent = `<span>${nextLocation}</span>${arrowPath}`
				label = nextLocation
				linkHash += nextSlug
			} else {
				const pageDiacritic = document.querySelector('.masthead .icon-diacritic')
				linkContent = pageDiacritic.outerHTML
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
			} else if (slideType === 'gallery') {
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
			this.addListeners()

			Lightbox.init()
		},

		adjustMarkup() {
			this.amendImage()
			this.showPubDate()
			this.chapterHeaders()
			this.modifyNextBtn()
			this.insertMetaHeader()
			// this.createCountryNav()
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
					h.innerHTML = `<span class="chapter-city">${parts[0]}</span>, <span class="chapter-country">${parts[1]}</span>`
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

		addListeners() {
			this.addRestartListener()
			this.addResizeListener()

			if (this.mobileNextBtn) {
				this.addNextBtnColorListener()
			}
		},

		addNextBtnColorListener() {
			const nextHotspots = document.querySelectorAll('.list__hotspot--next')
			const prevHotspots = document.querySelectorAll('.list__hotspot--prev');

			[this.mobileNextBtn, ...nextHotspots, ...prevHotspots].forEach(btn => {
				btn.addEventListener('click', () => this.setNextBtnColors())
			})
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
		},

		// TODO: styles and make links take people to proper section
		createCountryNav() {
			const sections = [...document.querySelectorAll('.list-item')] || false
			const heds = [...document.querySelectorAll('.list-item h2')] || false

			sections && heds && sections.length > 0 && heds.length > 0 &&

			sections.forEach(section => {

					const container = document.createElement('div')
					const button = document.createElement('button')
					const nav = document.createElement('nav')
					const navList = document.createElement('ul')

					container.classList.add('c-nav')
					button.classList.add('c-nav__bttn')
					button.innerText = 'Countries'
					nav.classList.add('c-nav__cont')
					navList.classList.add('c-nav__list')

					button.addEventListener('click', ({currentTarget: { nextElementSibling: {classList}}}) => classList.toggle('c-nav__cont--expanded'))

					container.appendChild(button)
					container.appendChild(nav)
					nav.appendChild(navList)

					heds.forEach(hed => {
						const navItem = document.createElement('li')
						const navLink = document.createElement('a')
						const navText = hed.id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1))

						navItem.classList.add('c-nav__item')
						navLink.classList.add('c-nav__link')
						section.dataset.slug === hed.id && navLink.classList.add('c-nav--current')
						navLink.href = `#${hed.id}`
						navLink.innerText = `${navText[0]}, ${navText[1]}`

						navItem.appendChild(navLink)
						navList.appendChild(navItem)
					})

					section.insertBefore(container, section.firstChild)
			})
		}
	}

	PhotoEssay.init()
}())
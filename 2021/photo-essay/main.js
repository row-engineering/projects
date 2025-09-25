// https://restofworld.org/2021/heres-what-working-from-home-looks-like/

import Lightbox from '../../code/lightbox/main'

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
			if (r.breakpoint('max', 475)) {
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

			this.headerSlideshow()
			this.adjustMarkup()
			this.createDesktopSlides()
			this.createCountryNav()
			this.addListeners()

			Lightbox.init()
		},

		adjustMarkup() {
			this.amendHed()
			this.showPubDate()
			this.removeSubpropsPlacements()
			this.chapterHeaders()
			this.modifyNextBtn()
			this.insertMetaHeader()
		},

		headerSlideshow() {
			this.headerImgContainer = document.querySelector('.post-header__image')

			if (this.headerImgContainer) {
				const chapters = document.querySelectorAll('.list-item:not([data-slug="intro"])')
				if (chapters) {
					this.insertHeaderSlideshow(chapters.length)
					this.initHeaderSlideshow()
				}
			}
		},

		insertHeaderSlideshow(total) {
			let imagesHTML = ''

			for (let i = 1; i <= total; i++) {
				const activeClass = i === 1 ? 'active' : ''

				let srcset = `
					${_row.fastlyCDN}/uploads/2021/03/Square-WFH-${i}.jpg?width=200&dpr=2&crop=1:1 400w,
					${_row.fastlyCDN}/uploads/2021/03/Square-WFH-${i}.jpg?width=300&dpr=2&crop=1:1 600w,
					${_row.fastlyCDN}/uploads/2021/03/Square-WFH-${i}.jpg?width=400&dpr=2&crop=1:1 800w,
					${_row.fastlyCDN}/uploads/2021/03/Square-WFH-${i}.jpg?width=500&dpr=2&crop=1:1 1000w,
					${_row.fastlyCDN}/uploads/2021/03/Square-WFH-${i}.jpg?width=800&dpr=2&crop=1:1 1600w
				`

				imagesHTML += `
					<img
						class="${activeClass}"
						data-idx="${i}"
						data-srcset="${srcset}"
						data-src="${_row.fastlyCDN}/uploads/2021/03/Square-WFH-${i}.jpg?width=300&dpr=2&crop=1:1"
					/>
				`
			}

			this.headerImgContainer.innerHTML = `
				<div class="photo-essay__header-img unloaded">
					<div class="photo-essay__header-img__wrapper">
						${imagesHTML}
					</div>
				</div>
			`

			this.headerImg = this.headerImgContainer.firstElementChild
		},

		initHeaderSlideshow() {
			this.headerImgs = this.headerImg.querySelectorAll('img')
			this.totalImgs = this.headerImgs.length
			this.currentImgIdx = 1
			this.loadedImgIdxs = []
			this.slideshowInitiated = false

			// start loading the first image right away
			this.loadImg()

			// watch for the header being in view, using the same options we use for site-wide lazy-loading
			const options = { root: null, rootMargin: '34%', threshold: 0.01 }
			const observer = new IntersectionObserver(entries => {
				const inView = entries[0].intersectionRatio > 0
				if (inView && !this.headerAnimation) {
					// make sure the current image is loaded before starting the slideshow animation
					if (!this.headerImgs[this.currentImgIdx - 1].complete) {
						const waitForLoad = setInterval(() => {
							if (this.headerImgs[this.currentImgIdx - 1].complete) {
								this.animateHeaderSlideshow()
								clearInterval(waitForLoad)
							}
						}, 200)
					} else {
						this.animateHeaderSlideshow()
					}
				} else {
					if (this.headerAnimation) {
						clearInterval(this.headerAnimation)
						this.headerAnimation = false
					}
				}
			}, options)
			observer.observe(this.headerImg)
		},

		animateHeaderSlideshow() {
			this.headerAnimation = setInterval(() => this.headerSlide(), 2500)
			this.headerSlide()

			// remove the unloaded class, if it's there
			if (!this.slideshowInitiated) {
				this.headerImg.classList.remove('unloaded')

				this.headerImgContainer.classList.remove('unloaded')
				this.headerImgContainer.classList.add('loaded')

				this.slideshowInitiated = true
			}
		},

		headerSlide() {
			// show the current image
			this.showImg()

			// load the next image
			if (this.currentImgIdx < this.totalImgs) {
				this.loadImg(this.currentImgIdx + 1)
				this.currentImgIdx++
			} else {
				this.loadImg(1)
				this.currentImgIdx = 1
			}
		},

		loadImg(idx = this.currentImgIdx) {
			if (this.loadedImgIdxs.indexOf(idx) < 0) {
				const img = this.headerImgs[idx - 1]
				img.srcset = img.dataset.srcset
				img.src = img.dataset.src
				img.removeAttribute('data-srcset')
				img.removeAttribute('data-src')
				this.loadedImgIdxs.push(idx)
			}
		},

		showImg() {
			const idx 		= this.currentImgIdx
			const lastIdx = idx === 1 ? this.totalImgs : idx - 1
			const img 		= this.headerImgs[idx - 1]

			this.headerImg.querySelector(`img[data-idx="${lastIdx}"]`).classList.remove('active')
			img.classList.add('active')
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

		showPubDate() {
			const date = document.querySelector('.post-subheader__meta-dateline time')
			const headerText = document.querySelector('.post-header__text')
			const dateDiv = document.createElement('div')
			dateDiv.className = 'post-header__text__date meta'
			dateDiv.insertAdjacentElement('beforeend', date)
			headerText.insertAdjacentElement('beforeend', dateDiv)
		},

		removeSubpropsPlacements() {
			const placements = document.querySelectorAll('.post-content .placement')
			placements.forEach(p => p.parentElement.removeChild(p))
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
				this.mobileNextBtn.style = '--background: var(--primary); --headline: var(--body);'
			} else {
				this.mobileNextBtn.style = '--background: var(--body); --headline: var(--primary);'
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
				let navItems = '<li data-slug="intro"><a data-idx="1">Introduction</a></li>'

				chapters.forEach((heading, idx) => {
					const title = heading.innerText
					const slug 	= heading.id
					const chapter = idx + 2	// start at 1, add 1 for the intro slide
					navItems += `<li data-slug="${slug}"><a data-idx="${chapter}">${title}</a></li>`
				})

				const navHTML = `
					<div class="chapter-menu">
						<button class="chapter-menu__button" aria-label="View cities">
							<span>
								Cities
								<svg class="down-chevron"><use xlink:href='#chevron'></use></svg>
							</span>
							<svg class="globe-icon" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" height="100px" width="100px" x="0px" y="0px" viewBox="0 0 100 100" xml:space="preserve"><g><path d="M21.207,39.091c0,0.174,0,0.336,0,0.511c0.395,0.278,1.323,0.186,1.161-0.511C22.147,38.904,21.416,38.904,21.207,39.091z"/><path d="M82.124,64.929c0.012-0.371,0.186-0.545,0.104-0.998c0.674-0.487,0.615-1.068,0.882-2.078   c0.396-1.485,2.183-4.016,0.662-5.153c-0.558,0.511-0.162,0.917-0.441,1.428c-0.452,0.848-1.694,0.952-2.193,1.648   c-0.546,0.766-0.72,2.159-0.325,2.855c-0.801,0.894-1.288,2.274-0.558,3.609C81.266,66.194,81.567,65.428,82.124,64.929z"/><path d="M92.037,33.937c-2.287-5.989-5.804-11.372-10.261-15.812C73.731,10.109,62.67,5.123,50.436,5.002   c-0.151,0-0.29-0.006-0.43-0.006c-8.091,0-15.671,2.147-22.229,5.873c-9.542,5.438-16.901,14.257-20.441,24.832   c-1.497,4.457-2.321,9.228-2.333,14.185c0,0.046,0,0.069,0,0.115c0,2.658,0.244,5.271,0.685,7.812   c0.615,3.517,1.637,6.883,3.019,10.075C15.577,83.71,31.26,94.807,49.564,94.993c0.151,0,0.29,0.011,0.441,0.011   c8.067,0,15.624-2.136,22.171-5.85c13.627-7.73,22.82-22.368,22.82-39.153C94.997,44.337,93.94,38.928,92.037,33.937z    M63.761,85.822c-0.673-0.081-0.882-0.429-1.474-0.104c0.022-0.58-1.011-0.104-1.057-0.638c-1.672,0.221-3.238,0.395-4.504,1.056   c-0.464,0.244-0.801,0.743-1.266,0.848c-0.312,0.058-0.754-0.15-1.056-0.104c-0.929,0.116-2.473,1.393-3.563,1.579   c-0.499,0.069-1.01-0.07-1.591,0c-0.127,0.058-0.278,0.104-0.418,0.162c-3.354-0.104-6.593-0.627-9.669-1.532   c0.081-0.128,0.174-0.255,0.116-0.534c-1.66-0.998-2.832-2.483-4.411-3.575c-0.034-0.801,0.639-0.894,1.266-1.044   c-0.418-0.999-2.612-0.569-2.519,0.835c0.022,0.477,0.359,0.441,0.417,1.057c-0.476-0.221-0.545-0.859-1.16-0.94   c0.29-0.197,0.243-0.72-0.209-0.743c-0.487-0.093-0.197,0.581-0.418,0.743c-0.522,0-0.511-0.116-0.94,0   c0.047,0.65,0.905,0.871,1.358,0.522c0.221,0.371,0.221,0.569,0,0.952c0.395,0.58,1.369,0.522,1.996,0.406   c0.209,0.034-0.022-0.29-0.104-0.313c0.221-0.278,0.465,0.302,0.522,0.534c-0.313,0.139-0.639,0.209-0.951,0.243   c-1.104-0.499-2.171-1.045-3.216-1.637c-0.116-0.255-0.395-0.359-0.708-0.418l0,0c-0.221-0.116-0.43-0.255-0.639-0.383   c0,0,0,0,0-0.012c-0.012,0-0.012,0-0.034-0.012c-2.821-1.764-5.387-3.877-7.661-6.291c-0.07-0.14-0.175-0.255-0.302-0.313   c-6.338-6.883-10.203-16.076-10.203-26.164c0-3.842,0.557-7.544,1.602-11.05c0.15,0.441,0.128,1.057,0.487,1.288   c0.639-0.383-0.081-1.462-0.186-2.217c0-0.023,0.012-0.058,0.023-0.081c0.243,0.673,0.812,1.276,0.998,1.984   c0.104,0.406-0.14,0.686-0.104,1.045c0.128,1.254,1.103,1.394,2.205,2.217c0.522,0.128,0.441-0.324,0.836-0.312   c0.302,1.404,2.356,1.079,2.426,2.716c0.209,0.348,0.697,0.418,0.72,0.951c0.558-0.104,0.499,0.406,1.161,0.43   c0.197-0.162,0.023-0.685,0.418-0.639c0.534,0.453,0.568,1.405,0.522,2.415c-0.384,0.963-1.684,2.345-0.731,3.366   c-0.812,0.836,0.046,2.193,0.731,2.519c0.406,1.532,1.01,2.844,1.892,3.877c0.883,0.186,1.23,0.882,1.684,1.475   c0.012,2.229,0.302,4.155,0.522,6.094c0.139,1.057-0.244,2.112-0.197,3.146c0.058,1.428,1.114,2.356,0.939,3.889   c-0.174,0.012-0.406-0.047-0.418,0.104c-0.174,0.639,0.406,0.499,0.522,0.848c0.453,1.497,0.767,3.146,2.206,3.668   c0.325,0.046,0.081-0.488,0.325-0.511c0.104-0.279,0.034,0.894-0.313,0.836c0.452,0.661,1.856,1.032,2.728,0.73   c-0.929-0.673-1.788-1.428-2.311-2.519c0.303-0.464,0.569-0.975,0.836-1.463c-0.058-0.511-0.592-0.522-0.836-0.847   c-0.093-0.441,0.465-0.232,0.627-0.418c-0.162-0.151-0.093-0.534-0.104-0.848c0.128-0.14,0.511-0.035,0.522-0.313   c0.047-0.522-0.836-0.14-0.731-0.731c0.268,0.093,0.558,0.14,0.94,0.104c0.174-0.359,0-0.696,0-1.044   c1.556,0.533,2.438-0.639,1.684-1.788c0.302,0.012,0.685-0.058,0.847,0.104c1.23-0.72,1.637-2.275,2.52-3.366   c0.034-0.487-0.197-0.72-0.104-1.254c0.395-0.649,1.242-0.847,1.775-1.369c0.477-0.047,0.895,0.15,1.266,0   c0.963-0.384,1.358-3.354,1.161-5.038c0.395-0.313,2.414-2.391,1.984-3.575c-0.464-1.3-3.319-2.635-5.246-2.414   c-0.488-1.126-1.765-0.976-2.729-1.475c-0.359-1.88-1.138-3.343-3.575-3.146c-0.476-1.045-1.961-1.463-2.101-2.519   c-0.674-0.081-1.138,0.047-1.358,0.418c-0.395-0.256-0.592-0.14-1.16-0.104c-0.187-0.383-0.593-0.522-0.731-0.94   c-0.487,0-0.441,0.349-0.639-0.116c-0.87,0.395-1.741,0.778-1.996,1.787c-0.384-0.197-1.23-0.464-1.881,0   c-1.126-0.916,0.696-4.085-1.996-3.261c0.197-0.871,0.568-1.591,0.73-2.508c-0.127-0.093-0.255-0.139-0.359-0.186   c0.302-0.383,0.801-0.557,1.556-0.487c0-1.451-1.567-1.475-2.705-1.149c-0.186-0.337-0.627-0.731-1.149-1.079   c0.256-0.418,0.604-0.731,1.08-0.883c0.511-0.046,0.522,0.395,0.952,0.418c0.278-0.104,0.348-0.43,0.312-0.847   c0.802-0.163,0.895,0.186,1.579,0c0.093,0.882,0.278,1.694,0.627,2.31c1.184-1.045-0.163-2.855,0.627-4.086   c0.58-0.894,1.671-0.894,1.996-1.996c0.059-0.349-0.069-0.488-0.104-0.731c0.627-0.395,0.812-1.23,1.161-1.904   c0.673-0.231,0.858-0.951,1.566-1.148c0.14-0.418-0.336-0.209-0.209-0.627c0.302-0.674,1.22-0.755,1.684-1.254   c0.14,0.162-0.093,0.615,0.209,0.836c0.673-0.476,1.567-0.743,2.205-1.266c0.093-0.464-0.186-0.58-0.522-0.627   c0.012-0.302,0.441-0.186,0.418-0.521c-0.069-0.372-0.801-0.116-1.044-0.313c0.081-0.932,0.975-0.418,1.566-0.836   c0.104-0.525-0.661-0.183-0.836-0.427c0.65-0.36,1.8-0.232,1.893-1.161c0.94-0.139,1.428-0.736,1.671-1.572   c-0.046-0.54-0.812-0.36-0.73-1.051c-0.384,0.035-0.686-0.018-0.94-0.099c-0.244-1.021-0.511-2.014-0.848-2.948   c-0.302,0.041-0.487,0.191-0.639,0.383c-0.022-0.012-0.034-0.029-0.058-0.035c-0.104,0.14-0.349,0.094-0.546-0.028   c2.275-1.358,4.701-2.49,7.255-3.366c0.116,0.15,0.244,0.296,0.499,0.319c-0.197,0.435-0.209,0.615,0.104,0.939   c0.43,0.082,0.604-0.099,0.952-0.099c0.209,0.14,0.267,0.436,0.522,0.522c0.801-0.493,1.903-1.213,1.578-2.205   c0.256-0.128,0.396-0.383,0.511-0.662c2.717-0.604,5.525-0.923,8.416-0.923c4.353,0,8.531,0.731,12.443,2.061   c-0.349,1.01,0.069,2.728,0.998,2.885c0.72,0.122,0.894-0.447,1.684-0.627c0.162,0.737,0.627,1.189,1.044,1.678   c0.023,0.517-0.777,0.203-0.626,0.841c0.209,0.645,1.647,0.662,2.101,0.418c0.128-0.923,0.081-2.014,0.848-2.31   c0.012-0.093,0.012-0.174,0-0.238c0.731,0.4,1.439,0.824,2.136,1.271c0.116,0.342,0.476,0.568,0.487,1.073   c-0.499,0.029-0.325-0.598-0.848-0.528c-0.685,0.215-0.499,1.312-0.836,1.893c-1.265-0.465-2.402,0.54-3.459-0.424   c0.325-0.708-0.464-0.667-0.742-1.051c0.278-0.754,0.313-1.103,0-1.886c-1.405,0.075-1.219,1.59-0.731,2.519   c-0.465,0.041-1.23,0.012-1.788,0.215c-0.359,0.412-0.418,1.126-1.265,1.051c-0.325-0.29,0.359-0.522,0-0.848   c-0.151-0.203-0.534-0.156-0.731-0.313c-0.023-0.72-0.43-1.045-0.952-1.265c0.081-0.39,0.14-0.743-0.418-0.731   c-0.069-0.447,0.337-0.424,0.313-0.842c-0.069-0.267-0.336-0.365-0.731-0.313c-0.093-0.296,0.151-0.272,0.104-0.522   c-0.174-0.18-0.615-0.087-0.951-0.11c-0.499,0.308-0.418,1.185-0.836,1.579c-0.047,0.331,0.511,0.034,0.418,0.418   c0.069,0.418-0.499,0.133-0.522,0c-0.685,0.272-0.859,0.853-1.684,0.736c0.094,0.401,0.14,0.848,0.104,1.364   c0.268,0.267,0.743,0.313,0.94,0.633c0.627-0.128,1.08-0.389,1.37-0.848c0-0.313,0-0.627,0-0.94   c0.255-0.093,0.464-0.249,0.848-0.209c-0.104,0.412,0.312,0.313,0.208,0.726c-0.255-0.006-0.511-0.012-0.626,0.11   c-0.082,0.395,0.174,0.447,0.104,0.842c-0.268-0.018-0.511-0.018-0.627,0.11c0.022,0.272,0.243,0.371,0.627,0.313   c-0.047,0.436-0.5,0.481-0.627,0.836c0.731,0.249,1.973,0.093,2.623-0.104c-0.209,0.522,0.337,0.278,0.313,0.627   c-1.033-0.528-1.068,0.423-2.31,0.214c-0.151,0.134-0.104,0.453-0.104,0.737c0.928,0.482,2.298,1.033,1.671,2.72   c-1.474,0.243-3.122-0.812-3.981,0.115c0.615,1.277-0.139,2.543,0.104,3.784c0.627,0.163,1.532,0.059,1.881,0.511   c-0.313,0.291-0.627,0.569-0.627,1.161c-1.544,0.349-1.335,2.461-2.31,3.366c-1.893,0.708-2.392,2.798-3.471,4.295   c0.905,0.917,0.476,2.972-0.104,3.9c0.162,0.359,0.44,0.604,0.313,1.253c0.312,0.5,0.858,0.755,1.369,1.057   c0.731,1.66,1.556,3.784,3.354,3.981c0.79,0.093,1.196-0.592,1.893-0.627c0.673-0.023,0.87,0.476,1.578,0.522   c1.08-0.29,2.066-1.23,3.157-1.045c0.905,0.162,1.532,1.741,2.624,0.94c0.383,0.731,0.231,2.205-0.116,2.832   c0.406,1.358,1.428,2.09,1.683,3.575c1.985,1.404-0.29,3.506-0.104,5.363c0.093,0.928,0.929,1.625,1.057,2.623   c0.232,1.95,0.824,3.378,1.787,4.828c0.012,0.303-0.359,0.209-0.209,0.627c0.406,1.637,2.136-0.081,3.146,0.313   c1.01-0.638,2.182-1.103,2.519-2.414c1.347-0.511,1.416-2.299,2.101-3.471c0.175,0,0.349,0,0.522,0   c0.383-0.558,0.418-1.741,0-2.299c0.477-0.998,1.382-1.566,2.206-2.205c0.046-1.323,0.557-2.136,0.209-3.157   c-0.163-0.487-0.778-0.731-0.836-1.161c-0.256-1.659,1.927-2.089,2.101-3.877c0.278-0.069,0.395-0.302,0.627-0.418   c0.337-1.845,1.637-3.272,1.475-5.258c-0.79,0.383-1.765,0.477-2.52,0.639c-0.278-0.337,0.186-0.592,0.313-0.848   c-0.858-1.312-2.611-2.739-2.31-4.515c-0.696-0.917-1.475-2.311-1.579-3.46c0.65-0.139,0.859,1.011,1.057,1.672   c0.093,0.43,0.557,0.499,0.731,0.848c0.093,1.938,1.578,2.473,1.671,4.411c0.418,0.324,0.36,1.114,0.952,1.253   c0.418,0.07,0.302-0.395,0.313-0.731c1.126-0.766,2.496-1.276,3.459-2.205c0-0.777,0.487-0.859,0.43-1.475   c-0.069-0.673-0.952-0.917-0.952-1.671c0.546,0.046,0.917,0.267,1.416,0.371c1.138,3.634,1.741,7.487,1.741,11.479   c0,15.59-9.251,29.031-22.554,35.125C65.084,85.08,64.248,85.173,63.761,85.822z M28.996,23.861   c-0.29-0.093,0.093-0.369,0.093-0.525c0.406,0.053,0.522-0.191,0.952-0.104C29.982,23.733,29.274,23.586,28.996,23.861z    M29.519,25.115c0.243,0.034,0.43,0.127,0.627,0.22C30.052,25.556,29.379,25.475,29.519,25.115z M24.155,23.336   c-0.359-0.558-0.127-1.271,0-1.892c0.012-0.07-0.023-0.094-0.069-0.104c0.661-0.599,1.347-1.161,2.043-1.719   c-0.128,0.993-0.894,1.353-1.451,1.928C24.945,22.123,24.991,23.289,24.155,23.336z M23.319,27.332   c-0.452-0.406-0.557,0.221-0.626,0.522c-0.104-0.313-0.256-0.592-0.325-0.952c0.325,0.151,0.383-0.046,0.847,0   C23.204,27.1,23.343,27.123,23.319,27.332z M21.01,26.38c0.151-0.197,0.441-0.255,0.522-0.522c0.337,0.093,0.546,0.29,0.522,0.731   c-0.36-0.081-0.395,0.163-0.731,0.104C21.439,26.368,21.428,26.356,21.01,26.38z M20.696,26.81c-0.186-0.081-0.012-0.197,0-0.325   C20.882,26.565,20.708,26.67,20.696,26.81z M18.247,38.44c-0.023,0.244,0.151,0.29,0.128,0.522   c-0.36-0.023-0.696-0.012-0.639,0.383c0.232,0.615,0.848,0.325,1.3,0.569c-0.812,0.104-0.685,1.973-2.02,1.706   c-0.104-0.313-0.197-0.662-0.255-1.01c0.116-0.023,0.267-0.047,0.464-0.104c-0.116-0.65-0.371-0.812-0.592-0.755   c-0.023-0.302-0.012-0.615,0.012-0.917C17.342,38.87,17.725,38.58,18.247,38.44z M24.794,45.068   c-0.012-0.255,0.162-0.313,0.209-0.522C25.386,44.627,25.131,45.115,24.794,45.068z M85.177,37.303   c-0.336,0.511-0.464,1.207-1.369,1.161c-0.232-0.29-0.302-0.755-0.313-1.266c-0.197-0.197-0.384-0.034-0.627,0   c-0.174-0.673-0.604-1.079-0.639-1.892c1.138,0.313,0.894,1.973,2.008,2.31C84.689,37.651,84.771,37.314,85.177,37.303z    M82.333,28.829c0,0.023,0,0.047,0.012,0.07c0.081,0.115,0.174,0.231,0.256,0.348c0.046,0.069,0.081,0.14,0.115,0.197   c0.256,0.395,0.453,0.836,0.465,1.451c-1.591,0.069-2.206-1.161-1.672-2.623c-0.673-0.674-1.3-1.684-1.566-2.693   C80.789,26.612,81.59,27.703,82.333,28.829z M71.108,33.623c-1.66-0.58-2.6-1.88-4.202-2.519c0.244-0.859-0.487-1.01-0.209-1.579   c-0.313-0.116-0.615-0.22-0.847-0.418c-0.313,0.035-0.465,0.232-0.731,0.325c-1.312-0.162-2.473-0.278-3.68,0   c-1.126,0.244-2.264,1.149-3.354,0.209c1.357-0.081,2.321-0.43,3.041-1.16c-0.232-1.776,1.335-1.753,1.578-3.053   c0.999,0.371,1.765,0.104,2.52-0.313c0.848,1.323,2.763,1.578,3.146,3.366c-0.546,0.093-1.021,0.267-1.567-0.104   c-0.197,0.615,0.488,1.172,0.836,1.578c0.325,0.081,0.383-0.116,0.627-0.104c0.047-0.371-0.035-0.592-0.104-0.848   c0.313,0,0.534,0.313,0.743,0.116c0.058-0.324,0.29-0.487,0.627-0.533c0.069-0.384-0.232-0.406-0.209-0.731   c0.348,0,0.511,0.499,0.835,0.209c0.035-0.94-0.998-0.824-1.148-1.579c0.627-0.186,0.824,0.081,1.253,0.325   c0.256,1.729,0.895,3.088,2.311,3.668c0.174,0.081,0.174-0.487,0-0.418c0.104-0.325,0.29,0.116,0.418,0.104   c0.255,0.035-0.059-0.476,0.324-0.313c-0.267-0.836-0.429-1.138-0.429-2.205c0.824,0,0.754,1.276,0.742,1.787   c0.488,0.674,1.208,1.625,2.415,1.254c0.371-0.023,0.336,0.359,0.627,0.418c0.452,0,0.673-0.244,1.16-0.209   c-0.116,0.998-0.023,1.787-0.209,2.832c-2.055-0.162-4.062-0.325-5.142-1.671c-0.313,0.312-1.207,0.058-1.475,0.406   C70.923,32.974,71.167,33.147,71.108,33.623z M61.126,20.603c0.325-0.151,0.15,0.609-0.104,0.522   C60.975,20.875,61.207,20.898,61.126,20.603z M74.672,27.332c-0.197-0.256-0.359-0.546-0.627-0.743   c0.337-0.534,0.558-1.184,0.94-1.683c0.499-0.035,0.476,0.429,1.057,0.313c-0.128,0.312-0.035,0.359,0.093,0.638   c0.464-0.231,0.94,0.012,1.381,0.104c0.082-0.406-0.231-0.406-0.429-0.533c0.162-0.209,0.742-0.023,0.951-0.209   c-0.034,0.243,0.023,0.406,0.209,0.429c0.012,0.221-0.371,0.047-0.522,0.093c0.07,0.221,0.197,0.372,0.337,0.522   c-0.151,0.012-0.302,0.035-0.441,0.104c-0.058,0.755,0.372,0.999,0.778,1.277c0.255-0.209,0.708-0.221,0.963-0.441   c0.268,0.209,0.477,0.465,0.558,0.859C78.038,28.109,76.959,26.693,74.672,27.332z"/></g></svg>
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

				const navLinks = document.querySelectorAll('.chapter-menu a')
				navLinks.forEach(link => {
					link.addEventListener('click', (e) => {
						const link = e.currentTarget
						const slug = link.parentElement.dataset.slug
						const chapterIdx = link.dataset.idx
						if (!r.isMobile()) {
							window.location.hash = `chapter-${slug}`
						} else {
							document.body.setAttribute('style', `--n: ${sections.length}; --i: ${chapterIdx};`)
							window.location.hash = slug
						}
					})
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
			window.addEventListener('debouncedresize', () => {
				if (!r.isDesktop()) {
					this.chapters.forEach(c => c.restart())
				}
			})
		}
	}

	PhotoEssay.init()
}())
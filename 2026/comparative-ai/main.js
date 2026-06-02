import data from './data'
import Lightbox from '../../code/lightbox/main'

(function () {
	class Header {
		constructor() {
			this.isVisible = false
			this.container = document.querySelector('.post-header .conveyor')
			this.screens = this.container.querySelectorAll('.conveyor-screen')

			this.insertHTML()
			this.saveSelectors()
			this.sizeGridImages()
			this.addActiveObserver()
		}

		saveSelectors() {
			this.promptLetters = this.container.querySelectorAll('.gener-ai__prompt h3 span')
			this.smallGalleryImgs = this.container.querySelectorAll('.conveyor-screen:nth-of-type(2) .gener-ai__item')
		}

		// INSERT HTML

		insertHTML() {
			this.insertGradientHTML()

			this.screens.forEach((screen, idx) => {
				screen.dataset.idx = idx + 1

				const screenBG = screen.querySelector('.conveyor-screen__asset')
				switch (idx) {
					case 0:
						this.insertPromptHTML(screenBG)
						break
					case 1:
					case 2:
					case 3:
						this.insertGalleryHTML(idx, screenBG, 'small')
						break
					case 4:
						this.insertGalleryHTML(idx, screenBG, 'large')
						break
				}
			})
		}

		insertGradientHTML() {
			const gradientHTML = '<bg class="gener-ai__background"></bg>'
			this.container.insertAdjacentHTML('afterbegin', gradientHTML)
		}

		insertPromptHTML(screen) {
			screen.innerHTML = `
				<div class="gener-ai__prompt">
					<div class="gener-ai__prompt-container">
						<h3><span>${data.header.prompt.split('').join('</span><span>')}</span></h3>
						<span class="meta">Image prompt</span>
					</div>
				</div>
			`
		}

		insertGalleryHTML(idx, screen, type) {
			const imgCount = type === 'small' ? 4 : 56
			const showImgs = idx === 2 || idx === 3
			const addtlClass = showImgs ? 'show-imgs' : ''
			screen.innerHTML = `
				<div class="gener-ai__gallery gener-ai__gallery--${type} ${addtlClass}">
					<div class="gener-ai__items-wrapper">
						<div class="gener-ai__items-model gener-ai__items-model--seedream">
							${this.generateModelHTML(data.header, 'seedream', imgCount)}
						</div>
						<div class="gener-ai__items-model gener-ai__items-model--nanobanana">
							${this.generateModelHTML(data.header, 'nanobanana', imgCount)}
						</div>
					</div>
				</div>
			`
		}

		generateModelHTML(data, model, imgCount) {
			const imgPath = `${_row.fastlyCDN}/projects/2026/comparative-ai/assets/${data.dir}/${model}`

			let modelHTML = ''
			for (let idx = 1; idx <= imgCount; idx++) {
				const imgFile = imgCount < 16 ? idx : `${idx}-thumb`
				modelHTML += `
					<div class="gener-ai__item">
						<figure class="gener-ai__item-image image">
							<div class="image__container">
								<div class="image__wrapper" style="--blurry-bg-img: url('${imgPath}/${imgFile}.webp')">
									<img src="${imgPath}/${imgFile}.webp" loading="lazy" />
								</div>
							</div>
						</figure>
					</div>
				`
			}

			return modelHTML
		}

		// IMAGE SIZE

		sizeGridImages() {
			const observer = new ResizeObserver(entries => {
				for (const entry of entries) {
					const galleryEl = entry.target
					const gap = innerWidth < 768 ? 10 : 15
					const cols = galleryEl.classList.contains('gener-ai__gallery--small') ? 2 : 7
					const imgSpace = galleryEl.querySelector('.gener-ai__items-model').clientWidth
					const rowHeight = (imgSpace - 40 - ((cols - 1) * gap)) / cols
					debugger
					
					galleryEl.style.setProperty('--gap', `${gap}px`)
					galleryEl.style.setProperty('--cols', cols)
					galleryEl.style.setProperty('--row-height', `${rowHeight}px`)
				}
			})

			// document.querySelectorAll('.gener-ai__gallery').forEach(el => observer.observe(el))
		}

		// LISTENERS

		addActiveObserver() {
			const throttledScroll = this.watchScroll()
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						this.setContainerVisibility(true)
						window.addEventListener('scroll', throttledScroll)
					} else {
						this.setContainerVisibility(false)
						window.removeEventListener('scroll', throttledScroll)
					}
				})
			})

			observer.observe(this.container)
		}

		watchScroll() {
			let ticking = false
			return () => {
				if (!ticking) {
					requestAnimationFrame(() => {
						this.setState()
						ticking = false
					})
					ticking = true
				}
			}
		}

		setContainerVisibility(visible) {
			if (visible) {
				this.isVisible = true
				this.container.classList.add('visible')
			} else {
				this.isVisible = false
				this.container.classList.remove('visible')
			}
		}

		setState() {
			const activeScreen = this.container.querySelectorAll('.conveyor-screen--active')

			activeScreen.forEach((screen, i) => {
				// sometimes conveyor applies active class to 2 screens at once
				if (i > 0) {
					screen.classList.remove('conveyor-screen--active')
					return
				}

				const rect = screen.getBoundingClientRect()
				const pxScrolled = rect.top * -1
				const pctScrolled = (pxScrolled / rect.height).toFixed(2)
				// console.log(pctScrolled)

				const idx = parseInt(screen.dataset.idx)
				switch (idx) {
					case 1:
						this.typePrompt(pctScrolled)
						break
					case 2:
						this.revealSmallGallery(pctScrolled)
						break
					case 3:
						this.fadeGallery(pctScrolled, screen)
						break
					case 4:
						this.fadeGallery(pctScrolled, screen)
						break
					case 5:
						this.revealBigGallery(screen)
						break
				}
			})
		}

		typePrompt(pctScrolled) {
			// delay and then speed up transition
			pctScrolled = (pctScrolled - .1) * 3

			const point = Math.ceil(pctScrolled * this.promptLetters.length)
			this.promptLetters.forEach((letter, idx) => {
				const shouldBeVisible = point > idx
				const isVisible = letter.classList.contains('visible')
				if (shouldBeVisible !== isVisible) {
					shouldBeVisible ? letter.classList.add('visible') : letter.classList.remove('visible')
				}
			})
		}

		revealSmallGallery(pctScrolled) {
			// delay and then speed up transition
			pctScrolled = (pctScrolled - .05) * 4

			if (pctScrolled === 0) return

			const point = Math.ceil(pctScrolled * this.smallGalleryImgs.length)
			this.smallGalleryImgs.forEach((img, idx) => {
				const shouldBeVisible = point > idx
				const isVisible = img.classList.contains('show-img')
				if (shouldBeVisible !== isVisible) {
					shouldBeVisible ? img.classList.add('show-img') : img.classList.remove('show-img')
				}
			})
		}

		fadeGallery(pctScrolled, screen) {
			let opacity = Math.max(1 - pctScrolled * 3, 0.2)

			// In the last 10%, recover back to 1
			if (pctScrolled > 0.9) {
				const recoveryFactor = (pctScrolled - 0.9) / 0.1
				opacity = 0.2 + (1 - 0.2) * recoveryFactor
			}

			screen.style.setProperty('--highlight-gallery', opacity)
		}

		revealBigGallery(screen) {
			screen.classList.add('show-imgs')
		}
	}

	class Grid {
		constructor(container, idx) {
			this.isVisible = false
			this.filters = {}
			this.container = container
			this.windowHeight = window.innerHeight

			this.sideScroll = this.container.classList.contains('sidescroll')

			this.insertHTML(idx)
			this.saveSelectors()
			this.addListeners()
			this.addFilterListeners()

			if (this.sideScroll && !r.isDesktop()) {
				this.setGridHeight()
				this.addHorizontalScrollListener()
			}

			Lightbox.init('.gener-ai__grid')
		}

		saveSelectors() {
			this.imgsContainer = this.container.querySelector('.gener-ai__items-container')
			this.imgsWrapper = this.container.querySelector('.gener-ai__items-wrapper')
			this.prompt = this.container.querySelector('.gener-ai__prompt')
			this.promptLetters = this.container.querySelectorAll('.gener-ai__prompt h3 span')
			this.gridContainer = this.container.querySelector('.gener-ai__items')
			this.gridItems = this.container.getElementsByClassName('gener-ai__item')
			this.filterBtns = this.container.getElementsByClassName('gener-ai__filter')
		}

		// INSERT HTML

		insertHTML(idx) {
			const innerEl = this.container.querySelector('.image__container')

			const filtersHTML = this.generateFiltersHTML(idx)
			const imagesHTML = this.generateImagesHTML(idx)
			const gridHTML = `
				<div class="gener-ai__background"></div>
				<div class="gener-ai__content">
					<div class="gener-ai__prompt">
						<div class="gener-ai__prompt-container">
							<h3><span>${data.grids[idx].prompt.split('').join('</span><span>')}</span></h3>
							<span class="meta">Image prompt</span>
						</div>
					</div>
					${imagesHTML}
					${filtersHTML}
				</div>
			`

			innerEl.innerHTML = gridHTML
			this.container.classList.add('gener-ai__grid')
		}

		generateFiltersHTML(idx) {
			let filtersHTML = ''

			data.grids[idx].filters.forEach(term => {
				const termVal = term.toLowerCase()
				filtersHTML += `
					<button type="button" class="gener-ai__filter" data-key="stereotype" data-val="${termVal}">${term}</button>
				`
			})

			return `
				<div class="gener-ai__filters">
					<div class="gener-ai__filters-header">
						<span class="gener-ai__filters-header__prompt">“${data.grids[idx].prompt}”</span>
						<span class="gener-ai__filters-header__label meta">Filters</span>
					</div>
					<div class="gener-ai__filters-buttons">
						<div class="gener-ai__filters-buttons__wrapper">
							${filtersHTML}
						</div>
					</div>
				</div>
			`
		}

		generateImagesHTML(idx) {
			return `
				<div class="gener-ai__items">
					<div class="gener-ai__items-container">
						<div class="gener-ai__items-scroll-wrapper">
							<div class="gener-ai__items-wrapper">
								<div class="gener-ai__items-model gener-ai__items-model--seedream">
									${this.generateModelHTML(data.grids[idx], 'seedream')}
								</div>
								<div class="gener-ai__items-model gener-ai__items-model--nanobanana">
									${this.generateModelHTML(data.grids[idx], 'nanobanana')}
								</div>
							</div>
						</div>
					</div>
				</div>
			`
		}

		generateModelHTML(data, model) {
			const imgPath = `${_row.fastlyCDN}/projects/2026/comparative-ai/assets/${data.dir}/${model}`

			let modelHTML = ''
			for (const [idx, stereotypes] of Object.entries(data.images[model])) {
				modelHTML += `
					<div class="gener-ai__item" data-stereotype="${stereotypes.join(',')}">
						<figure class="gener-ai__item-image image">
							<div class="image__container">
								<div class="image__wrapper" style="--blurry-bg-img: url('${imgPath}/${idx}-thumb.webp')">
									<img
										src="${imgPath}/${idx}-thumb.webp"
										data-lightbox-src="${imgPath}/${idx}.webp"
										loading="lazy"
									/>
								</div>
							</div>
						</figure>
					</div>
				`
			}

			return modelHTML
		}

		// LISTENERS

		addListeners() {
			this.addActiveObserver()
			this.addResizeListener()
		}

		addActiveObserver() {
			const throttledScroll = this.watchScroll()
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						this.initializeScrollState()
						window.addEventListener('scroll', throttledScroll)
					} else {
						this.setContainerVisibility(false)
						window.removeEventListener('scroll', throttledScroll)
					}
				})
			})

			observer.observe(this.container)
		}

		watchScroll() {
			let ticking = false
			return () => {
				if (!ticking) {
					requestAnimationFrame(() => {
						this.setState()
						ticking = false
					})
					ticking = true
				}
			}
		}

		initializeScrollState() {
			this.setContainerVisibility(true)

			this.introScrollHeight = this.prompt.offsetHeight

			/**
			 * pts[0]: letters appear sequentially
			 * pts[1]: prompt fades out
			 * pts[2]: grid background & filters appear
			 * pts[3]: images appear
			 */
			this.triggerPts = [[0, 65], [65, 90], [80, 95], [95, 100]]
		}

		setContainerVisibility(visible) {
			if (visible) {
				this.isVisible = true
				this.container.classList.add('visible')
			} else {
				this.isVisible = false
				this.container.classList.remove('visible')
			}
		}

		setState() {
			const rect = this.container.getBoundingClientRect()
			if (rect.top <= 0 && rect.bottom >= this.windowHeight) {
				this.container.classList.add('fixed')

				const pxScrolled = Math.abs(rect.top)
				if (pxScrolled < this.introScrollHeight) {
					const pctScrolled = Math.floor(pxScrolled / this.introScrollHeight * 100)
					this.triggerPts.forEach((pt, idx) => {
						if (pctScrolled >= pt[0] && pctScrolled <= pt[1]) {
							this.setStateByTrigger(idx, pctScrolled)
						}
					})
				} else {
					this.resetToEnd()
				}
			} else {
				this.container.classList.remove('fixed')
				if (rect.top > 0) {
					this.resetToStart()
				}
			}
		}

		setStateByTrigger(idx, pctScrolled) {
			const percentageTraveled = ((pctScrolled - this.triggerPts[idx][0]) / (this.triggerPts[idx][1] - this.triggerPts[idx][0])).toFixed(2)

			switch (idx) {
				case 0:
					this.hideGrid()
					this.setPromptVisibility(1)
					this.typePrompt(pctScrolled)
					break
				case 1:
					this.setPromptVisibility(1 - percentageTraveled)
					this.hideGrid()
					break
				case 2:
					this.setGridVisibility(percentageTraveled)
					break
				case 3:
					this.setPromptVisibility(0)
					this.setGridVisibility(1)
					break
			}
		}

		hideGrid() {
			this.container.style.setProperty('--filter-opacity', 0)
			this.container.classList.remove('show-imgs')
		}

		setGridVisibility(opacity) {
			this.container.style.setProperty('--filter-opacity', opacity)
			this.container.classList.add('show-imgs')
		}

		setPromptVisibility(opacity) {
			this.container.style.setProperty('--prompt-opacity', opacity)
		}

		typePrompt(pctScrolled) {
			const point = Math.ceil(pctScrolled / this.triggerPts[0][1] * this.promptLetters.length)
			this.promptLetters.forEach((letter, idx) => {
				const shouldBeVisible = point > idx
				const isVisible = letter.classList.contains('visible')
				if (shouldBeVisible !== isVisible) {
					shouldBeVisible ? letter.classList.add('visible') : letter.classList.remove('visible')
				}
			})
		}

		resetToStart() {
			this.hideGrid()
			this.setPromptVisibility(1)
			this.typePrompt(0)
		}

		resetToEnd() {
			this.typePrompt(100)
			this.setPromptVisibility(0)
			this.setGridVisibility(1)
		}

		addResizeListener() {
			window.addEventListener('debouncedresize', () => {
				this.windowHeight = window.innerHeight
				this.introScrollHeight = this.prompt.offsetHeight
			})
		}

		// HORIZONTAL SCROLL

		setGridHeight() {
			const scrollWidth = this.imgsWrapper.scrollWidth - this.imgsWrapper.clientWidth + window.innerHeight
			this.imgsContainer.style.height = `${scrollWidth + 20}px`
		}

		addHorizontalScrollListener() {
			this.currentY = false
			this.deltaY = false

			// https://alvarotrigo.com/blog/scroll-horizontally-with-mouse-wheel-vanilla-java/
			const scrollCB = (e) => this.horizontalScroll(e)

			// only use the scroll callback when the grid is actually in view
			const observer = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						window.addEventListener('scroll', scrollCB, {passive: true})
					} else {
						window.removeEventListener('scroll', scrollCB)
						const container = this.imgsContainer
						const isAboveScrollPos = this.offsetTop(container) + container.offsetHeight > document.documentElement.scrollTop + innerHeight
						this.resetPosition(isAboveScrollPos)
					}
				})
			}, { rootMargin: '-50%' })
			observer.observe(this.imgsContainer)
		}

		horizontalScroll(e) {
			const container = this.imgsContainer
			const isAboveScrollPos = this.offsetTop(container) + container.offsetHeight > document.documentElement.scrollTop + innerHeight
			if (this.inFullView(container)) {
				const isBelowScrollPos = this.offsetTop(container) < document.documentElement.scrollTop
				const scrollHorizontally = isBelowScrollPos && isAboveScrollPos

				if (scrollHorizontally) {
					let deltaY = false
					if (e.deltaY) {
						deltaY = e.deltaY
					} else {
						this.scrollTop = this.scrollTop || document.documentElement.scrollTop
						deltaY = document.documentElement.scrollTop - this.scrollTop
						this.scrollTop = document.documentElement.scrollTop
					}

					if (deltaY) {
						this.scrollLeft = this.scrollLeft || 0
						this.scrollLeft += deltaY
						this.imgsWrapper.style.transform = `translate3d(-${this.scrollLeft}px, 0, 0)`
					}
				}
			} else {
				this.scrollTop = false
				this.resetPosition(isAboveScrollPos)
			}
		}

		resetPosition(isAbove) {
			if (isAbove) {
				this.scrollLeft = 0
				this.imgsWrapper.style.transform = 'translate3d(0, 0, 0)'
			} else {
				let scrollRightTransform = parseInt(this.imgsContainer.style.height) - innerHeight
				this.imgsWrapper.style.transform = `translate3d(-${scrollRightTransform}px, 0, 0)`
				this.scrollLeft = scrollRightTransform
			}
		}

		inFullView(el) {
			const rect = el.getBoundingClientRect()
			return rect.top <= 0 && rect.bottom > document.documentElement.clientHeight
		}

		offsetTop(el) {
			const rect = el.getBoundingClientRect()
			const scrollTop = window.pageYOffset || document.documentElement.scrollTop
			return Math.round(rect.top + scrollTop)
		}

		// FILTERING

		addFilterListeners() {
			[...this.filterBtns].forEach(btn => btn.addEventListener('click', (e) => this.filterClick(e.currentTarget)))
		}

		filterClick(btn) {
			const cat = btn.dataset.key
			const val = btn.dataset.val

			const filterSelected = this.filters[cat] && this.filters[cat] === val
			filterSelected ? this.deselectFilter(cat, btn) : this.selectFilter(cat, val)

			this.filterItems()
		}

		selectFilter(cat, val) {
			this.filters[cat] = val
				;[...this.filterBtns].forEach(btn => {
					if (btn.dataset.key === cat) {
						btn.dataset.val === val ? btn.classList.add('button--selected') : btn.classList.remove('button--selected')
					}
				})
		}

		deselectFilter(cat, btn) {
			this.filters[cat] = ''
			btn.classList.remove('button--selected')
		}

		filterItems() {
			[...this.gridItems].forEach(item => {
				let match = true
				let filterSelected = false
				for (let filterType in this.filters) {
					let filterValue = this.filters[filterType]
					if (filterValue !== '') {
						filterSelected = true
						if (item.dataset[filterType].indexOf(filterValue) < 0) match = false
					}
				}

				const img = item.querySelector('.image')
				if (match) {
					if (filterSelected) {
						img.classList.add('highlight')
						img.classList.remove('lowlight')
					} else {
						img.classList.remove('highlight')
						img.classList.remove('lowlight')
					}
				} else {
					img.classList.remove('highlight')
					img.classList.add('lowlight')
				}
			})
		}
	}

	const GenerativeAI = {
		init() {
			this.grids = []

			document.body.classList.add('gener-ai')

			this.initHeader()
			this.initGrids()
			this.initGalleries()
			this.addTabFocusListener()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function () { LazyLoad.observe() })
			}
		},

		initHeader() {
			new Header()
		},

		initGrids() {
			const images = document.querySelectorAll('.grid')
			images.forEach((img, idx) => {
				this.grids.push(new Grid(img, idx))
			})
		},

		initGalleries() {
			const modelImages = document.querySelectorAll('.gallery--double .image')
			modelImages.forEach(img => {
				if (img.innerText.toLowerCase().includes('seedream')) {
					img.classList.add('seedream')
				} else if (img.innerText.toLowerCase().includes('nano banana')) {
					img.classList.add('nanobanana')
				}
			})
		},

		addTabFocusListener() {
			document.addEventListener('visibilitychange', () => {
				this.grids.forEach(grid => {
					if (document.hidden && grid.isVisible) {
						grid.container.classList.remove('visible')
					} else if (!document.hidden && grid.isVisible) {
						grid.container.classList.add('visible')
					}
				})
			})
		}
	}

	GenerativeAI.init()

}())
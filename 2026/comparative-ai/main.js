import data from './data'
import Lightbox from '../../code/lightbox/main'

(function () {

	class Grid {
		constructor(container, idx) {
			this.filters = {}
			this.container = container
			this.windowHeight = window.innerHeight

			this.insertGrid(idx)
			this.saveSelectors()
			this.addListeners()
			this.addFilterListeners()

			Lightbox.init('.gener-ai__grid')

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function () { LazyLoad.observe() })
			}
		}

		saveSelectors() {
			this.prompt = this.container.querySelector('.gener-ai__prompt')
			this.promptLetters = this.container.querySelectorAll('.gener-ai__prompt h3 span')
			this.gridContainer = this.container.querySelector('.gener-ai__items')
			this.gridItems = this.container.getElementsByClassName('gener-ai__item')
			this.filterContainer = this.container.getElementsByClassName('gener-ai__filter')
			this.filterBtns = this.container.getElementsByClassName('gener-ai__filter')
		}

		// INSERT HTML

		insertGrid(idx) {
			const innerEl = this.container.querySelector('.image__container')

			const filtersHTML = this.generateFiltersHTML(idx)
			const imagesHTML = this.generateImagesHTML(idx)
			const gridHTML = `
				<div class="gener-ai__content">
					<div class="gener-ai__prompt">
						<div class="gener-ai__prompt-container">
							<h3><span>${data[idx].prompt.split('').join('</span><span>')}</span></h3>
							<span class="meta">Image prompt</span>
						</div>
					</div>
					${imagesHTML}
					${filtersHTML}
				</div>
			`

			innerEl.innerHTML = gridHTML
			this.container.className = 'image image--fullwidth image--landscape gener-ai__grid unloaded'
		}

		generateFiltersHTML(idx) {
			let filtersHTML = ''

			data[idx].filters.forEach(term => {
				const termVal = term.toLowerCase()
				filtersHTML += `
					<button type="button" class="gener-ai__filter" data-key="stereotype" data-val="${termVal}">${term}</button>
				`
			})

			return `
				<div class="gener-ai__filters">
					${filtersHTML}
				</div>
			`
		}

		generateImagesHTML(idx) {
			return `
				<div class="gener-ai__items">
					<div class="gener-ai__items-wrapper">
						<div class="gener-ai__items-model gener-ai__items-model--seedream">
							${this.generateModelHTML(data[idx], 'seedream')}
						</div>
						<div class="gener-ai__items-model gener-ai__items-model--nanobanana">
							${this.generateModelHTML(data[idx], 'nanobanana')}
						</div>
					</div>
				</div>
			`
		}

		generateModelHTML(data, model) {
			let modelHTML = ''

			for (const [idx, stereotypes] of Object.entries(data.images[model])) {
				modelHTML += `
					<div class="gener-ai__item" data-stereotype="${stereotypes.join(',')}">
						<figure class="gener-ai__item-image image">
							<div class="image__container">
								<div class="image__wrapper">
									<img
										src="${_row.fastlyCDN}/projects/2026/comparative-ai/assets/${data.dir}/${model}/${idx}-thumb.webp"
										data-lightbox-src="${_row.fastlyCDN}/projects/2026/comparative-ai/assets/${data.dir}/${model}/${idx}.webp"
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
						this.container.classList.remove('visible')
						window.removeEventListener('scroll', throttledScroll)
					}
				})
			})

			observer.observe(this.container)
		}

		initializeScrollState() {
			this.container.classList.add('visible')

			this.introScrollHeight = this.prompt.offsetHeight
			this.filtersHeight     = this.filterContainer.offsetHeight

			/**
			 * 0%      - pts[0]%: letters appear sequentially
			 * pts[1]% - pts[2]%: prompt fades out
			 * pts[2]% - pts[3]%: grid background appears
			 * pts[3]%+:          images appear
			 */
			this.triggerPts = [50, 60, 75, 85]
		}

		watchScroll() {
			let ticking = false
			return () => {
				if (!ticking) {
					requestAnimationFrame(() => {
						this.setGridState()
						ticking = false
					})
					ticking = true
				}
			}
		}

		setGridState() {
			const rect = this.container.getBoundingClientRect()
			if (rect.top <= 0 && rect.bottom >= this.windowHeight) {
				this.container.classList.add('fixed')

				const pctScrolled = Math.floor(Math.abs(rect.top) / this.introScrollHeight * 100)

				if (pctScrolled < this.triggerPts[0]) {
					this.hideGrid()
					this.setPromptVisibility(1)
					this.typePrompt(pctScrolled)
				} else if (pctScrolled < this.triggerPts[1]) {
					// pause before fading out
					this.setPromptVisibility(1)
					this.hideGrid()
				} else if (pctScrolled < this.triggerPts[2]) {
					const percentageTraveled = (pctScrolled - this.triggerPts[1]) / (this.triggerPts[2] - this.triggerPts[1])
					this.setPromptVisibility(1 - percentageTraveled)
					this.hideGrid()
				} else if (pctScrolled < this.triggerPts[3]) {
					this.setPromptVisibility(0)
					this.showGrid(false)
				} else {
					this.setPromptVisibility(0)
					this.showGrid()
				}
			} else {
				this.container.classList.remove('fixed')
			}
		}

		hideGrid() {
			this.container.classList.remove('show-grid')
			this.container.classList.remove('show-imgs')
		}

		showGrid(showImages = true) {
			this.container.classList.add('show-grid')
			showImages ? this.container.classList.add('show-imgs') : this.container.classList.remove('show-imgs')

			if (!r.isDesktop() && showImages) {
				
			}
		}

		setPromptVisibility(opacity) {
			this.prompt.style.opacity = opacity
		}

		typePrompt(pctScrolled) {
			this.prompt.style.opacity = 1
			const point = Math.ceil(pctScrolled / this.triggerPts[0] * this.promptLetters.length)
			this.promptLetters.forEach((letter, idx) => {
				const shouldBeVisible = point > idx
				const isVisible = letter.classList.contains('visible')
				if (shouldBeVisible !== isVisible) {
					shouldBeVisible ? letter.classList.add('visible') : letter.classList.remove('visible')
				}
			})
		}

		addResizeListener() {
			window.addEventListener('debouncedresize', () => {
				this.windowHeight = window.innerHeight
				this.introScrollHeight = this.prompt.offsetHeight
			})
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
			document.body.classList.add('gener-ai')

			this.insertGrids()
		},

		insertGrids() {
			const images = document.querySelectorAll('.grid')
			images.forEach((img, idx) => {
				new Grid(img, idx)
			})
		}
	}

	GenerativeAI.init()

}())
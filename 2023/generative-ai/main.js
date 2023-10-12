// https://restofworld.org/2023/ai-image-stereotypes/

import data from './data'
import Lightbox from '../../code/lightbox/main'

(function () {

	class Grid {
		constructor(container, idx) {
			this.filters 		= {}
			this.container 	= container.querySelector('.image__container')
			this.filterBtns = container.getElementsByClassName('gener-ai__filter')
			this.gridItems 	= container.getElementsByClassName('gener-ai__item')

			this.insertGrid(idx)
			this.addFadeInObserver()
			this.addFilterListeners()

			Lightbox.init('.gener-ai__grid')

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			}
		}

		insertGrid(idx) {
			const filtersHTML = this.generateFiltersHTML(idx)
			const imagesHTML = this.generateImagesHTML(idx)
			const gridHTML = `
				<div class="gener-ai__content">
					<h3 class="gener-ai__prompt">
						<span>Prompt</span>
						${data[idx].prompt}
					</h3>
					${filtersHTML}
					${imagesHTML}
				</div>
			`

			this.container.innerHTML = gridHTML
			this.container.parentElement.className = 'image image--fullwidth image--landscape gener-ai__grid unloaded'
		}

		generateFiltersHTML(idx) {
			let filtersHTML = ''

			data[idx].filters.forEach(term => {
				const termVal = term.toLowerCase()
				filtersHTML += `
					<button type="button" class="gener-ai__filter button" data-key="stereotype" data-val="${termVal}">${term}</button>
				`
			})

			return `
				<div class="gener-ai__filters">
					${filtersHTML}
				</div>
			`
		}

		generateImagesHTML(idx) {
			let imagesHTML = '<div class="gener-ai__items">'

			data[idx].images.forEach(image => {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				imagesHTML += `
					<div class="gener-ai__item" data-stereotype="${image.stereotypes.join(',')}">
						<figure class="gener-ai__item-image image">
							<div class="image__container">
								<div class="image__wrapper">
									<img
										data-src="${base}/wp-content/projects/2023/generative-ai/assets/${image.srcs.thumb}"
										data-lightbox-src="${base}/wp-content/projects/2023/generative-ai/assets/${image.srcs.full}"
									/>
								</div>
							</div>
						</figure>
					</div>
				`
			})
			imagesHTML += '</div>'

			return imagesHTML
		}

		addFadeInObserver() {
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const grid = entry.target

					if (entry.isIntersecting) {
						grid.classList.add('saturate')
					} else {
						if ( !grid.querySelector('.button--selected') ) {
							grid.classList.remove('saturate')
						}
					}
        })
			}, { threshold: 0, rootMargin: '-35% 0px -50% 0px' })

			observer.observe(this.container)
		}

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
						img.classList.add('saturate')
						img.classList.remove('desaturate')
					} else {
						img.classList.remove('saturate')
						img.classList.remove('desaturate')
					}
				} else {
					img.classList.remove('saturate')
					img.classList.add('desaturate')
				}
			})
		}
	}

	const GenerativeAI = {
		init() {
			document.body.classList.add('gener-ai')
			document.body.classList.add('dark-mode')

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
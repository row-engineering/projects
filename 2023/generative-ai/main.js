import data from './data'

(function () {

	class Grid {
		constructor(container, idx) {
			this.filters 		= {}
			this.container 	= container 
			this.filterBtns = container.getElementsByClassName('gener-ai__filter')
			this.gridItems 	= container.getElementsByClassName('gener-ai__item')

			this.insertGrid(idx)
			this.addFadeInObserver()
			this.addFilterListeners()
		}

		insertGrid(idx) {
			const filtersHTML = this.generateFiltersHTML(idx)
			const imagesHTML = this.generateImagesHTML(idx)
			const gridHTML = `
				<div class="gener-ai__content">
					${filtersHTML}
					${imagesHTML}
				</div>
			`

			this.container.innerHTML = gridHTML
			this.container.className = 'image image--fullwidth image--landscape gener-ai__grid'
		}

		generateFiltersHTML(idx) {
			let filtersHTML = ''

			data[idx].filters.forEach(term => {
				filtersHTML += `
					<div class="gener-ai__filters-terms">
						<button type="button" class="gener-ai__filter button button--subtle" data-key="stereotype" data-val="${term}">${term}</button>
					</div>
				`
			})

			return `
				<div class="gener-ai__sort">
					<div class="gener-ai__filters">
						${filtersHTML}
					</div>
				</div>
			`
		}

		generateImagesHTML(idx) {
			let imagesHTML = '<div class="gener-ai__items">'

			data[idx].images.forEach(image => {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				imagesHTML += `
					<div class="gener-ai__item" data-stereotype="${image.stereotypes}">
						<figure class="gener-ai__item-image image">
							<div class="image__container">
								<div class="image__wrapper">
									<img src="${base}/wp-content/projects/2023/generative-ai/assets/${image.srcs.thumb}">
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
					if (entry.intersectionRatio === 0) {
						return false
					} else {
						const el = entry.target
						el.classList.add('saturate')
						observer.unobserve(el)
					}
				})
			}, { threshold: 1, rootMargin: '0px 50%' })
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
					btn.dataset.val === val ? btn.classList.remove('button--subtle') : btn.classList.add('button--subtle')
				}
			})
		}

		deselectFilter(cat, btn) {
			this.filters[cat] = ''
			btn.classList.add('button--subtle')
		}

		filterItems() {
			[...this.gridItems].forEach(item => {
				let match = true
				for (let filterType in this.filters) {
					let filterValue = this.filters[filterType].toLowerCase()
					if (filterValue !== '') {
						if (item.dataset[filterType].indexOf(filterValue) < 0) match = false
					}
				}
				if (match) {
					item.classList.add('saturate')
					item.classList.remove('desaturate')
				} else {
					item.classList.add('desaturate')
					item.classList.remove('saturate')
				}
			})
		}
	}

	const GenerativeAI = {
		insertGrids() {
			const images = document.querySelectorAll('.image--fullwidth')
			images.forEach((img, idx) => {
				new Grid(img, idx)
			})
		}
	}

	GenerativeAI.insertGrids()

}())
import data from './data'

(function () {

	const GenerativeAI = {
		filters: {},
		filterBtns: document.getElementsByClassName('gener-ai__filter'),
		gridItems: document.getElementsByClassName('gener-ai__item'),

		init() {
			this.insertGrids()
			this.addFilterListeners()
		},

		insertGrids() {
			const images = document.querySelectorAll('.image--fullwidth')
			images.forEach((img, idx) => {
				this.insertGrid(img, idx)
			})
		},

		insertGrid(container, idx) {
			const filtersHTML = this.generateFiltersHTML(idx)
			const imagesHTML = this.generateImagesHTML(idx)
			const gridHTML = `
				<div class="gener-ai__content">
					${filtersHTML}
					${imagesHTML}
				</div>
			`

			container.innerHTML = gridHTML
			container.className = 'image image--fullwidth image--landscape gener-ai__grid'
		},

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
		},

		generateImagesHTML(idx) {
			let imagesHTML = '<div class="gener-ai__items">'

			data[idx].images.forEach(image => {
				imagesHTML += `
					<div class="gener-ai__item" data-stereotype="${image.stereotypes}">
						<figure class="gener-ai__item-image image">
							<div class="image__container">
								<div class="image__wrapper">
									<img src=${image.src}">
								</div>
							</div>
						</figure>
					</div>
				`
			})
			imagesHTML += '</div>'

			return imagesHTML
		},

		addFilterListeners() {
			[...this.filterBtns].forEach(btn => btn.addEventListener('click', (e) => this.filterClick(e.currentTarget)))
		},

		filterClick(btn) {
			const cat = btn.dataset.key
			const val = btn.dataset.val

			const filterSelected = this.filters[cat] && this.filters[cat] === val
			filterSelected ? this.deselectFilter(cat, btn) : this.selectFilter(cat, val)

			this.filterItems()
		},

		selectFilter(cat, val) {
			this.filters[cat] = val
			;[...this.filterBtns].forEach(btn => {
				if (btn.dataset.key === cat) {
					btn.dataset.val === val ? btn.classList.remove('button--subtle') : btn.classList.add('button--subtle')
				}
			})
		},

		deselectFilter(cat, btn) {
			this.filters[cat] = ''
			btn.classList.add('button--subtle')
		},

		filterItems() {
			[...this.gridItems].forEach(item => {
				let match = true
				for (let filterType in this.filters) {
					let filterValue = this.filters[filterType].toLowerCase().replaceAll(' ', '-')
					if (filterValue !== '') {
						if (item.dataset[filterType].indexOf(filterValue) < 0) match = false
					}
				}
				match ? item.classList.remove('desaturate') : item.classList.add('desaturate')
			})
		}
	}

	GenerativeAI.init()

}())
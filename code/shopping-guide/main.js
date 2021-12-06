import '../../vendor/isotope/isotope.row.min';
import ajax from '../../shared/utils/ajax'

(function() {
  const ShoppingGuide = {
    loadData() {
      const data = '/wp-content/projects/data/shopping-guide/index.json'
      ajax(data, this.init.bind(this), () => console.error('Failed to fetch data') )
    },

    init(data) {
      this.insertPt = document.body.querySelector('.post-container hr') || document.body.querySelector('.post-container .chapter_break')
      this.data = {
        items: [],
				filters: {}
      }
			this.arrangement = {
				filters: {},
				sort: ''
			}
			this.filterBtns = document.getElementsByClassName('shopping-guide__filter')


			if (!this.insertPt) {
				console.error('Could not find insertion point for content')
				return
			}

			try {
        data = JSON.parse(data)
      } catch(e) {
        console.error('Failed to parse data: ' + e)
				return
      }

			this.tidyData(data)
			this.insertMarkup()
			this.initIsotope()
			this.addFilterSortListeners()
    },

    tidyData(data) {
			let filteredItems = []
			let regions = []
			let occasions = []
			let categories = []

			data.forEach(item => {
        if (this.itemValid(item)) {
					filteredItems.push(item)
					if (regions.indexOf(item.region) < 0) regions.push(item.region)
					if (occasions.indexOf(item.occasion) < 0) occasions.push(item.occasion)
					if (categories.indexOf(item['item-type']) < 0) categories.push(item['item-type'])
				}
      })

			this.data.items = filteredItems
			this.data.filters = {
				region: regions,
				occasion: occasions,
				category: categories,
				price: ['Under $25', 'Under $50']
			}
    },

		itemValid(item) {
			return (
				item['item-name'].trim()	!== '' &&
				item['item-type'].trim()	!== '' &&
				item['price-usd'].trim()	!== '' &&
				item.platform.trim()			!== '' &&
				item.country.trim()				!== '' &&
				item.region.trim()				!== '' &&
				item.occasion.trim()			!== '' &&
				item.text.trim()					!== '' &&
				item.url.trim()						!== '' &&
				item.image.trim()					!== ''
			)
		},

		insertMarkup() {
			document.body.classList.add('shopping-guide')

			const filtersHTML = this.generateFiltersHTML()
			const itemsHTML = this.generateItemsHTML()

			this.deleteFallbackContent()
			this.insertPt.insertAdjacentHTML('afterend', `<div class="shopping-guide__content">${filtersHTML}${itemsHTML}</div>`)
		},

		generateFiltersHTML() {
			let filtersHTML = '<div class="shopping-guide__filters">'
			for (let filterType in this.data.filters) {
				const filterTerms = this.data.filters[filterType]
				filtersHTML += '<span>'
				filterTerms.forEach(term => {
					filtersHTML += `<button type="button" class="shopping-guide__filter button button--subtle" data-key="${filterType}" data-val="${term}">${term}</button>`
				})
				filtersHTML += '</span>'
			}
			filtersHTML += '</div>'

			return filtersHTML
		},

		generateItemsHTML() {
			let itemsHTML = '<div class="shopping-guide__items">'
			this.data.items.forEach(item => {
				const priceRange = parseFloat(item['price-usd']) < 25 ? 'Under $25' : parseFloat(item['price-usd']) < 50 ? 'Under $50' : 'Over $50'
				itemsHTML += `
					<div class="shopping-guide__item" data-region="${item.region}" data-occasion="${item.occasion}" data-region="${item.region}" data-category="${item['item-type']}" data-price="${priceRange}">
						<figure class="shopping-guide__item-image image">
							<div class="image__container">
								<div class="image__wrapper">
									<img src="/wp-content/projects/code/shopping-guide/images/${item['image']}">
								</div>
							</div>
						</figure>
						<div class="shopping-guide__item-info">
							<div class="shopping-guide__item-meta meta">
								<span class="item-country">${item['country']}</span>
								<span class="item-occasion">${item['occasion']}</span>
							</div>
							<h4 class="shopping-guide__item-name">
								${item['item-name']}
							</h4>
							<p class="shopping-guide__item-desc">
								${item['text']}
							</p>
							<a class="shopping-guide__item-link meta" href="${item['url']}" target="_blank">
								${item['price-usd']} on ${item['platform']}
							</a>
						</div>
					</div>
				`
			})
			itemsHTML += '</div>'

			return itemsHTML
		},

		deleteFallbackContent() {
			let nextSib = this.insertPt.nextElementSibling
			while (nextSib) {
				nextSib.parentElement.removeChild(nextSib)
				nextSib = this.insertPt.nextElementSibling
			}
		},

		initIsotope() {
			if (Isotope) {
				this.grid = new Isotope('.shopping-guide__items', {
					itemSelector: '.shopping-guide__item',
					layoutMode: 'fitRows',
					fitRows: {
						gutter: 25
					}
				})
			}
		},

		addFilterSortListeners() {
			const filterBtns = document.querySelectorAll('.shopping-guide__filter')
			filterBtns.forEach(btn => btn.addEventListener('click', (e) => this.filterItems(e.currentTarget)))
		},

		filterItems(btn) {
			const cat = btn.dataset.key
			const val = btn.dataset.val

			const filterSelected = this.arrangement.filters[cat] && this.arrangement.filters[cat] === val
			filterSelected ? this.deselectFilter(cat, btn) : this.selectFilter(cat, val)

			this.grid.arrange({filter: `.shopping-guide__item${this.filtrationSelectors()}`})
		},

		selectFilter(cat, val) {
			this.arrangement.filters[cat] = val
			;[...this.filterBtns].forEach(btn => {
				if (btn.dataset.key === cat) {
					btn.dataset.val === val ? btn.classList.remove('button--subtle') : btn.classList.add('button--subtle')
				}
			})
		},

		deselectFilter(cat, btn) {
			this.arrangement.filters[cat] = ''
			btn.classList.add('button--subtle')
		},

		filtrationSelectors() {
			// TO DO: 'under 50' should also return 'under 25'
			let selectors = ''
			for (let filterType in this.arrangement.filters) {
				const filterValue = this.arrangement.filters[filterType]
				if (filterValue !== '') {
					selectors += `[data-${filterType}="${filterValue}"]`
				}
			}
			return selectors
		},
  }

  ShoppingGuide.loadData()
}())
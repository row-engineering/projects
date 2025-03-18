// https://restofworld.org/2021/2021-holiday-gift-guide/

import '../../vendor/isotope/isotope.row.min'
import ajax from '../../shared/utils/ajax'

(function() {
  const ShoppingGuide = {
    loadData() {
			const regex = '(\/[0-9]{4}\/)'
			this.year =  window.config && config.year ? config.year : window.location.href.match(regex)[0].slice(1, -1)
      const data = `/wp-content/projects/data/shopping-guide/${this.year}.json`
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

			this.container = document.querySelector('.shopping-guide__content')
    },

    tidyData(data) {
			let filteredItems = []
			let regions = []
			let occasions = []
			let categories = []

			data.forEach(item => {
        if (this.itemValid(item)) {
					filteredItems.push(item)
					this.addTags(item.region, regions)
					this.addTags(item.occasion, occasions)
					this.addTags(item['item-type'], categories)
				}
      })

			this.data.items = filteredItems
			this.priceRange = (this.year === '2021') ? ['Under $15', 'Over $15'] : ['Under $25', 'Over $25']
			this.data.filters = {
				region: regions,
				occasion: occasions,
				category: categories,
				price: this.priceRange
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

		addTags(inputString, outputArray) {
			inputString.split(',').forEach(t => {
				t = t.trim()
				if (outputArray.indexOf(t) < 0) {
					outputArray.push(t)
				}
			})
		},

		insertMarkup() {
			document.body.classList.add('shopping-guide')

			const sortHTML = this.generateSortHTML()
			const itemsHTML = this.generateItemsHTML()
			const gridHTML = `
				<div class="shopping-guide__content">
					${sortHTML}
					${itemsHTML}
					<div class="shopping-guide__message">
						<h4>
							<span>(⊙_⊙)</span>
							No results. Try again!
						</h4>
					</div>
				</div>
			`

			this.deleteFallbackContent()
			this.insertPt.insertAdjacentHTML('afterend', gridHTML)
		},

		generateSortHTML() {
			let filtersHTML = '<div class="shopping-guide__filters">'
			for (let filterType in this.data.filters) {
				const filterTerms = this.data.filters[filterType]
				let filterHTML = ''
				filterTerms.forEach(term => {
					filterHTML += `<button type="button" class="shopping-guide__filter button button--subtle" data-key="${filterType}" data-val="${term}">${term}</button>`
				})
				filtersHTML += `
					<div class="shopping-guide__filters-group">
						<div class="shopping-guide__filters-terms">
							${filterHTML}
						</div>
					</div>
				`
			}
			filtersHTML += '</div>'

			return `
				<div class="shopping-guide__sort">
					${filtersHTML}
					<div class="shopping-guide__order">
						<span class="shopping-guide__order-wrapper">
							<select class="meta">
								<option value="" selected disabled>SORT BY</option>
								<option value="original">Default</option>
								<option value="price-asc">Price ↑</option>
								<option value="price-desc">Price ↓</option>
							</select>
							<svg><use xlink:href='#chevron'></use></svg>
						</span>
					</div>
				</div>
			`
		},

		generateItemsHTML() {
			let itemsHTML = '<div class="shopping-guide__items">'
			this.data.items.forEach(item => {
				const occasion = item['occasion-detail'] ? item['occasion-detail'] : item.occasion
				const itemType = item['item-type-detail'] ? item['item-type-detail'] : item['item-type']

				const priceCeiling = (this.year === '2021') ? 16 : 26
				const priceRange = parseFloat(item['price-usd']) < priceCeiling ? this.priceRange[0] : this.priceRange[1]
				itemsHTML += `
					<div class="shopping-guide__item" data-region="${item.region}" data-occasion="${occasion}" data-region="${item.region}" data-category="${itemType}" data-price="${priceRange}">
						<figure class="shopping-guide__item-image image unloaded">
							<div class="image__container">
								<div class="image__wrapper">
									<img src="${_row.fastlyCDN}/projects/code/shopping-guide/images/${item['image']}" loading="lazy">
								</div>
							</div>
						</figure>
						<div class="shopping-guide__item-info">
							<div class="shopping-guide__item-country meta">
								${item['country']}
							</div>
							<h4 class="shopping-guide__item-name">
								${item['item-name']}
							</h4>
							<p class="shopping-guide__item-desc">
								${item['text']}
							</p>
							<a class="shopping-guide__item-link meta" href="${item['url']}" target="_blank">
								US$<span class="shopping-guide__item-price">${item['price-usd']}</span> on ${item['platform']}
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
			while (nextSib && (!nextSib.classList.contains('chapter_break') && nextSib.tagName.toUpperCase() !== 'HR')) {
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
					},
					getSortData: {
						price: function(itemElem) {
							let price = itemElem.querySelector('.shopping-guide__item-price')
							if (price) {
								return parseInt(price.innerText)
							}
						}
					}
				})
			}
		},

		addFilterSortListeners() {
			const filterBtns = document.querySelectorAll('.shopping-guide__filter')
			filterBtns.forEach(btn => btn.addEventListener('click', (e) => this.filterItems(e.currentTarget)))
			
			const sortDropdown = document.querySelector('.shopping-guide__order select')
			sortDropdown.addEventListener('change', (e) => this.orderItems(e.currentTarget))

			this.grid.on('arrangeComplete', (filteredItems) => this.onArrange(filteredItems));
		},

		filterItems(btn) {
			const cat = btn.dataset.key
			const val = btn.dataset.val

			const filterSelected = this.arrangement.filters[cat] && this.arrangement.filters[cat] === val
			filterSelected ? this.deselectFilter(cat, btn) : this.selectFilter(cat, val)

			this.grid.arrange({filter: this.filterCallback.bind(this)})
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

		filterCallback(itemElem1, itemElem2) {
			// weird issue with Isotope wherein sometimes the first arg is the item element, but sometimes it's the 2nd arg, and the first arg is 0
			// see: https://github.com/metafizzy/isotope/issues/1542
			const item = itemElem1 || itemElem2
			let match = true
			for (let filterType in this.arrangement.filters) {
				const filterValue = this.arrangement.filters[filterType]
				if (filterValue !== '') {
					if (item.dataset[filterType].indexOf(filterValue) < 0) match = false
				}
			}
			return match
		},

		orderItems(dropdown) {
			switch (dropdown.value) {
				case 'original':
					this.grid.arrange({sortBy: 'original-order'})
					break;
				case 'price-asc':
					this.grid.arrange({sortBy: 'price', sortAscending: true})
					break;
				case 'price-desc':
					this.grid.arrange({sortBy: 'price', sortAscending: false})
					break;
			}
		},

		onArrange(filteredItems) {
			filteredItems.length ? this.container.classList.remove('shopping-guide__content--empty') : this.container.classList.add('shopping-guide__content--empty')
		}
  }

  ShoppingGuide.loadData()
}())
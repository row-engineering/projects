import ajax from '../../shared/utils/ajax'
import Lightbox from '../../code/lightbox/main'

(function() {
	const ElectionAITracker = {
		data: {
			items: {},
			updates: [],
			filters: {
				month: [],
				country: [],
				tag: []
			}
		},

		selectedFilters: {
			month: [],
			country: [],
			tag: []
		},

		monthAbbrs: ['Jan', 'Feb', 'March', 'April', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
		fullMonths: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],

		loadData() {
			let dataPath = '/wp-content/projects/data/election-ai/data-full.json'
			if (location.pathname.indexOf('dummy-data') > -1) {
				dataPath = '/wp-content/projects/2024/election-ai-tracker/dummy-data.json'
			}
			ajax(dataPath, this.checkResponse.bind(this), () => console.error('Failed to fetch data') )
		},

		checkResponse(response) {
			let data
			try {
				data = JSON.parse(response)
			} catch(e) {
				console.warn('Unable to load tracker data')
			}

			if (data) {
				this.init(data)
			}
		},

		init(data) {
			document.body.classList.add('election-ai')

			this.cleanData(data)
			this.insertContent()
			this.saveSelectors()
			this.addEventListeners()

			if (location.hash) {
				this.readHash()
			}
			document.documentElement.classList.add('smooth-scroll')	// wait until after the page has scrolled to the hash link

			Lightbox.init()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			}
		},

		/*******************
		 * DATA VALIDATION *
		 *******************/
		cleanData(items) {
			// just set this once & use it for the 'Recently Updated' list
			const aWeekAgo = new Date()
			aWeekAgo.setDate(aWeekAgo.getDate() - 7)

			// tidy items, set basic item & filter data
			items.forEach(item => {
				const valid = this.isItemValid(item)
				if (!valid) return

				const tidyItem = this.tidyItemFields(item)
				this.groupItemByMonth(tidyItem)
				this.updateAvailableFilterValues(tidyItem)
				this.updateRecentlyUpdatedItems(tidyItem, aWeekAgo)
			})

			// order months & items in reverse chron order
			this.arrangeItemsChronologically()
		},

		isItemValid(item) {
			let valid = true

			// make sure the values we need are not empty or TK
			const necessaryKeys = ['incident-date', 'publish-date', 'title', 'content']
			necessaryKeys.forEach(key => {
				if (!item[key] || this.isInvalidString(item[key])) {
					valid = false
				}
			})

			// make sure the required dates are in a valid format
			const incidentDate = new Date(item['incident-date'])
			const publishDate = new Date(item['publish-date'])
			if (isNaN(incidentDate.getMonth())) {
				console.warn(`Incident date is not valid: "${item['title']}"`)
				valid = false
			}
			if (isNaN(publishDate.getMonth())) {
				console.warn(`Publish date is not valid: "${item['title']}"`)
				valid = false
			}

			// make sure the publish date isn't in the future
			if (item['publish-date'] > Date.now()) {
				valid = false
			}

			return valid
		},

		tidyItemFields(item) {
			let tidyItem = {}

			// remove unneeded, empty or TK values
			const excludedKeys = ['field', 'description', 'keywords', 'thumbnail', 'reporter']
			Object.keys(item).forEach(key => {
				if (item[key] && !this.isInvalidString(item[key])) {
					if (excludedKeys.indexOf(key) < 0) {
						tidyItem[key] = item[key]
					}
				}
			})

			// set a default slug if none is specified
			if (!tidyItem['slug']) {
				tidyItem['slug'] = this.generateSlug(tidyItem['title'])
			}

			// parse markdown
			Object.keys(tidyItem).forEach(key => {
				if (key === 'content' || key.indexOf('link-') === 0) {
					tidyItem[key] = this.parseMarkdown(tidyItem[key])
				}
			})

			// split comma-separate values into arrays
			tidyItem.platform = item.platform.split(',').map(p => p.trim()).filter(p => p.length)
			tidyItem.country = item.country.split(',').map(c => c.trim()).filter(c => c.length)
			tidyItem.format = item.format.split(',').map(f => f.trim()).filter(f => f.length)

			// convert date strings to Date objects
			tidyItem['incident-date'] = new Date(item['incident-date'])
			tidyItem['publish-date'] = new Date(item['publish-date'])
			if (item['updated-date']) {
				tidyItem['updated-date'] = new Date(item['updated-date'])
			}
			if (item['election-date']) {
				let electionDates = []
				const dates = item['election-date'].split('-')
				dates.forEach(date => electionDates.push(new Date(date)))
				tidyItem['election-date'] = electionDates
			}

			// save the month separately, b/c we use it so much
			tidyItem['month'] = tidyItem['incident-date'].getMonth()

			// normalize platform values
			tidyItem.platform = tidyItem.platform.map(p => {
				switch (p.toLowerCase()) {
					case 'youtube':
						p = 'YouTube'
						break
					case 'instagram':
						p = 'Instagram'
						break
					case 'tiktok':
						p = 'TikTok'
						break
					case 'x':
					case 'twitter':
					case 'x/twitter':
					case 'twitter/x':
						p = 'X/Twitter'
						break
					case 'facebook':
					case 'fb':
						p = 'Facebook'
						break
					case 'unknown':
						p = 'Unknown'
						break
					default:
						p = p
				}
				return p
			})

			return tidyItem
		},

		isInvalidString(value) {
			let isInvalid = false
			if (typeof value === 'string' && value.match(/\b(tk)+\b/i)) {
				isInvalid = true
			}
			return isInvalid
		},

		generateSlug(title) {
			// ignored words: the, to, it, a, an
			// also ignored: anything that isn't a letter, number or space
			let simplerTitle = title.replaceAll(/\bthe\b|\bto\b|\bit\b|\ban\b|\ba\b|[^\w\s]/g, '')
			return simplerTitle.split(/[\s]+/).slice(0,5).map(w => w.toLowerCase()).join('-')
		},

		parseMarkdown(text) {
			let match

			const boldRegex = new RegExp(/\*\*([^*]+)\*\*/)
			while (match = text.match(boldRegex)) {
				text = text.replace(match[0], `<strong>${match[1]}</strong>`)
			}

			const italicsRegex = new RegExp(/\*([^*]+)\*/)
			while (match = text.match(italicsRegex)) {
				text = text.replace(match[0], `<em>${match[1]}</em>`)
			}

			const linksRegex = new RegExp(/\[([^\]]+)\]\(([^\)]+)\)/)
			while (match = text.match(linksRegex)) {
				text = text.replace(match[0], `<a href="${match[2]}" target="_blank">${match[1]}</a>`)
			}

			return text
		},

		groupItemByMonth(item) {
			// group by month
			const month = item['month']
			if (!this.data.items[month]) {
				this.data.items[month] = []
			}
			this.data.items[month].push(item)
		},

		updateAvailableFilterValues(item) {
			// save available filter values: platform, country, month
			// also sort them alphabetically

			item['platform'].forEach(p => {
				if (this.data.filters.tag.indexOf(p) < 0) {
					this.data.filters.tag.push(p)
				}
			})
			this.data.filters.tag.sort()

			item['country'].forEach(c => {
				if (this.data.filters.country.indexOf(c) < 0) {
					this.data.filters.country.push(c)
				}
			})
			this.data.filters.country.sort()

			const fullMonth = this.fullMonths[item['month']]
			if (this.data.filters.month.indexOf(fullMonth) < 0) {
				this.data.filters.month.push(fullMonth)
			}
			this.data.filters.month = this.data.filters.month.sort((a, b) => {
				return this.fullMonths.indexOf(a) - this.fullMonths.indexOf(b)
			})
		},

		updateRecentlyUpdatedItems(item, aWeekAgo) {
			if (item['updated-date'] && item['updated-date'] >= aWeekAgo) {
				this.data.updates.push(item)
			}
		},

		arrangeItemsChronologically() {
			// arrange monthly items in reverse chronological order
			Object.values(this.data.items).map(monthlyItems => {
				return monthlyItems.sort((a, b) => b['incident-date'] - a['incident-date'])
			})

			// arrange recently updated items in reverse chronological order
			this.data.updates.sort((a, b) => b['updated-date'] - a['updated-date'])
		},

		/***********
		 * CONTENT *
		 ***********/
		insertContent() {
			this.postContent = document.querySelector('.post-content')
			this.postHeader = document.querySelector('.post-header')

			this.insertAnimationSpaceholder()
			this.movePostContent()
			this.insertCollabCredit()
			this.insertRecentlyUpdated()

			AIHeader.init()
			this.postHeader.style = `--header-height: ${this.postHeader.clientHeight}px`
			window.dispatchEvent(new Event('resizecanvas'))

			this.insertFilters()

			this.postHeader.classList.add('complete')

			this.insertItems()
			this.collapseTallItems()
			this.sizeVideoThumbnails()
		},

		insertAnimationSpaceholder() {
			const animationSpacePlaceholder = '<div class="header-animation-placeholder" style="width: 100%; max-width: 820px; height: calc(min(100vw, 820px) / 2.8); margin: 40px 0;"></div>'
			const headerText = this.postHeader.querySelector('.post-header__text')
			if (headerText) {
				headerText.insertAdjacentHTML('afterend', animationSpacePlaceholder)
			}
		},

		movePostContent() {
			const container = document.createElement('div')
			container.className = 'election-ai__intro'
			while (this.postContent.childNodes.length > 0) {
				container.appendChild(this.postContent.childNodes[0]);
			}
			this.postHeader.appendChild(container);
		},

		insertCollabCredit() {
			const collabHTML = `
				<div class="election-ai__collab">
					<a href="https://luminategroup.com/" target="_Blank">With support from
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 22"><path d="m15.333 2.473c-1.547-1.548-3.518-2.366-6.109-2.366-5.477 0-9.157 3.967-9.157 9.87 0 5.802 3.665 9.551 9.336 9.551 4.296 0 7.516-2.25 8.401-5.874l.042-.17h-4.571l-.03.095c-.527 1.559-1.868 2.383-3.878 2.383-2.769 0-4.42-1.642-4.783-4.75h13.32l.01-.126c.002-.018.037-.438.037-1.037.038-3.203-.867-5.823-2.618-7.576m-10.635 5.597c.467-2.82 2.11-4.432 4.526-4.432 2.526 0 4.044 1.572 4.288 4.432z" transform="translate(131.753 2.472)"/><path d="m0 2.72v18.786h13.348v-4.208h-8.651v-14.579h-4.697m58.43-.247c-2.583 0-4.694 1.13-5.973 3.19-1.146-2.06-3.187-3.19-5.773-3.19-2.319 0-4.236.927-5.45 2.623v-2.197h-4.154v18.608h4.511v-10.989c0-2.501 1.469-4.117 3.742-4.117 2.287 0 3.598 1.591 3.598 4.366v10.74h4.512v-10.989c0-2.501 1.469-4.117 3.741-4.117 2.265 0 3.564 1.591 3.564 4.366v10.74h4.511v-11.52c0-4.635-2.616-7.514-6.829-7.514m11.278 19.281h4.45v-18.787h-4.45zm18.828-19.281c-2.471 0-4.333.89-5.54 2.644v-2.218h-4.142v18.608h4.498v-10.634c0-2.802 1.497-4.543 3.907-4.543 2.393 0 3.659 1.558 3.659 4.507v10.67h4.498v-11.592c0-4.66-2.572-7.442-6.88-7.442m19.241 0c-4.793 0-7.727 2.204-8.262 6.205l-.02.156h4.53l.02-.114c.335-1.913 1.52-2.804 3.732-2.804 1.572 0 3.446.544 3.446 3.136v.942l-5.553.558c-4.283.443-6.546 2.459-6.546 5.83 0 3.256 2.818 5.619 6.702 5.619 2.428 0 4.361-.857 5.752-2.549v2.122h4.107v-12.309c0-4.443-2.734-6.792-7.908-6.792m3.411 10.437v1.338c0 2.81-1.62 4.488-4.334 4.488-1.87 0-3.126-1.032-3.126-2.567 0-1.529 1.013-2.453 2.931-2.674zm14.429-12.909h-4.508v.443c0 .442-.104 1.208-.62 1.758-.5.534-1.364.604-1.687.604h-.645v3.812h2.952v8.928c0 4.061 2.015 6.208 5.828 6.208.987 0 1.614-.064 2.483-.254l.108-.023v-3.776l-.162.03c-.393.07-.858.104-1.47.104-1.533 0-2.279-.83-2.279-2.539v-8.678h3.911v-3.811h-3.91v-2.806m-97.517 13.813c0 2.652-1.571 4.366-4.004 4.366-2.099 0-3.255-1.274-3.255-3.586v-11.627h-4.527v12.16c0 4.368 2.407 6.874 6.603 6.874 2.388 0 4.306-.952 5.576-2.76v2.334h4.135v-18.608h-4.528z"/></svg>
					</a>
				</div>
			`
			this.postHeader.insertAdjacentHTML('beforeend', collabHTML)
		},

		insertRecentlyUpdated() {
			const currentDate = new Date()

			let recentlyUpdatedHTML = ''
			if (this.data.updates.length) {
				this.data.updates.splice(3)	// 3 items max

				let updatesListHTML = ''
				this.data.updates.forEach(item => {
					let daysAgo = (currentDate.getTime() - item['updated-date'].getTime()) / (1000 * 60 * 60 * 24)
					daysAgo = Math.floor(daysAgo)

					let timeText = ''
					if (daysAgo < 1) {
						timeText = 'Today'
					} else if (daysAgo === 1) {
						timeText = '1 day ago'
					} else {
						timeText = `${daysAgo} days ago`
					}

					updatesListHTML += `
						<li class="election-ai__updated-item">
							<a href="${location.origin}${location.pathname}#${item.slug}">
								${item.title}
							</a>
							<span class="meta">${timeText}</span>
						</li>
					`
				})

				recentlyUpdatedHTML = `
					<div class="election-ai__updated">
						<h5 class="election-ai__updated-header meta">Recently Updated</h5>
						<ul class="election-ai__updated-list">
							${updatesListHTML}
						</ul>
					</div>
				`
			}

			this.postHeader.insertAdjacentHTML('beforeend', recentlyUpdatedHTML)
		},

		insertFilters() {
			let filtersHTML = ''
			Object.keys(this.data.filters).forEach(category => {
				let categoryName
				switch(category) {
					case 'tag':
						categoryName = 'Platform'
						break
					default:
						categoryName = category.charAt(0).toUpperCase() + category.slice(1)
				}

				let optionsHTML = ''
				this.data.filters[category].forEach(option => {
					optionsHTML += `
						<li class="election-ai__filters-option"><button data-key="${category}" data-val="${option.toLowerCase().replaceAll('.', '')}">${option}</button></li>
					`
				})

				filtersHTML += `
				<li class="election-ai__filters-category">
					<h5 class="election-ai__filters-category__title">
						<span>${categoryName}</span>
						<svg><use xlink:href='#chevron'></use></svg>
					</h5>
					<div class="election-ai__filters-category__options">
						<ul class="filters-list">
							${optionsHTML}
						</ul>
					</div>
				</li>
				`
			})

			const filtersBarHTML = `
			<div class="election-ai__filters">
				<div class="election-ai__filters-row election-ai__filters-select">
					<div class="election-ai__filters-wrapper">
						<ul class="election-ai__filters-categories">
							${filtersHTML}
						</ul>
					</div>
				</div>
				<div class="election-ai__filters-row election-ai__filters-selected empty">
					<div class="election-ai__filters-wrapper">
						<ul class="filters-list selected"></ul>
						<button class="filters-clear"><span>Clear</span></button>
					</div>
				</div>
			</div>
			`
			this.postContent.insertAdjacentHTML('beforeend', filtersBarHTML)
		},

		insertItems() {
			let monthsHTML = '<div class="election-ai__months">'

			for (let monthIdx = 11; monthIdx >= 0; monthIdx--) {
				if (this.data.items[monthIdx]) {
					const monthAbbr = this.monthAbbrs[monthIdx]
					// month group/column
					let monthHTML = `
					<div class="election-ai__month">
						<div class="election-ai__month-header">
							<div class="election-ai__month-header__wrapper">
								<h2 class="election-ai__month-name">${monthAbbr}</h2>
								<div class="election-ai__month-viz">
									${this.data.items[monthIdx].map(item => {
										return '<span class="election-ai__month-viz__dot"></span>'
									}).join('')}
								</div>
							</div>
						</div>
						<ul class="election-ai__items">
					`
					// monthly items
					this.data.items[monthIdx].forEach(item => {
						const fullMonth = this.fullMonths[item['month']].toLowerCase()
						const countryList = item['country'].map(c => c.toLowerCase().replaceAll('.', '')).join('|')
						const tagsList = this.getTags(item).map(t => t.toLowerCase()).join('|')

						const dateObj = item['incident-date']
						const date = dateObj.getDate() !== 1 ? `${dateObj.getDate()} ${this.monthAbbrs[item['month']]} ${dateObj.getFullYear()}` : ''

						const itemHTML = `
						<li id="${item['slug']}" class="election-ai__item" data-month="${fullMonth}" data-country="${countryList}" data-tag="${tagsList}">
							<div class="election-ai__item-wrapper">
								<div class="election-ai__item__col-1">
									<div class="election-ai__item-meta meta">
										${item['country'] ? `<span class="election-ai__item-meta__country">${item['country'][0]}</span>` : ''}
										${date ? `<span class="election-ai__item-meta__date">${date}</span>` : ''}
									</div>
									<h3 class="election-ai__item-head">${item['title']}</h3>
									${this.getElectionDateHTML(item)}
									<div class="election-ai__item-tags">${this.getTagsHTML(item)}</div>
									<div class="election-ai__item-gallery">${this.getGalleryHTML(item)}</div>
								</div>
								<div class="election-ai__item__col-2">
									<div class="election-ai__item-desc">${item['content']}</div>
									${this.getRelatedHTML(item)}
								</div>
							</div>
							<button class="election-ai__item-link" aria-label="Copy Link">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M10.975 14.51a1.05 1.05 0 0 0 0-1.485 2.95 2.95 0 0 1 0-4.172l3.536-3.535a2.95 2.95 0 1 1 4.172 4.172l-1.093 1.092a1.05 1.05 0 0 0 1.485 1.485l1.093-1.092a5.05 5.05 0 0 0-7.142-7.142L9.49 7.368a5.05 5.05 0 0 0 0 7.142c.41.41 1.075.41 1.485 0zm2.05-5.02a1.05 1.05 0 0 0 0 1.485 2.95 2.95 0 0 1 0 4.172l-3.5 3.5a2.95 2.95 0 1 1-4.171-4.172l1.025-1.025a1.05 1.05 0 0 0-1.485-1.485L3.87 12.99a5.05 5.05 0 0 0 7.142 7.142l3.5-3.5a5.05 5.05 0 0 0 0-7.142 1.05 1.05 0 0 0-1.485 0z"/></svg>
							</button>
						</li>
						`
						monthHTML += itemHTML
					})
					monthHTML += '</ul></div>'
					monthsHTML += monthHTML
				}
			}
			monthsHTML += '</div>'

			monthsHTML += `
				<div class="election-ai__nodata hidden">
					<img src="/wp-content/projects/2024/election-ai-tracker/womp-womp.svg">
					<h3>No results found</h3>
					<p>Try another set of filters to see more posts</p>
				</div>
			`

			this.postContent.insertAdjacentHTML('beforeend', monthsHTML)
		},

		getElectionDateHTML(item) {
			let date
			let dateString = ''
			let dateHTML = ''

			if (item['election-date']) {
				if (item['election-date'].length === 1) {
					date = item['election-date'][0]
					dateString = `${date.getDate()} ${this.monthAbbrs[date.getMonth()]} ${date.getFullYear()}`
				} else if (item['election-date'].length === 2) {
					const dateStart = item['election-date'][0]
					const dateEnd = item['election-date'][1]
					if (item['election-date'][0].getMonth() === item['election-date'][1].getMonth()) {
						dateString = `
							${dateStart.getDate()}-${dateEnd.getDate()} ${this.monthAbbrs[dateStart.getMonth()]} ${dateStart.getFullYear()}
						`
					} else {
						dateString = `
							${dateStart.getDate()} ${this.monthAbbrs[dateStart.getMonth()]} - ${dateEnd.getDate()} ${this.monthAbbrs[dateEnd.getMonth()]} ${dateStart.getFullYear()}
						`
					}
				}

				if (dateString) {
					dateHTML = `<div class="election-ai__item-election meta"><span>Election <span class="pipe">|</span> ${dateString}</span></div>`
				}
			}

			return dateHTML
		},

		getTags(item) {
			let tags = []
			tags = tags.concat(item.country)
			tags = tags.concat(item.format)
			tags = tags.concat(item.platform)
			return tags
		},

		getTagsHTML(item) {
			const tags = this.getTags(item)

			let tagsHTML = ''
			if (tags.length) {
				tagsHTML = `<span>${tags.join('</span><span>')}</span>`
			}

			return tagsHTML
		},

		getGalleryHTML(item) {
			const mediaKeys = Object.keys(item).filter(key => key.indexOf('position-') === 0)

			let galleryHTML = ''
			mediaKeys.forEach(key => {
				let link = item[key]

				try {
					new URL(link)
					if (!(link.includes('restofworld') || link.includes('pressable') || link.includes('youtube') || link.includes('youtu.be') || link.includes('vimeo'))) {
						return
					}
				} catch (e) {
					return
				}

				if (link.includes('restofworld.org/')) {
					link = link.replace('restofworld.org/', '149346090.v2.pressablecdn.com/')
				}

				let mediaType
				const permittedExtensions = ['jpeg', 'jpg', 'png', 'webp', 'mp3', 'mp4']
				const parts = link.split('.')
				const extension = parts[parts.length - 1]
				if (permittedExtensions.indexOf(extension) > -1 || link.indexOf('vimeo.com') > -1 || link.indexOf('youtube.com') > -1) {
					switch (extension) {
						case 'jpeg':
						case 'jpg':
						case 'png':
						case 'webp':
							mediaType = 'image'
							break
						case 'mp3':
							mediaType = 'audio'
							break
						case 'mp4':
						default:	// default, in this case, can only be a vimeo link
							mediaType = 'video'
							break
					}
				}

				if (!mediaType) return

				if (mediaType === 'image') {
					let imgHTML = `<img data-src="${link}">`
					let verticalClass = ''
					if (item['assets'] && item['assets'][key]) {
						if (key === 'position-1' && item['assets'][key]['height'] > item['assets'][key]['width']) {
							// check ratio to see if vertical grid
							verticalClass = 'vertical'
						}

						if (key !== 'position-1' && r.isMobile) {
							if (item['assets'][key]['280']) {
								link = item['assets'][key]['280']
							}
						} else {
							if (item['assets'][key]['900']) {
								link = item['assets'][key]['900']
							}
						}

						if (link.includes('restofworld.org/')) {
							link = link.replace('restofworld.org/', '149346090.v2.pressablecdn.com/')
						}

						if (item['assets'][key]['original'].includes('restofworld.org/')) {
							link = item['assets'][key]['original'].replace('restofworld.org/', '149346090.v2.pressablecdn.com/')
						}

						imgHTML = `<img data-src=${link} data-lightbox-src="${item['assets'][key]['original']}">`
					}

					const imageHTML = `
						<figure class="election-ai__item-gallery__media ${verticalClass} election-ai__item-gallery__media--image image unloaded">
							<div class="image__container">
								<div class="image__wrapper">
								  ${imgHTML}
								</div>
							</div>
						</figure>
					`
					galleryHTML += imageHTML
				} else if (mediaType === 'audio') {
					// TO DO: what does the audio look like?
					const audioHTML = `
						<figure class="election-ai__item-gallery__media election-ai__item-gallery__media--audio">
							<div class="audio-player unloaded">
								AUDIO
								<audio id="audio-track" data-src="$audio" data-slug="$slug" preload="metadata"></audio>
							</div>
						</figure>
					`
					galleryHTML += audioHTML
				} else if (mediaType === 'video') {
					let videoHTML
					if (extension === 'mp4') {
						videoHTML = `
						<figure class="election-ai__item-gallery__media election-ai__item-gallery__media--video unloaded">
							<video preload="metadata" data-src="${link}#t=0.001" class="ios-video"></video>
							<span class="iframe-cover"><div class="play_button no_preview"><svg xmlns="http://www.w3.org/2000/svg" width="45" height="43" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg></div></span>
						</figure>`
					} else if (link.includes('vimeo')) {
						const url = new URL(link)
						let pathName = url.pathname
						let results = pathName.match(/\/\d+/);
						let updatedURL = `https://player.vimeo.com/video${results[0]}?autoplay=0&background=1`
						videoHTML = `
							<div class="election-ai__item-gallery__media election-ai__item-gallery__media--video embed unloaded">
								<iframe width="100%" frameborder="0" data-src="${updatedURL}"></iframe>
								<span class="iframe-cover"><div class="play_button"><svg xmlns="http://www.w3.org/2000/svg" width="45" height="43" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg></div></span>
							</div>
						`
					} else if (link.includes('youtube') || link.includes('youtu.be')) {
						let videoID
						const url = new URL(link)

						if (link.includes('embed')) {
							let results = url.pathname
							results = results.match(/\/embed\/([\w.-]+)\/?/);
							videoID = url.pathname.replace('/embed/', '')
						} else if (link.includes('watch')) {
							videoID = new URLSearchParams(url.search).get('v')
						} else if (link.includes('youtu.be')) {
							videoID = url.pathname.replace('/', '')
						}

						if (videoID) {
							videoHTML = `
							<figure class="election-ai__item-gallery__media election-ai__item-gallery__media--image youtube image unloaded" data-id="${videoID}">
								<div class="image__container youtube">
									<div class="image__wrapper">
										<img data-src="https://i.ytimg.com/vi/${videoID}/hqdefault.jpg">
									</div>
								</div>
								<span class="iframe-cover"><div class="play_button"><svg xmlns="http://www.w3.org/2000/svg" width="45" height="43" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg></div></span>
							</figure>
							`
						}
					}
					galleryHTML += videoHTML
				}
			})

			return galleryHTML
		},

		getRelatedHTML(item) {
			let relatedLinks = []
			for (let i = 1; i < 5; i++) {	// max 4 related links
				const value = item[`link-${i}`]
				if (value) {
					relatedLinks.push(value)
				}
			}

			let relatedLinksHTML = ''
			if (relatedLinks.length) {
				let linksHTML = ''
				relatedLinks.forEach(link => {
					let linkHTML = ''
					let href = false
					let site = ''

					const linkedText = link.match(/href=["|']([^"']+)/)
					// check if it's linked text...
					if (linkedText) {
						href = linkedText[1]
						try {
							const url = new URL(href)
							site = url.host.replace('www.', '')	// twitter.com
						} catch (e) {
							return
						}
					}
					// ...or a simple URL
					else {
						try {
							site = link.replace(/https?:\/\/(www.)?/, '')	// www.newswebsite.com/2024/etc-etc-etc
						} catch (e) {
							return
						}
					}
					// Tweet from @sfdjsdfjhs (twitter.com) || www.newswebsite.com/2024/etc-etc-etc
					if (site) {
						if (href) {
							linkHTML = `${link} <span class="site">(${site})</span>`
						} else {
							linkHTML = `<a class="straight-url" href="${link}" target="_blank"><span>${site}</span></a>`
						}
						linksHTML += `<li>${linkHTML}</li>`
					}
				})
				relatedLinksHTML = `
					<div class="election-ai__item-related">
						<h5 class="election-ai__item-related-header meta">Related</h5>
						<ul>
							${linksHTML}
						</ul>
					</div>
				`
			}

			return relatedLinksHTML
		},

		sizeVideoThumbnails() {
			let videos = document.querySelectorAll('.election-ai__item-gallery__media--video video')
			videos.forEach((video) => {
				video.addEventListener( 'loadedmetadata', function (e) {
					let width = this.videoWidth
					let height = this.videoHeight
					if (height > width) {
						const container = video.parentElement
						const isFeaturedMedia = (container === container.parentElement.firstElementChild)
						if (isFeaturedMedia) {
							container.parentElement.classList.add('vertical')
							container.classList.add('vertical')
						} else {
							video.style.height = (height / width) * 100 + '%'
						}
					}
				}, false );
			})
		},

		collapseTallItems() {
				// when gallery media loads, check if the containing item has become too tall, and collapse it
				const observer = new MutationObserver(mutations => {
				mutations.forEach(mutationRecord => {
					const item = mutationRecord.target.closest('.election-ai__item-wrapper')
					this.collapseTallItem(item)
				})
			})

			const items = document.querySelectorAll('.election-ai__item-wrapper')
			items.forEach(item => {
				this.collapseTallItem(item)

				const galleryItems = item.querySelectorAll('.election-ai__item-gallery figure')
				galleryItems.forEach(media => {
					if (media.classList.contains('loaded')) {
						this.collapseTallItem(item)
					} else {
						observer.observe(media, { attributes : true, attributeFilter : ['class', 'className'] })
					}
				})
			})
		},

		collapseTallItem(item) {
			const tooTall = r.isMobile() ? item.clientHeight > 700 : false
			if (tooTall && !item.classList.contains('tall')) {
				const expandBtnHTML = '<div class="expand-container"><button>READ MORE <svg><use xlink:href="#chevron"></use></svg></button></div>'
				item.classList.add('tall')
				item.insertAdjacentHTML('beforeend', expandBtnHTML)
				const expandBtn = item.querySelector('.expand-container button')
				expandBtn.addEventListener('click', (e) => this.toggleExpandedItem(e))
			}
		},

		saveSelectors() {
			this.monthGroups = document.querySelectorAll('.election-ai__month')
			this.itemEls = document.querySelectorAll('.election-ai__item')
			this.filterCategories = document.querySelectorAll('.election-ai__filters-category')
			this.filterCategoryTitles = document.querySelectorAll('.election-ai__filters-category__title')
			this.filterBtns = document.querySelectorAll('.election-ai__filters-category__options .filters-list button')
			this.selectedFiltersRow = document.querySelector('.election-ai__filters-selected')
			this.selectedFiltersList = this.selectedFiltersRow.querySelector('ul')
			this.noResultsMsg = document.querySelector('.election-ai__nodata')
		},

		/*************
		 * FILTERING *
		 *************/
		openFilterCategory(categoryTitle) {
			const category = categoryTitle.parentElement
			category.classList.toggle('category-open')

			this.filterCategoryTitles.forEach(title => {
				if (title !== categoryTitle) {
					title.parentElement.classList.remove('category-open')
				}
			})
		},

		closeFilterCategory(el) {
			const category = el.closest('.election-ai__filters-category')
			if (category) {
				category.classList.remove('category-open')
			}
		},

		closeOpenFilterCategories(el) {
			if (!el.closest('.election-ai__filters-category')) {
				this.filterCategories.forEach(cat => cat.classList.remove('category-open'))
			}
		},

		toggleFiltersFade(list) {
			if (list.classList.contains('selected')) {
				if ((list.clientWidth + 105 > this.selectedFiltersRow.clientWidth) || (list.clientWidth + 105 > 1000)) {
					list.parentElement.classList.remove('hide-fade')
				} else {
					list.parentElement.classList.add('hide-fade')
				}
			} else {
				if (list.scrollWidth < list.scrollLeft + list.clientWidth + 10) {
					list.parentElement.classList.add('hide-fade')
				} else {
					list.parentElement.classList.remove('hide-fade')
				}
			}
		},

		filterItems(btn) {
			const cat = btn.dataset.key
			const val = btn.dataset.val

			const filterSelected = this.selectedFilters[cat].indexOf(val) > -1
			filterSelected ? this.deselectFilter(cat, val) : this.selectFilter(cat, val, btn)

			// scroll to top
			scrollTo(0, this.postHeader.clientHeight)

			// check to see if selected filters overflow
			this.toggleFiltersFade(this.selectedFiltersList)

			this.updateResults()
			this.updateURL()
		},

		selectFilter(cat, val, btn) {
			// add to selected filters on the backend
			this.selectedFilters[cat].push(val)
			btn.classList.add('filter-selected')

			// add to selected filters list on the front end
			const selectedFilterHTML = `<li>
				<button data-key="${cat}" data-val="${val}">
					<span>${btn.innerText}</span><svg class="x"><use xlink:href='#X'></use></svg>
				</button>
			</li>`
			this.selectedFiltersList.insertAdjacentHTML('beforeend', selectedFilterHTML)
			// add event listener to clear this filter
			this.addSelectedFilterClearListener(cat, val)

			// unmark the selected filters area as empty
			this.selectedFiltersRow.classList.remove('empty')
			document.body.setAttribute('style', '--sticky-filter-height: 82px')
		},

		deselectFilter(cat, val) {
			// remove from selected filters on the backend
			const valIdx = this.selectedFilters[cat].indexOf(val)
			this.selectedFilters[cat].splice(valIdx, 1)

			// remove from selected filters list on the front end
			const selectedFilterBtn = this.selectedFiltersList.querySelector(`button[data-key="${cat}"][data-val="${val}"]`)
			let button = document.querySelector(`.election-ai__filters-category__options .filters-list button[data-key="${cat}"][data-val="${val}"]`)
			button.classList.remove('filter-selected')
			this.selectedFiltersList.removeChild(selectedFilterBtn.parentElement)
			if (!this.selectedFiltersList.children.length) {
				this.selectedFiltersRow.classList.add('empty')
				document.body.setAttribute('style', '--sticky-filter-height: 48px')
			}
		},

		clearAllFilters() {
			// clear the app state
			Object.keys(this.selectedFilters).forEach(cat => this.selectedFilters[cat] = [])
			// clear the selected state in the filter options
			this.filterBtns.forEach(btn => btn.classList.remove('filter-selected'))
			// clear the selected filters bar
			this.selectedFiltersList.innerHTML = ''
			// set the selected filters bar state to empty
			this.selectedFiltersRow.classList.add('empty')
			document.body.setAttribute('style', '--sticky-filter-height: 48px')
			// update the items list
			this.updateResults()
			let baseUrl = location.href.split('#')[0];
			window.history.replaceState(null, null, baseUrl);
		},

		updateURL() {
			let baseUrl = location.origin + location.pathname
			let parameters = ''
			Object.keys(this.selectedFilters).forEach((key) => {
				this.selectedFilters[key].forEach((tag) => {
					if (parameters === '') {
						parameters = '#filters=' + tag
					} else {
						parameters = parameters + '&' + tag
					}
				})
			})
			window.history.replaceState(null, null, baseUrl + parameters);
		},

		updateResults() {
			this.displayHideItems()
			this.displayHideGroups()
			this.displayHideNoResultsMsg()
		},

		displayHideItems() {
			// loop through each item
			this.itemEls.forEach(item => {
				let filterMatch = true
				// loop through each filter category
				Object.keys(this.selectedFilters).forEach(cat => {
					let categoryMatch = false
					// get the selected filter values
					const vals = this.selectedFilters[cat]
					if (!vals.length) {
						// if nothing is selected in this filter category, it's an automatic match
						categoryMatch = true
					} else {
						// loop through each selected filter value
						vals.forEach(val => {
							// if the item matches any of the values, it is a category match
							let valList
							try {
								valList = item.dataset[cat].split('|')
							} catch (e) {
								console.warn(e)
							}
							if (valList.indexOf(val.toLowerCase()) > -1) {
								categoryMatch = true
							}
						})
					}
					// if the item fails to match a single one of the categories, it isn't a filter match
					if (!categoryMatch) {
						filterMatch = false
					}
				})
				filterMatch ? item.classList.remove('hidden') : item.classList.add('hidden')
			})
		},

		displayHideGroups() {
			// hide empty months
			this.monthGroups.forEach(g => {
				if (!g.querySelector('.election-ai__item:not(.hidden)')) {
					g.classList.add('hidden')
				} else {
					g.classList.remove('hidden')
				}
			})
		},

		displayHideNoResultsMsg() {
			let noResults = true
			for (let i = 0, l = this.monthGroups.length; i < l; i++) {
				if (!this.monthGroups[i].classList.contains('hidden')) {
					noResults = false
					break
				}
			}
			noResults ? this.noResultsMsg.classList.remove('hidden') : this.noResultsMsg.classList.add('hidden')
		},

		/*******************
		 * EVENT LISTENERS *
		 *******************/
		addEventListeners() {
			// show the filter buttons for a category
			this.filterCategoryTitles.forEach(title => title.addEventListener('click', (e) => this.openFilterCategory(e.currentTarget)))

			// hide the filters popup on outside click
			document.body.addEventListener('click', (e) => this.closeOpenFilterCategories(e.target))

			// apply a filter when the button is clicked
			this.filterBtns.forEach(btn => btn.addEventListener('click', (e) => this.filterItems(e.currentTarget)))

			// clear all the applied filters
			const clearFiltersBtn = document.querySelector('.filters-clear')
			clearFiltersBtn.addEventListener('click', () => this.clearAllFilters())

			// copy item link to clipboard
			const copyLinkBtns = document.querySelectorAll('.election-ai__item-link')
			copyLinkBtns.forEach(btn => btn.addEventListener('click', (e) => this.copyLink(e.currentTarget)))

			// tag divs that overflow - remove fade effect when reaching end
			let scrollingFilterLists = document.querySelectorAll('.filters-list')
			scrollingFilterLists.forEach(list => {
				this.toggleFiltersFade(list);
				if (list.classList.contains('selected')) {
					list.parentElement.addEventListener('scroll', () => {
						if (list.parentElement.scrollWidth < list.parentElement.scrollLeft + list.parentElement.clientWidth + 10) {
							list.parentElement.classList.add('hide-fade')
						} else {
							list.parentElement.classList.remove('hide-fade')
						}
					})
				} else {
					list.addEventListener('scroll', () => this.toggleFiltersFade(list))
				}
			})

			window.addEventListener('debouncedresize', () => {
				scrollingFilterLists.forEach(list => {
					this.toggleFiltersFade(list);
				})
				this.postHeader.style = `--header-height: ${this.postHeader.clientHeight}px`
			})

			window.addEventListener('throttledscroll', () => {
				this.filterCategories.forEach(filter => {
					filter.classList.remove('category-open')
				})
				this.updateActiveItem()
			})
		},

		toggleExpandedItem(e) {
			const button = e.target
			const item = button.closest('.election-ai__item-wrapper')
			if (item.classList.contains('expanded')) {
				item.classList.remove('expanded')
				button.innerHTML = 'Read More<svg><use xlink:href="#chevron"></use></svg>'
			} else {
				item.style.setProperty('--height', `${item.scrollHeight + 70}px`)
				item.classList.add('expanded')
				button.innerHTML = 'Read Less<svg><use xlink:href="#chevron"></use></svg>'
				const itemContainer = item.closest('.election-ai__item')
				const id = itemContainer.id
				const link = location.origin + location.pathname + '#/' + id
				const cardTitle = item.querySelector('.election-ai__item-head').innerText
				gtag('event', 'click_read_more', {
					'link_id': link,
					'link_text': cardTitle,
				})
			}
		},

		copyLink(btn) {
			const copyContent = (text) => {
				try {
					navigator.clipboard.writeText(text);
					btn.style = '--feedback: \'Copied\''
				} catch (err) {
					btn.style = '--feedback: \'Couldn\'t copy link\''
				}
				btn.classList.add('feedback')
				setTimeout(() => btn.classList.remove('feedback'), 2000)
			}

			const item = btn.closest('.election-ai__item')
			const itemTitle = item.querySelector('.election-ai__item-head').innerText
			const id = item.id
			const link = location.origin + location.pathname + '#/' + id
			copyContent(link)
			gtag('event', 'copy_anchor_link', {
				'link_id': link,
				'link_text': itemTitle,
			})
		},

		updateActiveItem() {
			const idx = this.findActiveItem()
			if (idx !== false) {
				const slug = this.itemEls[idx].id
				if (location.hash.indexOf(slug) < 0) {  // only update when the in-view item is not the current one
					location.hash = `#/${slug}`
				}
			} else {
				history.pushState('', document.title, location.pathname + location.search)
			}
		},

		findActiveItem() {
			let active = false
			for (let i = this.itemEls.length - 1; i >= 0; i--) {
				const item = this.itemEls[i]
				const rect = item.getBoundingClientRect()
				if (rect.top <= innerHeight * .333) {
					active = i
					break
				}
			}
			return active
		},

		readHash() {
			if (location.hash.includes('#filters=')) {
				this.readParams()
			} else {
				const hash = location.hash.replace('#/', '')
				const item = document.getElementById(hash)
				if (item) {
					this.scrollToItem(item, true)
				}
			}
		},

		readParams() {
			const hash = location.hash.replace('#filters=', '')
			let filters = hash.split('&')
			let countries  = new RegExp( this.data.filters.country.map(v => v.replaceAll('.', '')).join( '|' ), 'i');
			let tags  = new RegExp( this.data.filters.tag.join( '|' ), 'i');
			let months  = new RegExp( this.data.filters.month.join( '|' ).replaceAll('.', ''), 'i');
				filters.forEach((key) => {
				let cat = ''
				if (countries.test(key)) {
					cat = 'country'
				} else if (tags.test(key)) {
					cat = 'tag'
				} else if (months.test(key)) {
					cat = 'month'
				}

				let btn = document.querySelector(`.election-ai__filters-category__options button[data-key="${cat}"][data-val="${key}"]`)
				if (cat && key && btn) {
					this.selectFilter(cat, key, btn)
				}
			})

			// check to see if overflows
			this.toggleFiltersFade(this.selectedFiltersList)
			this.updateResults()
		},

		scrollToItem(item, firstLoad = false) {
			const scrollMarginTop = r.isDesktop() ? 60 : 120
			const top = item.getBoundingClientRect().top
			const scrollTop = Math.floor(scrollY + top - scrollMarginTop)

			scrollTo(0, scrollTop)

			if (firstLoad) {
				this.adjustScrollOnMediaLoad(item, scrollTop)
			}
		},

		adjustScrollOnMediaLoad(item, scrollTop) {
			let prevItem = item.previousElementSibling
			if (!prevItem) {
				const prevMonth = item.closest('.election-ai__month').previousElementSibling
				if (prevMonth) {
					prevItem = prevMonth.querySelector('.election-ai__item:last-child')
				}
			}

			if (prevItem) {
				const mainMedia = prevItem.querySelector('.election-ai__item-gallery__media:first-child')
				if (mainMedia && mainMedia.classList.contains('unloaded')) {
					const observer = new MutationObserver(mutations => {
						mutations.forEach(() => {
							// only adjust the scroll if the user hasn't already started scrolling
							if (scrollY === scrollTop) {
								this.scrollToItem(item)
							}
						})
					})
					observer.observe(mainMedia, { attributes : true, attributeFilter : ['class', 'className'] })
				}
			}
		},

		addSelectedFilterClearListener(cat, val) {
			// since these buttons are dynamically created & destroyed, we need to set the event listener as we go
			const clearFilterBtn = this.selectedFiltersList.querySelector(`button[data-key="${cat}"][data-val="${val}"]`)
			clearFilterBtn.addEventListener('click', () => this.filterItems(clearFilterBtn))
		}
	}

	/*******************
	 * ANIMATED HEADER *
	 *******************/
	const AIHeader = {
		init() {
			this.header = document.querySelector('header.post-header')

			this.cards = [
				[
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				],
				[
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 8, 8, 8, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 0, 0, 0, 8, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 8, 8, 0, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 8, 0, 8, 8, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 8, 8, 8, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				],
				[
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0,
					0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0,
					0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0,
					0, 8, 8, 0, 8, 0, 8, 0, 8, 8, 0, 0, 8, 8, 0, 8, 0, 8, 0, 8, 8, 0, 0, 8, 8, 0, 8, 0, 8, 0, 8, 8, 0, 0,
					0, 8, 8, 0, 0, 0, 0, 0, 8, 8, 0, 0, 8, 8, 0, 0, 0, 0, 0, 8, 8, 0, 0, 8, 8, 0, 0, 0, 0, 0, 8, 8, 0, 0,
					0, 8, 8, 0, 8, 8, 8, 0, 8, 8, 0, 0, 8, 8, 0, 8, 8, 8, 0, 8, 8, 0, 0, 8, 8, 0, 8, 8, 8, 0, 8, 8, 0, 0,
					0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0,
					0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				],
				[
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					8, 8, 8, 8, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0,
					0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0,
					0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0,
					0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0,
					0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0,
					0, 0, 8, 0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0,
					8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				],
				[
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				],
				[
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 0, 0, 0, 8, 0, 0, 8, 8, 8, 0, 0, 8, 8, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 8, 0, 0, 8, 8, 8, 0, 0, 8, 8, 8, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
					0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				]
			]
			this.colors = {
				'blue'  : '#0043ef',
				'green' : '#0dcc6c',
				'grey'  : '#1a56f1',
				'white' : '#ffffff',
			}
			this.queue = []
			this.currentCard = 0
			this.isUpdating = false

			this.updateProperties()
			this.addCanvas()
			this.renderCanvas()
			this.addEvents()
		},

		updateProperties() {
			const br = this.header.getBoundingClientRect();
			this.width  = br.width
			this.height = br.height

			this.config = {
				'dotmin':      10, // Controls basic circle size
				'dotmax':      13, // Controls max circle size
				'dotsizebase': 16, // Covers the area affected size changes
				'blockWidth':  24,
				'diff':         0, // Make sure full area is covered by adding a few extra to top and bottom
				'gridNumCols': 34,
				'gridNumRows': 12,
				'gridOffsetX':  0,
				'gridOffsetY':  0,
				'resolution':   4,
			}
			// this.config.gridOffsetY = this.getGridOffsetY()

			this.config.numCirclesX = Math.floor(this.width / this.config.blockWidth) + this.config.diff

			if (this.config.numCirclesX < 30) {
				this.config.dotmin      =  4;
				this.config.dotmax      =  7;
				this.config.blockWidth  = 10
				this.config.dotsizebase = 10;
				this.config.numCirclesX = Math.floor(this.width / this.config.blockWidth) + this.config.diff
			}

			if (this.config.numCirclesX % 2 !== 0) {
				this.config.numCirclesX++
			}

			this.config.topLeftX = (this.config.numCirclesX/2) - (this.config.gridNumCols/2) + this.config.gridOffsetX

			this.config.numCirclesY = Math.floor(this.height / this.config.blockWidth) + this.config.diff

			// this.config.topLeftY = parseInt((this.config.numCirclesY/2), 10) - (this.config.gridNumRows/2) + this.config.gridOffsetY
			this.config.topLeftY = this.getTopLeftY() + this.config.gridOffsetY

			const affectedByResolution = [ 'dotmin', 'dotmax', 'dotsizebase', 'blockWidth', 'diff']
			for (let i=0; i<affectedByResolution.length; i++) {
				this.config[affectedByResolution[i]] = this.config[affectedByResolution[i]] * this.config.resolution
			}
		},

		getTopLeftY() {
			// const pctAdjustment = window.matchMedia('(orientation: portrait) and (max-height: 900px)').matches ? .2 : .1
			const pctAdjustment = .25
			// row count: take desired percentage of header height (.2 = 20%, .1 = 10%), divide by row height
			return Math.round(this.height * pctAdjustment / this.config.blockWidth)
		},

		addCanvas() {
			const style = 'min-height: calc(var(--vh, 1vh) * 100 - 50px); width: 100%; max-width: 100%; position: absolute; top: 0; left: 0; background-color: ' + this.colors['blue'];
			const canvas = '<canvas id="header-canvas" class="canvas-dots" style="' + style + '"></canvas>'
			this.header.insertAdjacentHTML('afterbegin', canvas)
		},

		renderCanvas(){
			this.canvas = document.querySelector('.canvas-dots')
			this.ctx = this.canvas.getContext('2d')
			this.ctx.canvas.width  = (this.width * this.config.resolution)
			this.ctx.canvas.height = (this.height * this.config.resolution)
			this.ctx.fillStyle = this.colors['blue']
			this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)
			this.drawCanvas(false)
		},

		drawCanvas(cursor, event) {
			const c = this.config

			let posX, posY
			if (cursor){
				posX = this.getPositionX(event);
				posY = this.getPositionY(event);
			} else {
				posX = 0 // -200 * c.resolution;
				posY = 0 // -200 * c.resolution;
			}

			const locX = this.canvas.getBoundingClientRect().left;
			const locY = this.canvas.getBoundingClientRect().top;

			const globalX = posX - locX;
			const globalY = posY - locY;

			const card = this.cards[ this.currentCard ]

			this.ctx.fillStyle = this.colors['blue']
			this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

			for (let iy = 1; iy <= c.numCirclesY; iy++){
				for (let ix = 1; ix <= c.numCirclesX; ix++){

					this.ctx.fillStyle = this.colors['grey']
					this.ctx.beginPath();

					let isDrawn = false

					const scaler  = Math.hypot(globalX / (c.blockWidth/c.resolution) - ix, globalY / (c.blockWidth/c.resolution) - iy);
					let dotsize = c.dotsizebase - scaler * 10.1;

					if (dotsize < c.dotmin){
						dotsize = c.dotmin;
					}
					if (dotsize > c.dotmax){
						dotsize = c.dotmax;
					}

					// If within Grid
					if (iy > c.topLeftY && iy <= (c.topLeftY + c.gridNumRows) ) {
						if (ix > c.topLeftX && ix <= (c.topLeftX + c.gridNumCols) ) {
							const row = iy - c.topLeftY - 1
							const col = ix - c.topLeftX - 1
							const idx = (row * c.gridNumCols) + col

							const color = this.colors['grey']
							if (card[idx] && card[idx] > 0) {
								this.ctx.fillStyle = this.colors['green']
								if (dotsize > c.dotmax - 2){
									dotsize = c.dotmax - 2;
								}
							}

							this.queue.push([ color, (c.blockWidth * ix - (c.blockWidth/2)), (c.blockWidth * iy - (c.blockWidth/2)), dotsize ])

							this.ctx.arc(c.blockWidth * ix - (c.blockWidth/2), c.blockWidth * iy - (c.blockWidth/2), dotsize, 0, 2 * Math.PI);
							isDrawn = true
						}
					}

					if (!isDrawn) {
						this.ctx.arc(c.blockWidth * ix - (c.blockWidth/2), c.blockWidth * iy - (c.blockWidth/2), dotsize, 0, 2 * Math.PI);
					}

					this.ctx.fill()
				}
			}
		},

		getPositionX(event){
			if (event.type === 'mousemove') {
				return event.clientX
			} else if (event.type === 'touchmove') {
				return event.touches[0].clientX
			}
			return 0
		},

		getPositionY(event){
			if (event.type === 'mousemove') {
				return event.clientY
			} else if (event.type === 'touchmove') {
				return event.touches[0].clientY
			}
			return 0
		},

		addEvents(){
			const self = this

			function updateOnMovement(event) {
				if (self.isUpdating) {
					return
				}
				self.drawCanvas(true, event)
			}

			this.canvas.addEventListener('mousemove',  updateOnMovement , false)
			this.canvas.addEventListener('mouseleave', updateOnMovement , false)
			this.canvas.addEventListener('touchmove',  updateOnMovement , false)

			window.addEventListener('debouncedresize', () => this.resizeCanvas());
			window.addEventListener('resizecanvas', () => this.resizeCanvas());

			const canvas = document.getElementById('header-canvas')
			function updateCardOverTime() {
				if (r.inView(canvas)) {
					self.currentCard++
					if (self.currentCard === self.cards.length) {
						self.currentCard = 0
					}
					self.drawCanvas(false)
				}
			}
			setInterval(updateCardOverTime, 1360);
		},

		resizeCanvas() {
			if (!this.isUpdating) {
				this.updateProperties()
				this.renderCanvas()
			}
		}
	}

	ElectionAITracker.loadData()
}())
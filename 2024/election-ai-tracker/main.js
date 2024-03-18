import ajax from '../../shared/utils/ajax'

(function() {
  const ElectionAITracker = {
		data: {
			items: {},
			filters: []
		},

    loadData() {
			// const dataPath = '/wp-content/projects/data/election-ai/index.json'
			const dataPath = '/wp-content/projects/2024/election-ai-tracker/data.json'
      ajax(dataPath, this.continue.bind(this), () => console.error('Failed to fetch data') )
    },

		continue(response) {
			let data
      try {
        data = JSON.parse(response)
      } catch(e) {
        console.warn('Unable to load other articles in series')
      }

			if (data) {
				this.init(data)
			}
    },

		init(data) {
			document.body.classList.add('election-ai')

			this.cleanData(data)
			this.insertContent()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			}
		},

		cleanData(items) {
			const necessaryKeys = ['incident-date', 'publish-date', 'title', 'content']
			const excludedKeys = ['field', 'description', 'keywords', 'thumbnail']
			items.forEach(item => {
				let valid = true

				// make sure the values we need are not empty or TK
				necessaryKeys.forEach(key => {
					if (!item[key] || this.isInvalidString(item[key])) {
						valid = false
					}
				})

				if (!valid) return

				// make sure the dates are a valid format
				try {
					item['incident-date'] = new Date(item['incident-date'])
					item['publish-date'] = new Date(item['publish-date'])
				} catch (e) {
					console.warn(e)
					valid = false
				}

				if (!valid) return

				// make sure the publish date isn't in the future
				if (item['publish-date'] > Date.now()) {
					valid = false
				}

				if (!valid) return

				// remove unneeded, empty or TK values
				let tidiedItem = {}
				Object.keys(item).forEach(key => {
					if (item[key] && !this.isInvalidString(item[key])) {
						if (excludedKeys.indexOf(key) < 0) {
							tidiedItem[key] = item[key]
						}
					}
				})

				// group by month
				const month = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(item['incident-date'])
				if (!this.data.items[month]) {
					this.data.items[month] = []
				}
				this.data.items[month].push(tidiedItem)

				// order months
				const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

			})

			Object.values(this.data.items).map(monthlyItems => {
				return monthlyItems.sort((a, b) => { return b['incident-date'] - a['incident-date']})
			})

			console.log(this.data.items)
			// debugger
		},

		isInvalidString(value) {
			let isInvalid = false
			if (typeof value === 'string' && value.match(/\b[tk]+\b/i)) {
				isInvalid = true
			}
			return isInvalid
		},

		insertContent() {
			const postContent = document.querySelector('.post-content')
			Object.keys(this.data.items).forEach(month => {
				let monthHTML = `
				<div class="election-ai__month">
					<div class="election-ai__month-header">
						<div class="election-ai__month-header__wrapper">
							<h2 class="election-ai__month-name">${month}.</h2>
							<div class="election-ai__month-viz">
								${this.data.items[month].map(i => '<span class="election-ai__month-viz__dot"></span>').join('')}
							</div>
						</div>
					</div>
					<ul class="election-ai__items">
				`

				this.data.items[month].forEach(item => {
					const itemHTML = `
					<li class="election-ai__item">
						<div class="election-ai__item__col-1">
							<div class="election-ai__item-meta meta">
								<span class="election-ai__item-meta__date">${this.formatDate(item['incident-date'])}</span>
								${item['country'] ? `<span class="election-ai__item-meta__country">${item['country']}</span>` : ''}
							</div>
							<h3 class="election-ai__item-head">${item['title']}</h3>
							<ul class="election-ai__item-tags">${this.getTagsHTML(item)}</ul>
							<div class="election-ai__item-gallery">${this.getGalleryHTML(item)}</div>
						</div>
						<div class="election-ai__item__col-2">
							<div class="election-ai__item-desc">${item['content']}</div>
							${this.getRelatedHTML(item)}
						</div>
					</li>
					`
					monthHTML += itemHTML
				})
				monthHTML += '</ul></div>'
				postContent.insertAdjacentHTML('beforeend', monthHTML)
			})
		},

		formatDate(dateObj) {
			return `${dateObj.getDate()} ${dateObj.toLocaleDateString('en-US', {month: 'long', year: 'numeric'})}`
		},

		getTagsHTML(item) {
			let tags = []
			tags = tags.concat(item.country.split(',').map(t => t.trim()))
			tags = tags.concat(item.format.split(',').map(t => t.trim()))
			tags = tags.concat(item.platform.split(',').map(t => t.trim()))

			let tagsHTML = ''
			if (tags.length) {
				tagsHTML = `<li>#${tags.join('</li><li>#')}</li>`
			}

			return tagsHTML
		},

		getGalleryHTML(item) {
			const mediaKeys = Object.keys(item).filter(key => key.indexOf('position-') === 0)

			let galleryHTML = ''
			mediaKeys.forEach(key => {
				const link = item[key]

				try {
					new URL(link)
				} catch (e) {
					return
				}

				let mediaType
				const permittedExtensions = ['jpeg', 'jpg', 'png', 'webp', 'mp3', 'mp4']
				const parts = link.split('.')
				const extension = parts[parts.length - 1]
				if (permittedExtensions.indexOf(extension) > -1 || link.indexOf('vimeo.com') > -1) {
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
					const imageHTML = `
						<figure class="election-ai__item-gallery__media election-ai__item-gallery__media--image image unloaded">
							<div class="image__container">
								<div class="image__wrapper">
									<img data-src="${link}">
								</div>
							</div>
						</figure>
					`
					galleryHTML += imageHTML
				} else if (mediaType === 'audio') {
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
								<video width="100%" height="100%">
									<source data-src="${link}" type="video/${extension}">
								</video>
							</figure>
						`
					} else {
						videoHTML = `
							<div class="election-ai__item-gallery__media election-ai__item-gallery__media--video unloaded">
								<iframe width="100%" height="100%" frameborder="0" data-src="${link}"></iframe>
							</div>
						`
					}
					galleryHTML += videoHTML
				}
			})

			return galleryHTML
		},

		getRelatedHTML(item) {
			let relatedLinks = []
			for (let i = 1; i < 5; i++) {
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
					let href = ''
					let site = ''
					const linkMatches = link.match(/href=["|']([^"']+)/)
					if (linkMatches) {
						href = linkMatches[1]
						try {
							const url = new URL(href)
							site = url.host.replace('www.', '')
						} catch (e) {
							return
						}
					} else {
						try {
							site = link.replace(/https?:\/\//, '')
						} catch (e) {
							return
						}
					}
					if (site) {
						linkHTML = href ? `${link} <span class="site">(${site})</span>` : `<a href="${link}" target="_blank">${site}</a>`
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
		}
  }

	ElectionAITracker.loadData()
}())


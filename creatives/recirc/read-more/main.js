/*
	read-more.js

	Return a list of randomized recent articles as a recirculation module, in a pre-generated location.

	** Articles **
	On Desktop, appear in Right Rail.
	On Mobile, appear inline.
	If current article is in the list, it will skip it and move to the next article instead.
*/

const ReadMore = {
	init() {
		const cacheString = window._row && window._row.cacheKey && window._row.cacheKey.projects ? '?cache=' + _row.cacheKey.projects : ''
		fetch(_row.cdn + '/wp-content/projects/creatives/recirc/read-more/style.css?cache=' + cacheString).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})

		if (_row.flags && _row.flags.indexOf('hide-most-popular') > -1) {
			return
		}

		if (r.interaction) {
			this.run()
		} else {
			if (!r.interaction) {
				window.addEventListener('firstinteraction', () => this.run())
			}
		}
	},

	run() {
		this.currentArticle = document.querySelector('article.post:last-of-type')
		this.el = this.currentArticle.querySelector('div.placement.read-more') || false
		if (this.el) {
			this.el.id = 'read-more-article'
			this.build()
		}
	},

	build() {
		let items = window.recircArticles
		if (!items) {
			return
		}

		this.el.innerHTML = this.generateMarkup(items)
		this.el.style.display = 'block'

		window.dispatchEvent(new Event('insertedReadMore'))
	},

	escapeHtml(text) {
		if (!text) return ''
		const div = document.createElement('div')
		div.textContent = text
		return div.innerHTML
	},

	generateMarkup(items) {
		let mpHTML = ''
		let hasImages = false
		let removedCurrentPost = false

		const len = (3 > items.length) ? items.length : 3
		for (let i = 0; i < len; i++) {
			/*  Remove the current post if you happen to be on it */
			if (!removedCurrentPost && items.length > len) {
				if (items[i].id === _row.id) {
					items.splice(i, 1)
					removedCurrentPost = true
				}
			}

			const item = items[i]
			const images = (item.images && item.images.sizes) ? item.images.sizes : false
			let imageHTML = ''

			if (images) {
				let [src] = this.getImgSrcs(images, '01-01')

				if (src) {
					imageHTML = `<img src="${src}" alt="" loading="lazy"/>`
					hasImages = true
				}
			}

			const escapedTitle = this.escapeHtml(item.title)
			const safeTitle = escapedTitle || 'Article'

			mpHTML += `
			<li class="recirc__story">
				<a class="recirc__story-img" aria-label="link to ${safeTitle}" href="${item.path}">
					${imageHTML}
				</a>
				<div class="recirc__story-text">
					<p class="recirc__story-hed">
						<a href="${item.path}" aria-label="link to ${safeTitle}">${item.title}</a>
					</p>
				</div>
			</li>
			`
		}

		return `
			<div id="read-more" class="recirc ${!hasImages ? 'no-images' : ''}">
				<div class="recirc__title" role="heading" aria-level="3">Read More Stories</div>
				<div class="recirc__stories-wrapper">
					<ol class="recirc__stories">
						${mpHTML}
					</ol>
				</div>
			</div>
		`
	},

	getImgSrcs(sizes, ratio) {
		let src = false, srcset = false

		// get just the image sizes of the specified ratio
		const keys = Object.keys(sizes).filter(size => {
			const [px, width, height] = size.split('-')	// 0720-16-09 => ['0720', '16', '09']
			return `${width}-${height}` === ratio
		})

		if (keys.length) {
			// sort in ascending size order
			keys.sort((a, b) => parseInt(a) - parseInt(b))

			// set smallest image as src
			src = sizes[keys[0]].url

			// generate full srcset
			srcset = ''
			keys.forEach(key => {
				srcset += `${sizes[key].url} ${sizes[key].width}w, `
			})
		}

		return [src, srcset]
	}
}

ReadMore.init()
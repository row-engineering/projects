/*
	related.js

	Return a list of Related articles and add as a recirculation module, in a pre-generated location.

	** Articles **
	On Desktop, appear in Right Rail.
	On Mobile, appear inline.
*/

const RelatedRecirc = {
	init() {
		const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
		fetch(`${_row.cdn}/wp-content/projects/creatives/recirc/related/style.css${cacheString}`).then(response => response.text()).then(stylesheet => {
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
		this.el = this.currentArticle.querySelector('div.placement.related') || false
		if (this.el) {
			this.el.id = 'related-recirc'
			this.load(`/open/endpoint/related/${_row.id}`, (r) => this.build(r))
		}
	},

	build(response) {
		let items, json
		try {
			json = JSON.parse(response)
			items = json.items || false
		} catch (e) {
			console.log('Related Recirc: Cannot parse data')
			return
		}

		if (!items || items.length < 3) {
			return
		}

		this.el.innerHTML = this.generateMarkup(items)
		this.el.style.display = 'block'

		window.dispatchEvent(new Event('insertedRelatedRecirc'))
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

		const len = (4 > items.length) ? items.length : 4
		for (let i = 0; i < len; i++) {
			const item = items[i]
			const images = item.images.sizes || false
			let imageHTML = ''

			if (images) {
				imageHTML = `<img src="${images['1:1']['160']}" loading="lazy"/>`
				hasImages = true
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
			<div id="most-popular" class="recirc ${!hasImages ? 'no-images' : ''}">
				<div class="recirc__title" role="heading" aria-level="3">Related Stories</div>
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
	},

	load(url, success, failure) {
		const cacheTime = localStorage.getItem(`related-cachetime-${_row.id}`)
		const now = Math.round(Date.now() / 1000)
		if (cacheTime) {
			if (now - 600 < parseInt(cacheTime, 10)) {	// 10 minutes
				const response_cache = localStorage.getItem(`related-articles-${_row.id}`)
				if (response_cache) {
					success(response_cache)
					return
				}
			}
		}

		const request = new XMLHttpRequest()
		request.open('GET', url, true)
		request.onload = function () {
			if (request.status >= 200 && request.status < 400) {
				if (typeof success === 'function') {
					const response = request.response
					localStorage.setItem('related-cachetime', now)
					localStorage.setItem('related-articles', response)
					success(response)
				}
			} else {
				console.warn('an error was returned from:', url)
			}
		};
		request.onerror = function () {
			console.warn('we could not get anything from:', url)
		};
		request.send();
	}
}

RelatedRecirc.init()
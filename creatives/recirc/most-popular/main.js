/*
	most-popular.js

	Return a list of Most Popular articles and add as a recirculation module, in a pre-generated location.

	** Articles **
	On Desktop, appear in Right Rail.
	On Mobile, appear inline.
	If current article is in the list, it will skip it and move to the next most popular article instead.
*/

const MostPopular = {
	init() {
		const cacheString = window._row && window._row.cache_key && window._row.cache_key.projects ? '?cache=' + _row.cache_key.projects : ''
		fetch('/wp-content/projects/creatives/recirc/most-popular/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})
		if (_row.flags && _row.flags.indexOf('hide-most-popular') > -1) {
			return
		}

		if (r.interaction) {
			this.runOnFirstInteraction()
		} else {
			if (!r.interaction) {
				window.addEventListener('firstinteraction', () => this.runOnFirstInteraction())
			}
		}
	},

	runOnFirstInteraction() {
		if (r.interaction) {
			this.run()
		} else {
			window.addEventListener('firstinteraction', () => this.run() )
		}
	},

	run() {
		this.currentArticle = document.querySelector('article.post:last-of-type')
		this.el = this.currentArticle.querySelector('div.placement.most-popular') || false
		if (this.el) {
			this.el.id = 'most-popular-article'
			this.load('/open/endpoint/popular/', (r) => this.build(r))
		}
	},

	build(response) {
		let items, json
		try {
			json = JSON.parse(response)
			items = json.items || false
		} catch (e) {
			console.log('Most Popular: Cannot parse data')
			return
		}

		if (!items) {
			return
		}

		this.el.innerHTML = this.generateMarkup(items)
		this.el.style.display = 'block'

		window.dispatchEvent(new Event('insertedMostPopular'))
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
			const images = item.images.sizes || false
			let imageHTML = ''

			let src, srcset, sizes
			if (images) {

				sizes = '(min-width: 768px) 150px, 70vw'
					;[src, srcset] = this.getImgSrcs(images, '03-02')

				if (!src) {
					;[src, srcset] = this.getImgSrcs(images, '01-X')
				}

				if (src) {
					imageHTML = `<img src="${src}" srcset="${srcset}" sizes="${sizes}" alt="" />`
					hasImages = true
				}
			}

			mpHTML += `
			<li class="recirc__story">
				<a class="recirc__story-img" href="${item.path}">
					${imageHTML}
				</a>
				<div class="recirc__story-text">
					<h5 class="recirc__story-hed">
						<a href="${item.path}">${item.title}</a>
					</h5>
				</div>
			</li>
			`
		}

		return `
			<div id="most-popular" class="recirc ${!hasImages ? 'no-images' : ''}">
				<h4 class="recirc__title">Most Popular</h4>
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
		const cacheTime = localStorage.getItem('most-popular-cachetime')
		const now = Math.round(Date.now() / 1000)
		if (cacheTime) {
			if (now - 600 < parseInt(cacheTime, 10)) {
				const response_cache = localStorage.getItem('most-popular-articles')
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
					localStorage.setItem('most-popular-cachetime', now)
					localStorage.setItem('most-popular-articles', response)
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

MostPopular.init()
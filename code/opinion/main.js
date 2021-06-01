/*
	Opinion
*/

(function() {
	const Opinion = {
		init: function() {
			this.isMobile = ((Math.max(document.documentElement.clientWidth, window.innerWidth || 0) >= 992) ? false : true)
			this.editMasthead()
			this.editImage()
			this.insertHeader()
			this.insertExplainer()
			this.editReadingHeader()
		},

		editMasthead: function() {
			document.body.classList.remove('masthead-state-1');
			document.body.classList.add('masthead-state-2');
			document.body.classList.add('series-opinion');
			document.querySelector('.masthead').style.visibility = 'visible';
		},

		searchForSchema: function() {
			this.schema = {}
			const el = document.querySelector('script.schema') || false
			if (el && el.innerText.length > 0) {
				window.schema = {}
				const json = JSON.parse(el.innerText)
				const graph = json['@graph'] || false
				if (graph) {
					graph.forEach(g => {
						const type = g['@type'] || false
						if (type) {
							this.schema[type] = g
						}
					})
				}
				window.schema = this.schema
			}
		},

		insertHeader: function (){
			if (!window.schema.NewsArticle) {
				this.searchForSchema()
			}

			const author = window.schema.NewsArticle.author[0] || false;
			if (author) {
				const article = window.schema.NewsArticle

				const d = new Date( article.datePublished )
				const month = d.toLocaleString('default', { month: 'long' })
				let day = '' + d.getDate()
				if (day.length < 2) {
					day = '0' + day
				}
				const publishDate = [ day, month, d.getFullYear() ].join(' ')

				const div = document.createElement('div')
				div.id = 'opinion-header'

				let html = '';

				if (author.image) {
					html += `<div class='opinion-header-profile'><img class='opinion-profile-image' src="${author.image}"></div>`
				}

				let translation_html = ''
				const hasTranslation = document.querySelector('.post-subheader__translations') || false
				if (hasTranslation) {
					translation_html = [
						'<div class="post-subheader__translations meta">',
							hasTranslation.innerHTML,
						'</div>'
					].join('')
				}

				html += `
					<div class='opinion-header-group'>
						<h2 class="opinion-author">
							By <a href="${author.url}" title="Posts by ${author.name}">${author.name}</a>
						</h2>
						<p class="opinion-header__headline">${author.description}</p>
						<div class="post-subheader__meta meta">
							<div class="post-subheader__meta-date">${publishDate}</div>
						</div>
						${translation_html}
					</div>`



				div.innerHTML = html

				let targetEl = document.querySelector('.post-header__text')
				targetEl.parentNode.insertBefore( div, targetEl.nextSibling)
			}
		},

		insertExplainer: function() {
			const firstTextBlock = document.querySelector('.post-content p')
			const div = document.createElement( 'div' )

			let seriesName = 'Ideas'
			let seriesURL = '/series/ideas/'
			const seriesEl = document.querySelector('.post-header h5 a')
			if (seriesEl) {
				seriesName = seriesEl.innerText
				seriesURL = seriesEl.href
			}

			div.className = 'image--right-rail'
			div.id = 'opinion-explainer'
			div.innerHTML = `
				<div class="image__container ">
					<a href="${seriesURL}">
						<svg id="opinion-explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"/>
						</svg>
						<h3><span>${seriesName}</span> Arguments, opinions and essays from a global perspective</h3>
					</a>
				</div>`

			let insertedNode = firstTextBlock.parentNode.insertBefore( div, firstTextBlock )
		},

	/*
		Add rubric above Hed
		Below Hed, you should
		- add Author
		- Add author image
	*/
		editReadingHeader: function (){

			if (this.isMobile) {
				return;
			}

			if (!window.schema.NewsArticle) {
				this.searchForSchema()
			}

			const author = window.schema.NewsArticle.author[0] || false;
			if (author) {

				const headlineEl = document.querySelector('.reading-header__headline') || false;
				if (headlineEl) {

					const originalRubricEl = document.querySelector('.post-header h5') || false;
					if (originalRubricEl) {
						const rubricEl = document.createElement('h5')
						rubricEl.className = 'section'
						rubricEl.innerHTML = originalRubricEl.innerHTML
						headlineEl.parentNode.insertBefore( rubricEl, headlineEl )
					}

					const authorImageEl = document.createElement('div')
					authorImageEl.innerHTML = `<img class='opinion-profile-image' src="${author.image}">`
					headlineEl.parentNode.insertBefore( authorImageEl, headlineEl.nextSibling)

					const authorEl = document.createElement('h2')
					authorEl.className = 'opinion-author'
					authorEl.innerHTML = `By <a href="${author.url}" title="Posts by ${author.name}">${author.name}</a>`
					headlineEl.parentNode.insertBefore( authorEl, headlineEl.nextSibling)
				}

			}
		},

		editImage: function(){
			const imgContainer = document.querySelector('.post-header__image')
			const img = imgContainer.querySelector('img') || false
			if (imgContainer && img) {
				let wideClassName = 'image--wide image image--landscape';
				if (imgContainer.className.indexOf('preload') > -1) {
					wideClassName += ' preload unloaded'
				}
				imgContainer.className = wideClassName;
				img.sizes = '(max-width: 640px) 100vw, (max-width: 992px) calc(100vw - 40px), (max-width: 1140px) calc(100vw - 290px), calc(100vw - ((100vw - 640px)/2))';
				if (window.LazyLoad) {
					LazyLoad.observe()
				}
				let t = setTimeout(function(){
					if (img.src.indexOf('-40x') > -1) {
						let dataSrc = img.getAttribute( 'data-src' ) || false
						if (dataSrc) {
							img.src = dataSrc
							imgContainer.className = imgContainer.className.replace('preload', '')
						}
					}
				}, 200)
			}

		}
	}

	Opinion.init()
}())
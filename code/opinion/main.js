/*
	Opinion
*/

(function() {
	const Opinion = {
		init: function() {
			if (!window.schema.NewsArticle) {
				this.searchForSchema()
			}

			this.isMobile = !r.isDesktop()
			this.authors = window.schema.NewsArticle.author || false

			if (this.authors) {
				this.editMasthead()
				this.editImage()
				this.customHeaders()
				this.insertExplainer()
			}
		},

		editMasthead: function() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.body.classList.add('series-opinion')
			document.querySelector('.masthead').style.visibility = 'visible'
		},

		editImage: function() {
			const imgContainer = document.querySelector('.post-header__image')
			if (imgContainer) {
				const img = imgContainer.querySelector('img')
				if (img) {
					let wideClassName = 'image--wide image image--landscape'
					if (imgContainer.className.indexOf('preload') > -1) {
						wideClassName += ' preload unloaded'
					}
					imgContainer.className = wideClassName
					img.sizes = '(max-width: 640px) 100vw, (max-width: 992px) calc(100vw - 40px), (max-width: 1140px) calc(100vw - 290px), calc(100vw - ((100vw - 640px)/2))'
					if (window.LazyLoad) {
						LazyLoad.observe()
					} else {
						const interval = setInterval(() => {
							if (window.LazyLoad) {
								LazyLoad.observe()
								clearInterval(interval)
							}
						}, 300)
					}
					setTimeout(function() {
						if (img.src.indexOf('-40x') > -1) {
							let dataSrc = img.getAttribute( 'data-src' )
							if (dataSrc) {
								img.src = dataSrc
								imgContainer.className = imgContainer.className.replace('preload', '')
							}
						}
					}, 200)
				}
			}
		},

		customHeaders: function() {
			// Date
			const article = window.schema.NewsArticle
			const d = new Date( article.datePublished )
			const month = d.toLocaleString('default', { month: 'long' })
			let day = '' + d.getDate()
			if (day.length < 2) {
				day = '0' + day
			}
			const publishDate = [ day, month, d.getFullYear() ].join(' ')

			// Translation?
			let translation = ''
			const hasTranslation = document.querySelector('.post-subheader__translations') || false
			if (hasTranslation) {
				translation = [
					'<div class="opinion-header__translations post-subheader__translations meta">',
						hasTranslation.innerHTML,
					'</div>'
				].join('')
			}

			// Byline
			let bylineHTML = ''
			const byline = document.querySelector('.post-subheader__byline')
			if (byline) {
				bylineHTML = byline.innerHTML
			}

			// Headshots & Bios
			let authorImgs = ''
			let authorBios = ''
			this.authors.forEach(author => {
				if (author.image) {
					authorImgs += `<img class='opinion-headshots__img' src="${author.image}">`
				}
				if (author.description) {
					authorBios += `<p class="opinion-header__bio">${author.description}</p>`
				}
			})

			this.addOpinionHeader(publishDate, translation, bylineHTML, authorImgs, authorBios)
			this.editReadingHeader(bylineHTML, authorImgs)
		},

		addOpinionHeader: function(publishDate, translation, bylineHTML, authorImgs, authorBios) {
			const authorsClass = this.authors.length === 1 ? 'opinion-header--single' : 'opinion-header--multiple'
			const html = `
				<div id="opinion-header" class='opinion-header ${authorsClass}'>
					<div class="opinion-headshots">
						${authorImgs}
					</div>
					<div class='opinion-header__info'>
						<h2 class="opinion-byline">
							${bylineHTML}
						</h2>
						${authorBios}
						<div class="opinion-header__meta post-subheader__meta meta">
							<div class="opinion-header__date post-subheader__meta-date">${publishDate}</div>
						</div>
						${translation}
					</div>
				</div>
			`

			let headerText = document.querySelector('.post-header__text')
			headerText.insertAdjacentHTML('afterend', html)
		},

		editReadingHeader: function(bylineHTML, headshotsHTML) {
			if (!this.isMobile) {
				const headlineEl = document.querySelector('.reading-header__headline') || false
				if (headlineEl) {
					const originalRubric = document.querySelector('.post-header h5') || false
					if (originalRubric) {
						headlineEl.insertAdjacentHTML('beforebegin', `<h5 class="section">${originalRubric.innerHTML}</h5>`)
					}

					bylineHTML = `<h2 class="opinion-byline">${bylineHTML}</h2>`
					headshotsHTML = `<div class="opinion-headshots">${headshotsHTML}</div>`
					headlineEl.insertAdjacentHTML('afterend', bylineHTML + headshotsHTML)
				}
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

			div.className = 'image--right-rail opinion-explainer'
			div.id = 'opinion-explainer'
			div.innerHTML = `
				<div class="image__container ">
					<a href="${seriesURL}">
						<svg class="opinion-explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"/>
						</svg>
						<h3><span>${seriesName}</span> Arguments, opinions and essays from a global perspective</h3>
					</a>
				</div>`

			firstTextBlock.parentNode.insertBefore( div, firstTextBlock )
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
	}

	Opinion.init()
}())
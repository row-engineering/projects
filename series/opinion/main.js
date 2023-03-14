// https://restofworld.xyz/series/ideas/

/*
	Opinion

	NOTE: The config key must match the series slug
*/

(function() {
	const Opinion = {
		config: {
			'ideas': {
				link: '/series/ideas/',
				name: 'Ideas',
				callout: 'Arguments, opinions and essays from a global perspective',
				footerCallout: false
			},
			'south-asia-newsletter': {
				link: '/newsletters/south-asia/',
				name: 'South Asia Newsletter',
				callout: 'This essay is from our South Asia newsletter. Subscribe now to get great updates like this, right in your inbox.',
				footerCallout: 'This essay was originally published in our South Asia newsletter. <a href="/newsletters/south-asia/">You can subscribe here</a>.'
			},
			'latin-america-newsletter': {
				link: '/newsletters/latin-america/',
				name: 'LatAm Newsletter',
				callout: 'This essay is from our LatAm newsletter. Subscribe now to get great updates like this, right in your inbox.',
				footerCallout: 'This essay was originally published in our Latin America newsletter. <a href="/newsletters/latin-america/">You can subscribe here</a>.'
			},
			'the-destabilization-experiment': {
				link: '/series/the-destabilization-experiment/',
				name: 'The Destabilization Experiment',
				callout: 'This story is part of the Destabilization Experiment, an Ideas series produced in partnership between <em>Rest of World</em> and the UCLA Institute for Technology, Law & Policy. Check out the full series here.'
			},
		},

		init() {
			if (!window.schema.NewsArticle) {
				this.searchForSchema()
			}
			
			if (window.schema.NewsArticle.translationOfWork) {
				window.schema.NewsArticle = window.schema.NewsArticle.translationOfWork
			}

			this.isMobile = !r.isDesktop()
			this.series = this.getSeries()
			this.authors = window.schema.NewsArticle.author || false

			if (this.authors) {
				this.editMasthead()
				this.editImage()
				this.customHeaders()
				this.insertExplainers()
			}
		},

		getSeries() {
			let series
			const seriesLink = document.querySelector('.post-header__text__section a')
			if (seriesLink) {
				const seriesSlug = seriesLink.href.match(/\/series\/([\w-]+)\/?$/)
				series = seriesSlug ? seriesSlug[1] : false
			}
			return series
		},

		editMasthead() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.body.classList.add('series-opinion')
		},

		editImage() {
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
            window.addEventListener('lazyloadReady', () => LazyLoad.observe(imgContainer))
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

		customHeaders() {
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

		addOpinionHeader(publishDate, translation, bylineHTML, authorImgs, authorBios) {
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
			let translations = document.querySelector('.post-subheader__meta-translation')
			if (translations) {
				let subheader = document.querySelector('.opinion-header__meta')
				if (subheader) {
					subheader.appendChild(translations)
				}
			}
		},

		editReadingHeader(bylineHTML, headshotsHTML) {
			if (!this.isMobile) {
				const readingHeader = document.querySelector('.reading-header')
				if (readingHeader) {
					const hed = document.querySelector('.post-header h1')
					const rubric = document.querySelector('.post-header h5')
					if (hed && rubric) {
						const rubricHTML = `<h5 class="section">${rubric.innerHTML}</h5>`
						const hedHTML =	`<h2 class="reading-header__headline">${hed.innerHTML}</h2>`
						readingHeader.insertAdjacentHTML('beforeend', rubricHTML + hedHTML)
					}

					bylineHTML = `<h2 class="opinion-byline">${bylineHTML}</h2>`
					headshotsHTML = `<div class="opinion-headshots">${headshotsHTML}</div>`
					readingHeader.insertAdjacentHTML('beforeend', bylineHTML + headshotsHTML)
				}
			}
		},

		insertExplainers() {
			if (this.series && this.config[this.series]) {
				this.insertCalloutBox()
				this.insertFooterCallout()
			}
		},

		insertCalloutBox() {
			const seriesConfig = this.config[this.series]
			const firstTextBlock = document.querySelector('.post-content #mt_disclaimer_before') || document.querySelector('.post-content p')
			const div = document.createElement( 'div' )

			div.className = `image--right-rail opinion-explainer ${(document.querySelector('#mt_disclaimer_before')) ? 'translated' : ''}`
			div.id = 'opinion-explainer'
			div.innerHTML = `
				<div class="image__container">
					<a href="${seriesConfig.link}">
						<svg class="opinion-explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"/>
						</svg>
						<h3><span>${seriesConfig.name}</span> ${seriesConfig.callout}</h3>
					</a>
				</div>`

			firstTextBlock.insertAdjacentElement('beforebegin', div)
		},

		insertFooterCallout() {
			const seriesConfig = this.config[this.series]
			if (seriesConfig.footerCallout) {
				const lastTextBlock = document.querySelector('.post-content > p:last-of-type')
				const div = document.createElement( 'div' )

				div.className = 'opinion-footer'
				div.innerHTML = seriesConfig.footerCallout

				lastTextBlock.insertAdjacentElement('afterend', div)
			}
		},

		searchForSchema() {
			this.schema = {}
			const el = document.querySelector('script#schema') || false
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

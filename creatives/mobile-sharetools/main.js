/*
ShareTools on Articles
*/

const ShareTools = {
	init() {
		if (r.isMobile() && navigator.share) {
			if (_row.flags && (_row.flags.indexOf('hide-share-tools') > -1)) { // change flag depending on experiment
				return
			}

			if (document.querySelector('.article--list')) { // exclude on type list
				return
			}
			const cacheString = window._row && window._row.cacheKey && window._row.cacheKey.projects ? '?cache=' + _row.cacheKey.projects : ''
			fetch(_row.cdn + '/wp-content/projects/creatives/mobile-sharetools/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
				var styleElement = document.createElement('style');
				styleElement.textContent = stylesheet;
				document.head.append(styleElement);
			})

			if (r.interaction) {
				this.run()
			} else {
				window.addEventListener('firstinteraction', () => this.run())
			}

			window.addEventListener('inserted_article', (e) => this.run(e.detail.article))
		}
	},

	run(article = document.body) {
		this.insert(article)
		this.trackViews(article)
	},

	insert(article) {
		let i = 3 // paragraph after to insert
		let container = article.querySelector(`.post-content > p:nth-of-type(${i})`) // query for location of sharetool
		// make sure sharetools is inserted between two paragraphs
		while (container && container.nextElementSibling !== null && container.nextElementSibling.tagName !== 'P') {
			i += 2
			container = article.querySelector(`.post-content p:nth-of-type(${i})`)
		}	  
		
		if (container) {
			// TODO: update infinite scroll to pass in social title/descriptions. currently not avaliable on infinte scroll
			//let socialTitle = document.querySelector('meta[property="og:title"]')
			//socialTitle = socialTitle && socialTitle.getAttribute('content')
			const title = article.querySelector('.post-header__text__title').textContent
			const description = article.querySelector('.post-header__text__dek').textContent

			const markup = `
			<div class="sharetools"> 
				<div class="sharetools-promo__content">
					<div class="sharetools-promo__copy">
            			Lead the conversation.</br>Share this story with your network.
					</div>
					<div class="sharetools-promo__btn" aria-label="share this story" data-link="${location.href}" data-title="${title}" data-description="${description}" tabindex='0' role='button'>
						<svg data-icon="share"><use xlink:href="#share"></use></svg>
					</div>
				</div>
			</div>
			`
			container.insertAdjacentHTML('afterend', markup)

			const shareBtn = article.querySelector('.sharetools .sharetools-promo__btn')
			if (shareBtn) {
				shareBtn.onclick = function () {
					gtag('event', 'click_share', {
						'position': 'paragraph_4'
					})
					navigator.share({ title: shareBtn.dataset.title, text: shareBtn.dataset.description, url: shareBtn.dataset.link + '?utm_campaign=sharetools_paragraph_4' })
					.catch(error => {
						if (error.name === 'AbortError') {
							shareBtn.blur()
						}
					})
				}
			}
		}
	},

	trackViews(article) {
		const container = article.querySelector('.sharetools')
		if (container) {
			const fireGAViewEvent = function (entries) {
				entries.forEach((entry) => {
					gtag('event', 'view_share', {
						'non_interaction': true,
						'position': 'paragraph_4'
					})
					const el = entry.target
					observer.unobserve(el)
				})
			}
			const observer = new IntersectionObserver((entries) => fireGAViewEvent(entries))
			observer.observe(container)
		}
	}
}

ShareTools.init()
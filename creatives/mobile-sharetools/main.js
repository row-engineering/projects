/*
ShareTools on Articles
*/

const ShareTools = {
	init() {
		if (r.isMobile() && navigator.share) {
			if (_row.flags && (_row.flags.indexOf('hide-footer-promo') > -1)) { // change flag depending on experiment
				return
			}

			if (document.querySelector('.article--list')) { // exclude on type list
				return
			}

			fetch(`${_row.cdn}/wp-content/projects/creatives/mobile-sharetools/style.css?cache=${_row.cacheKey.projects}`).then(response => response.text()).then(stylesheet => {
				var styleElement = document.createElement('style')
				styleElement.textContent = stylesheet
				document.head.append(styleElement)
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
		this.currentArticle = document.querySelector('article.post:last-of-type')
		const container = article.querySelector('#article_end_promo') // query for location of sharetool 
		
		if (container) {
			const title = article.querySelector('.post-header__text__title').textContent
			const description = article.querySelector('.post-header__text__dek').textContent

			const markup = `
				<div class="sharetools">
					<div class="sharetools-promo__content">
						<div class="sharetools-promo__copy">
            	<strong>Lead the conversation.</strong> Share this story with your network.
						</div>
						<button class="sharetools-promo__btn native-share-btn" aria-label="share this story" data-link="${location.href}" data-title="${title}" data-description="${description}" data-campaign="sharetools_footer_2" tabindex="0">
							<svg data-icon="share"><use xlink:href="#share"></use></svg>
						</button>
					</div>
				</div>
			`
			container.insertAdjacentHTML('beforebegin', markup)

			// Initialize the native share functionality in sharing.js
			if (window.Sharing && window.Sharing.nativeShareBtns) {
			window.Sharing.nativeShareBtns(article.querySelector('.sharetools'))
			}

			const shareBtn = article.querySelector('.sharetools .sharetools-promo__btn')
			shareBtn.addEventListener('click', () => {
				gtag('event', 'click_share', {
					'position': 'footer-3'
				})
			})
		}
	},

	trackViews(article) {
		const container = article.querySelector('.sharetools')
		if (container) {
			const fireGAViewEvent = function (entries) {
				entries.forEach((entry) => {
					gtag('event', 'view_share', {
						'non_interaction': true,
						'position': 'footer-3'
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
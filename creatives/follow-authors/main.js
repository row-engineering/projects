import authors from './data'
import shuffle from '../../shared/utils/shuffle'

(function() {
	// FollowAuthorButton is defined in themes/orbis/static-assets/js/global/follow-author.js
	class FollowAuthorPromo extends FollowAuthorButton {
		insertMarkup() {
			this.authors = shuffle(authors)

			const container = this.el.querySelector('.fa-inline, .fa-inline-rr')
			if (container) {
				container.classList.add('fa-inline')

				const authorsList = _row.authors.concat(this.authors).filter((author, idx, self) =>
					// add article author(s) where applicable & filter dupes
					this.meetsConditions(author) && self.findIndex(a => a.slug === author.slug) === idx
				)

				let authorsHTML = ''
				authorsList.forEach(author => {
					authorsHTML += `
						<div class="fa-btn__nowrap">
							<span class="fa-btn__name">${author.name}</span>
							<div class="fa-btn">
								<button class="fa-btn__btn" aria-label="Open tooltip to follow ${author.name}">+</button>
								${this.getTooltipHTML(author)}
							</div>
						</div>
					`
				})

				const html = `
					<div class="fa-inline__header">Notifications</div>
					<div class="fa-inline__copy">
						Interested in specific authors or topics? Follow to get an email whenever a related story is published.
					</div>
					<div class="fa-inline__tags">${authorsHTML}</div>
				`
				container.insertAdjacentHTML('afterbegin', html)
			}
		}

		meetsConditions(authorData) {
			const notStaff = authorData.slug !== 'rest-of-world' && authorData.slug !== 'rest-of-world-staff'
			const recentAuthor = Object.values(authorData.cadence).some(n => n > 0)
			const recentArticle = this.isRecentArticle()
			return notStaff && (recentAuthor || recentArticle)
		}

		isRecentArticle() {
			const pubDate = new Date(_row.publishDate)
			const twoWeeksAgo = new Date().setDate((new Date()).getDate() - 14)
			return pubDate > twoWeeksAgo
		}
	}

	const FollowAuthorSubprops = {
		init() {
			// load stylesheet
			const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
			fetch(`${_row.cdn}/wp-content/projects/creatives/follow-authors/style.css${cacheString}`).then(response => response.text()).then(stylesheet => {
				var styleElement = document.createElement('style')
				styleElement.textContent = stylesheet
				document.head.append(styleElement)
			})

			// insert after FollowAuthor is ready and user has interacted with page
			if (r.interaction && window.FollowAuthorButton) {
				new FollowAuthorPromo()
			} else {
				if (!r.interaction) {
					window.addEventListener('firstinteraction', () => { if (window.FollowAuthorButton) new FollowAuthorPromo() })
				}
				if (!window.nlConfig) {
					window.addEventListener('loadedFollowAuthor', () => { if (r.interaction) new FollowAuthorPromo() })
				}
			}

			// also insert on infinitely-scrolled articles
			window.addEventListener('inserted_article', (e) => {
				new FollowAuthorPromo(e.detail.article)
			})
		}
	}

	FollowAuthorSubprops.init()
}())

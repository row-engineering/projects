// https://restofworld.org/donate

(function () {
	const ArticlePromo = {
		init() {
			let currentEST = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })
			currentEST = new Date(currentEST)
			let day = currentEST.getDate()
			let month = currentEST.getMonth()
			if (location.host !== 'restofworld.org' || (day === 30 && month === 11) || (day === 31 && month === 11)) { // months start at 0 for Jan
				document.body.classList.add('show-promo')
				this.insertPromo()
			}
		},

		insertPromo() {
			this.header = document.querySelector('.main')
			this.palette = document.querySelector('html').classList
			this.darkMode = document.body.classList.contains('dark-mode')
			if (this.palette.length === 0) {
				let html = document.querySelector('html')
				const observer = new MutationObserver((mutations) => {
					mutations.forEach((mutation) => {
						if (mutation.attributeName === 'class') {
							if (mutation.target.classList.length > 0) {
								this.palette = mutation.target.classList[0]
								let iframe = this.header.querySelector('iframe')
								if (iframe) {
									iframe.setAttribute('src', `/wp-content/projects/code/promo/article.html?dark=${this.darkMode}&palette=${this.palette}`)
								}
							}
						}
					});
				});
				const config = { attributes: true, childList: false, subtree: false };
				observer.observe(html, config)
			} else {
				this.palette = this.palette[0]
			}
			let articlePromoHTML = `<div class="promo" id="article_banner_promo">
				<iframe src="/wp-content/projects/code/promo/article.html?dark=${this.darkMode}&palette=${this.palette}" height="67" title="Giving Tuesday Donation Promo"></iframe>
			</div>`
			this.header.insertAdjacentHTML('beforebegin', articlePromoHTML)
		},
	}

	ArticlePromo.init()
}())
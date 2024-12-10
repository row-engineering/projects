(function () {
	const HomepagePromo = {
		init() {
			this.hpPromo = {}
			this.palette = ''
			if (localStorage.getItem('hpPromo')) {
				this.hpPromo = JSON.parse(localStorage.getItem('hpPromo'))
			}

			let currentEST = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' });
			currentEST = new Date(currentEST)
			let day = currentEST.getDate()
			let month = currentEST.getMonth()
			if (!(this.hpPromo.hide_until && Date.now() <= this.hpPromo.hide_until)) {
				if (location.host !== 'restofworld.org' || (day === 3 && month === 11)) { // months start at 0 for Jan
					this.insertPromo()
				}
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
									iframe.setAttribute('src', `/wp-content/projects/code/promo/giving-tuesday/homepage/index.html?dark=${this.darkMode}&palette=${this.palette}`)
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
			let hpPromoHTML = `	<div  class="promo" id="hp_banner_promo">
			<div class="closeBtn">
				<svg aria-label="Close">
					<use xlink:href="#X"></use>
				</svg>
			</div>
				<iframe src="/wp-content/projects/code/promo/giving-tuesday/homepage/index.html?location=homepage" height="175" title="End of Year Homepage Promo"></iframe>
		</div>
	`
			this.header.insertAdjacentHTML('afterbegin', hpPromoHTML)

			let closeBtn = document.querySelector('#hp_banner_promo .closeBtn')
			if (closeBtn) {
				closeBtn.addEventListener('click', () => {
					document.querySelector('#hp_banner_promo').classList.add('hide')
					const milliseconds = 1000 * 60 * 60 * 24
					this.hpPromo.hide_until = Date.now() + milliseconds
					localStorage.setItem('hpPromo', JSON.stringify(this.hpPromo))
				}, { once: true })
			}
		},
	}

	HomepagePromo.init()
}())
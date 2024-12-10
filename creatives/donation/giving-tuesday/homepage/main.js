(function () {
	const HomepagePromo = {
		init() {
			const cacheString = window._row && window._row.cache_key && window._row.cache_key.projects ? '?cache=' + _row.cache_key.projects : ''
			fetch('/wp-content/projects/creatives/donation/giving-tuesday/homepage/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
				var styleElement = document.createElement('style');
				styleElement.textContent = stylesheet;
				document.head.append(styleElement);
			})

			this.hpPromo = {}
			this.palette = ''
			if (localStorage.getItem('hpPromo')) {
				this.hpPromo = JSON.parse(localStorage.getItem('hpPromo'))
			}
			if (!(this.hpPromo.hide_until && Date.now() <= this.hpPromo.hide_until)) {		
				this.insertPromo()
			} else {
				document.querySelector('#hp_banner_promo').classList.add('hide')
			}
		},

		insertPromo() {
			this.promo = document.getElementById('hp_banner_promo')
			this.palette = document.querySelector('html').classList
			this.darkMode = document.body.classList.contains('dark-mode')

			let hpPromoHTML = `
			<div class="closeBtn">
				<svg aria-label="Close">
					<use xlink:href="#X"></use>
				</svg>
			</div>
				<iframe src="/wp-content/projects/creatives/donation/giving-tuesday/homepage/index.html?location=homepage&placement=hp_banner_promo&promo=giving-tuesday&palette=${this.palette}&dark=${this.darkMode}&cache=${_row.cache_key.projects}" height="175" title="Giving Tuesday Homepage Promo"></iframe>
	`
			this.promo.insertAdjacentHTML('afterbegin', hpPromoHTML)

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
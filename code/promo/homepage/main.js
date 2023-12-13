(function () {
	const HomepagePromo = {
		init() {
			this.hpPromo = {}

			if (localStorage.getItem('hpPromo')) {
				this.hpPromo = JSON.parse(localStorage.getItem('hpPromo'))
			}

			let currentEST = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' });
			currentEST = new Date(currentEST)
			let day = currentEST.getDate()
			let month = currentEST.getMonth()
			//if (day === 28 && month === 10) { // months start at 0 for Jan
			//	if (!(this.hpPromo.hide_until && Date.now() <= this.hpPromo.hide_until)) {
			if (_row.env !== 'prod') {
				this.insertPromo()
			}
			//	}
			//}
		},

		insertPromo() {
			let header = document.querySelector('.main')
			let hpPromoHTML = `	<div  class="promo">
			<div class="closeBtn">
				<svg aria-label="Close">
					<use xlink:href="#X"></use>
				</svg>
			</div>
				<iframe src="/wp-content/projects/code/promo/end-of-year-homepage.html" height="175" title="End of Year Donation Promo"></iframe>
		</div>
	`
			header.insertAdjacentHTML('afterbegin', hpPromoHTML)

			let closeBtn = document.querySelector('.promo .closeBtn')
			if (closeBtn) {
				closeBtn.addEventListener('click', () => {
					document.querySelector('.promo').classList.add('hide')
					const milliseconds = 1000 * 60 * 60 * 24
					this.hpPromo.hide_until = Date.now() + milliseconds
					localStorage.setItem('hpPromo', JSON.stringify(this.hpPromo))
				}, { once: true })
			}
		},
	}

	HomepagePromo.init()
}())
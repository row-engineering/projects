(function () {
	const HomepagePromo = {
		init() {
			let givingTuesdayStart = new Date('2023-11-28T00:00:00.000-05:00')
			let givingTuesdayEnd = new Date('2023-11-28T23:59:59.000-05:00')
			this.hpPromo = {}

			if (localStorage.getItem('hpPromo')) {
				this.hpPromo = JSON.parse(localStorage.getItem('hpPromo'))
			}

			//if (Date.now() >= givingTuesdayStart && Date.now() <= givingTuesdayEnd) {
				if (!(this.hpPromo.hide_until && Date.now() <= this.hpPromo.hide_until)) {
					this.insertPromo()
				}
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
				<iframe src="/wp-content/projects/code/promo/homepage.html" height="175" title="Giving Tuesday"></iframe>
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
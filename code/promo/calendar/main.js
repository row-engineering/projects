// https://restofworld.org/donate

(function () {

	const Calendar = {
		init() {
			let currentEST = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' });
			currentEST = new Date(currentEST)
			let day = currentEST.getDate()
			let month = currentEST.getMonth()
			if (day === 28 && month === 10) { // months start at 0 for Jan
				document.body.classList.add('show-promo')
				this.insertPromo()
			}
		},

		insertPromo() {
			let header = document.querySelector('.page--donate .post-header__image')
			let donatePromoHTML = `<div class="calendar-promo__container">
		<div class="calendar-promo">
			<div id="calendar">
				<div id="page-flip">
					<div class="r1">
						<div class="p1">
							<div></div>
						</div>
					</div>
					<div class="p2">
						<div></div>
					</div>
					<div class="r3">
						<div class="p3">
							<div></div>
						</div>
					</div>
				</div>
			</div>
			<div class="text">
				<p>Just today!</p>
				<p>Donate to Rest of World and
					you could win an <b>exclusive calendar</b></p>
			</div>
		</div>
	</div>`

			header.insertAdjacentHTML('afterend', donatePromoHTML)
		},

	}

	Calendar.init()

}())
// https://restofworld.org/donate

(function() {

const Calendar = {
	init() {
		document.body.classList.add('show-promo')
		let givingTuesdayStart = new Date('2023-11-28T00:00:00.000-05:00')
		let givingTuesdayEnd = new Date('2023-11-28T23:59:59.000-05:00')
		//if (Date.now() >= givingTuesdayStart && Date.now() <= givingTuesdayEnd) {
			this.insertPromo()
		//}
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
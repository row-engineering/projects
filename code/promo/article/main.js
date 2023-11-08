// https://restofworld.org/donate

(function () {
	const ArticlePromo = {
		init() {
			let givingTuesdayStart = new Date('2023-11-28T00:00:00.000-05:00')
			let givingTuesdayEnd = new Date('2023-11-28T23:59:59.000-05:00')
			//if (Date.now() >= givingTuesdayStart && Date.now() <= givingTuesdayEnd) {
				document.body.classList.add('show-promo')
				this.insertPromo()
			//}
		},

		insertPromo() {
			let header = document.querySelector('.main')
			let articlePromoHTML = `<div  class="promo">
			<iframe src="/wp-content/projects/code/promo/article.html" height="67" title="Giving Tuesday"></iframe>
		</div>
		
	`
			header.insertAdjacentHTML('beforebegin', articlePromoHTML)
		},
	}

	ArticlePromo.init()
}())
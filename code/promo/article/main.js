// https://restofworld.org/donate

(function () {
	const ArticlePromo = {
		init() {
			let currentEST = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })
			currentEST = new Date(currentEST)
			let day = currentEST.getDate()
			let month = currentEST.getMonth()
			//if (day === 28 && month === 10) { // months start at 0 for Jan
			if (_row.env !== 'prod') {
				document.body.classList.add('show-promo')
				this.insertPromo()
			}
		},

		insertPromo() {
			let header = document.querySelector('.main')
			let articlePromoHTML = `<div  class="promo">
				<iframe src="/wp-content/projects/code/promo/end-of-year-article.html" height="67" title="End of Year Donation Promo"></iframe>
			</div>`
			header.insertAdjacentHTML('beforebegin', articlePromoHTML)
		},
	}

	ArticlePromo.init()
}())
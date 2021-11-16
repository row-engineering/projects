(function() {

	const Bento = {
		init() {
			this.reorganizeMarkup()
			this.setPageHeight()
		},

		reorganizeMarkup() {
			const articles = document.querySelectorAll('.archive-content .article')
			articles.forEach(article => {
				const info = article.querySelector('.article-info')
				const img  = article.querySelector('.article-image')
				const hed  = article.querySelector('.article-info__title')
				const dek  = article.querySelector('.article-info__dek')
				if (hed) {
					img.insertAdjacentElement('afterend', hed)
				}
				if (dek) {
					article.insertAdjacentElement('beforeend', dek)
				}
				if (info) {
					info.parentElement.removeChild(info)
				}
			})
		}
	}

	Bento.init()
}())
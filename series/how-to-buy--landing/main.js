(function() {

	const H2BLanding = {
		init() {
			this.reorganizeMarkup()
		},

		reorganizeMarkup() {
			const articles = document.querySelectorAll('.archive-content .article')
			articles.forEach(article => {
				const img  = article.querySelector('.article-image')
        const hed  = article.querySelector('.article-info__title')
        
        if (hed && img) {
          img.insertAdjacentElement('afterend', hed)
        }
			})
		}
	}

	H2BLanding.init()
}())
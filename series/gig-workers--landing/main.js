(function() {

	const GigWorkersLanding = {
		init() {
			this.reorganizeMarkup()
      this.setGridRowHeight()

      window.addEventListener('debouncedresize', this.setGridRowHeight)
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
		},

    setGridRowHeight() {
      const articlesGrid = document.querySelector('.articles')
      articlesGrid.style.gridAutoRows = ''

      if (innerWidth >= 768) {
        const gridItems = articlesGrid.querySelectorAll('.article')
        let height = 100
        gridItems.forEach(i => { if (i.clientHeight > height) height = i.clientHeight })
        articlesGrid.style.gridAutoRows = `minmax(0, ${height + 10}px)`
      }
    },   
	}

	GigWorkersLanding.init()
}())
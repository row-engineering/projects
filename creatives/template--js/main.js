/*
Custom SubProp JS Component
*/

const SubProp = {
	init() {
		// replace style sheet path with name of current folder 
		const cacheString = window._row && window._row.cacheKey && window._row.cacheKey.projects ? '?cache=' + _row.cacheKey.projects : ''
		fetch(_row.cdn + '/wp-content/projects/creatives/CURRENT_FOLDER/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})

		if (r.interaction) {
			this.run()
		} else {
			if (!r.interaction) {
				window.addEventListener('firstinteraction', () => { this.run() })
			}
		}

		// remove if you don't want promo to reappear on infintely scrolled articles 
		window.addEventListener('inserted_article', (e) => this.run(e.detail.article))
	},

	run(article = document.body) {
		this.element = this.currentArticle.querySelector('.position') // replace with ID field from subprop of your creative. for example '.position.whatsapp-promo')
		this.exampleFunction(article)
	},
	exampleFunction(article) {
		console.log('subprops is running at', article)
	}
}
SubProp.init()

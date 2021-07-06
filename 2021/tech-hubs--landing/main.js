(function() {

	const TechHubs = {
		config: {
			seriesArticles: [
				{
					city: 'Lagos',
					link: 'tech-hubs-lagos'
				},
				{
					city: 'Recife',
					link: 'tech-hubs-recife'
				},
				{
					city: 'Bengaluru',
					link: 'tech-hubs-bengaluru'
				},
				{
					city: 'Shenzen',
					link: 'tech-hubs-shenzen'
				},
				{
					city: 'Tel Aviv',
					link: 'tech-hubs-tel-aviv'
				},
				{
					city: 'Medellín',
					link: 'tech-hubs-medellin'
				}
			]
		},

		init() {
			this.addNavigation()
		},

		addNavigation() {
			const postContainer = document.querySelector('.post-container')
			if (postContainer) {
				let navHTML = '<nav class="tech-hubs__nav"><ul>'
				this.config.seriesArticles.forEach(article => {
					const link = `/2021/${article.link}/`					
					navHTML += `<li class="tech-hubs__nav-item mono"><a href="${link}">${article.city}</a></li>`
				})
				navHTML += '</ul></nav>'

				postContainer.insertAdjacentHTML('afterbegin', navHTML)
			}
		},
	}

	TechHubs.init()

}())
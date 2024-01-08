// https://restofworld.org/series/tech-hubs/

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
					city: 'Shenzhen',
					link: 'tech-hubs-shenzhen'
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
			if (location.pathname.indexOf('beyond-silicon-valley') > -1) {
				// we're on the landing page, get aht
				return
			}

			document.body.classList.add('tech-hubs')

			this.orderNav()
			this.addNavigation()
			this.statStyling()
		},

		orderNav() {
			const newOrder = []
			this.config.seriesArticles.forEach(article => {
				const link = `/2021/${article.link}/`
				location.pathname === link ? newOrder.unshift(article) : newOrder.push(article)
			})
			this.config.seriesArticles = newOrder
		},

		addNavigation() {
			const postContainer = document.querySelector('.post-container')
			if (postContainer) {
				let navHTML = `
					<nav class="tech-hubs__nav">
						<ul>
							<li><a class="tech-hubs__nav-item tech-hubs__nav-item--landing mono" href="/2021/beyond-silicon-valley/">Tech Hubs:</a></li>
				`
				this.config.seriesArticles.forEach(article => {
					const link = `/2021/${article.link}/`
					const selectedClass = location.pathname === link ? 'selected' : ''

					navHTML += `<li><a class="tech-hubs__nav-item ${selectedClass} mono" href="${link}">${article.city}</a></li>`
				})
				navHTML += '</ul></nav>'

				postContainer.insertAdjacentHTML('afterbegin', navHTML)
			}
		},

		statStyling() {
			const bigStat = document.querySelector('.post-content > h3:nth-of-type(2)')
			if (bigStat && bigStat.innerText.toLowerCase().indexOf('big stat') === 0) {
				const parts = bigStat.innerText.split(': ')
				if (parts[1]) {
					const stat = parts[1]
					const fontSize = stat.length < 7 ? 'lg' : (stat.length < 10 ? 'md' : 'sm')
					const description = bigStat.nextElementSibling
					const sourceLink = description.querySelector('a')
					const source = sourceLink ? `<div class="tech-hubs__stat-src"><a class="meta" href="${sourceLink}" target="_blank">source</a></div>` : ''

					const statMarkup = `
						<div class="tech-hubs__stat">
							<div class="tech-hubs__stat-stat tech-hubs__stat-stat--${fontSize} meta">${stat}</div>
							<div class="tech-hubs__stat-desc">${description.innerText}</div>
							${source}
						</div>
					`

					const placeholder = bigStat.previousElementSibling
					bigStat.parentElement.removeChild(bigStat)
					description.parentElement.removeChild(description)
					placeholder.insertAdjacentHTML('afterend', statMarkup)
				}
			}
		}
	}

	TechHubs.init()

}())
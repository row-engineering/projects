// https://restofworld.org/series/ideas/

/*
	Contributor

	NOTE: The config key must match the series slug
*/

(function() {
	const Contributor = {
		config: {
			'ideas': {
				link: '/series/ideas/',
				name: 'Ideas',
				callout: 'Arguments, opinions and essays from a global perspective',
				footerCallout: false
			},
			'south-asia-newsletter': {
				link: '/newsletters/south-asia/',
				name: 'South Asia Newsletter',
				callout: 'This essay is from our South Asia newsletter. Subscribe now to get great updates like this, right in your inbox.',
				footerCallout: 'This essay was originally published in our South Asia newsletter. <a href="/newsletters/south-asia/">You can subscribe here</a>.'
			},
			'latin-america-newsletter': {
				link: '/newsletters/latin-america/',
				name: 'LatAm Newsletter',
				callout: 'This essay is from our LatAm newsletter. Subscribe now to get great updates like this, right in your inbox.',
				footerCallout: 'This essay was originally published in our Latin America newsletter. <a href="/newsletters/latin-america/">You can subscribe here</a>.'
			},
			'the-destabilization-experiment': {
				link: '/series/the-destabilization-experiment/',
				name: 'The Destabilization Experiment',
				callout: 'This story is part of the Destabilization Experiment, an Ideas series produced in partnership between <em>Rest of World</em> and the UCLA Institute for Technology, Law & Policy. Check out the full series here.'
			},
		},

		init() {
			this.getSeries()

			if (this.series && this.config[this.series]) {
				this.insertExplainers()
			}
		},

		getSeries() {
			let series = false
			const seriesLink = document.querySelector('.post-header__text__section a')
			if (seriesLink) {
				const seriesSlug = seriesLink.href.match(/\/series\/([\w-]+)\/?$/)
				series = seriesSlug ? seriesSlug[1] : false
			}
			this.series = series
		},

		insertExplainers() {
			this.insertCalloutBox()
			this.insertFooterCallout()
		},

		insertCalloutBox() {
			const seriesConfig = this.config[this.series]
			const firstTextBlock = document.querySelector('.post-content #mt_disclaimer_before') || document.querySelector('.post-content p')
			const div = document.createElement( 'div' )

			div.className = `image--right-rail opinion-explainer ${(document.querySelector('#mt_disclaimer_before')) ? 'translated' : ''}`
			div.id = 'opinion-explainer'
			div.innerHTML = `
				<div class="image__container">
					<a href="${seriesConfig.link}">
						<svg class="opinion-explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"/>
						</svg>
						<h3><span>${seriesConfig.name}</span> ${seriesConfig.callout}</h3>
					</a>
				</div>`

			firstTextBlock.insertAdjacentElement('beforebegin', div)
		},

		insertFooterCallout() {
			const seriesConfig = this.config[this.series]
			if (seriesConfig.footerCallout) {
				const lastTextBlock = document.querySelector('.post-content > p:last-of-type')
				const div = document.createElement( 'div' )

				div.className = 'opinion-footer'
				div.innerHTML = seriesConfig.footerCallout

				lastTextBlock.insertAdjacentElement('afterend', div)
			}
		},
	}

	Contributor.init()
}())

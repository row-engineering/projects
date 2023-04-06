// https://restofworld.org/series/been-there-built-that
// https://restofworld.org/series/3-minutes-with/
// https://restofworld.org/series/meet-the-influencer

(function() {
	const Interview = {
		init() {
			this.getSeries()
		},

		getSeries() {
			let series
			const seriesLink = document.querySelector('.post-header__text__section a')
			if (seriesLink) {
				const seriesSlug = seriesLink.href.match(/\/series\/([\w-]+)\/?$/)
				series = seriesSlug ? seriesSlug[1] : false
			}
			if (series) {
				document.body.classList.add(`interview--${series}`)
			}
		},
	}

	Interview.init()
}())
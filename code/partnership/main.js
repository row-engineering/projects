(function() {
	const Partnership = {
		config: {
			'ucla': {
				link: '/series/the-destabilization-experiment/',
				name: 'The Destabilization Experiment',
				callout: 'This story is part of the Destabilization Experiment, a series produced in partnership between <em>Rest of World</em> and the UCLA Institute for Technology, Law & Policy. Check out the full series here.'
			},
		},

		init() {
			if (window.partnership && this.config[partnership]) {
				this.insert()
			}
		},

		insert() {
			const postSubheader = document.querySelector('.post-subheader')
			if (postSubheader) {
				const config = this.config[partnership]
				const calloutHTML = `
					<div class="callout-box">
						<div class="callout-box__wrapper">
							<a href="${config.link}">
								<svg class="callout-box__arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
								<h3><span>${config.name}</span> ${config.callout}</h3>
							</a>
						</div>
					</div>
				`
				postSubheader.insertAdjacentHTML('beforeend', calloutHTML)
			}
		}
	}

	Partnership.init()
}())
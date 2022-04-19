(function() {

	window.BlackoutsArticle = {
		init() {
			document.body.classList.add('blackouts'),
			this.addSeriesExplainer()
			this.recircObserver()
		},

		addSeriesExplainer() {
			const seriesExplainer = `
				<div class="blackouts__explainer">
					<div class="blackouts__explainer-wrapper">
						<a href="/2022/internet-blackouts/">
							<svg class="blackouts__explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
							<h3>
								<span>Internet Blackouts</span>
								This project examines, through the experience of gig workers, how digitization is reshaping working patterns, lifestyles and livelihoods.
							</h3>
						</a>
					</div>
				</div>
			`

			const postSubheader = document.querySelector('.post-subheader')
			if (postSubheader) {
				postSubheader.insertAdjacentHTML('beforeend', seriesExplainer)
			}

			const readingHeader = document.querySelector('.reading-header')
			if (readingHeader) {
				readingHeader.insertAdjacentHTML('beforeend', seriesExplainer)
			}
		},

		recircObserver() {
      // TO DO: If/when this is formalized within the CMS, incorporate this within reading header logic
      if (r.isDesktop()) {
        const recirc = document.querySelector('.footer-recirc')
        if (recirc) {
          const self = this
          // hide the desktop sharing icons when recirc comes into view
          const setRecircClass = function () {
            const recircInView = recirc.getBoundingClientRect().top <= window.innerHeight
            if (recircInView) {
              document.body.classList.add('recirc-in-view')
              window.setTimeout(self.onPause.bind(self), 150)
            } else {
              document.body.classList.remove('recirc-in-view')
            }
          }
          window.addEventListener('throttledscroll', setRecircClass)
        }
      }
    }
	}

	BlackoutsArticle.init()
}())
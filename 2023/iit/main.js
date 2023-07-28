(function() {
  const IIT = {
    init() {
			this.graphics = [
				'unicorns',
				'alumni',
				'flipkart',
				'gender'
			]
			this.visuals = document.querySelectorAll('.iit-graphic')

			this.insertSVGs()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			}
    },

		insertSVGs() {
			this.visuals.forEach(v => {
				const graphicClass = v.className.match(/iit-graphic--([\w]+)/)
				if (graphicClass) {
					const graphic = graphicClass[1]
					v.className = `image unloaded preload iit-graphic iit-graphic--${graphic}`
					if (this.graphics.indexOf(graphic) > -1) {
						v.innerHTML = `
							<div class="image__container">
								<div class="image__wrapper">
									<picture>
										<source media="(min-width: 700px)" data-srcset="/wp-content/projects/2023/iit/assets/${graphic}/${graphic}-desktop.svg">
										<img data-src="/wp-content/projects/2023/iit/assets/${graphic}/${graphic}-mobile.svg">
									</picture>
								</div>
							</div>
							<figcaption class="figcaption" itemprop="caption description"></figcaption>
						`
					}
				}
			})
		}
  }

  IIT.init()
}())
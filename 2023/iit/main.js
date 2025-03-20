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

			window.addEventListener('scroll', () => this.insertGlossaryImgs(), { once: true })

    },

		insertSVGs() {
			this.visuals.forEach(v => {
				const graphicClass = v.className.match(/iit-graphic--([\w]+)/)
				if (graphicClass) {
					const graphic = graphicClass[1]
					v.className = `image unloaded iit-graphic iit-graphic--${graphic}`
					if (this.graphics.indexOf(graphic) > -1) {
						const alt = v.querySelector('img').alt
						v.innerHTML = `
							<div class="image__container">
								<div class="image__wrapper">
									<picture>
										<source media="(min-width: 700px)" srcset="${_row.fastlyCDN}/projects/2023/iit/assets/${graphic}/${graphic}-desktop.svg">
										<img src="${_row.fastlyCDN}/projects/2023/iit/assets/${graphic}/${graphic}-mobile.svg" alt="${alt}" loading="lazy">
									</picture>
								</div>
							</div>
							<figcaption class="figcaption" itemprop="caption description"></figcaption>
						`
					}
				}
			})
		},

		insertGlossaryImgs() {
			if (window.images) {
			  const glossary = document.querySelector('.glossary')
			  if (glossary) {
				const stylesheet = document.createElement('style')
	  
				const items = glossary.querySelectorAll('dt')
				items.forEach((item, i) => {
				  const imgURLRegex = `^(https:\\/\\/restofworld.org|http:\\/\\/restofworld.test|https:\\/\\/restofworld.xyz|${_row.cdn})\\/wp-content\\/uploads\\/[\\d]{4}\\/[\\d]{2}\\/[\\w\\-_]+\\.(jpg|jpeg|png)$`
				  if (window.images[i] && images[i].match(imgURLRegex)) {
					item.classList.add('glossary-logo')
					stylesheet.innerHTML += `.glossary .glossary__item:nth-child(${i + 1}) dt::before { background-image: url(${window.images[i]}); 
					background-repeat: no-repeat; }`
				  }
				})
				
				document.head.appendChild(stylesheet)
			  }
			}
		  }	  
  }

  IIT.init()
}())
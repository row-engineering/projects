(function() {
  const IIT = {
    init() {
			this.graphics = [
				'branches'
			]
			this.visuals = document.querySelectorAll('.iit-graphic')

			this.removeHeadings()
			this.insertSVGs()


			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			}
    },

		removeHeadings() {
			this.visuals.forEach(v => {
				let prevSib = v.previousElementSibling
				let count = 0
				while (count < 3 && prevSib) {
					if (prevSib.tagName === 'HR' || prevSib.className === 'chapter_break') {
						prevSib.parentElement.removeChild(prevSib)
						break
					} else if (['H3', 'H4', 'H5'].indexOf(prevSib.tagName) > -1) {
						prevSib.parentElement.removeChild(prevSib)
						prevSib = v.previousElementSibling
						count++
					}
				}
			})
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
									<img
										data-src="/wp-content/projects/2023/iit/assets/${graphic}/mobile.svg"
										data-srcset="/wp-content/projects/2023/iit/assets/${graphic}/mobile.svg 1200w, /wp-content/projects/2023/iit/assets/${graphic}/desktop.svg 2800w"
										sizes="(max-width: 1440px) calc(100vw - 40px), 1440px"
										alt=""
									/>
								</div>
							</div>
							<figcaption class="figcaption" itemprop="caption description"></figcaption>
						`
					}
				}
			})
		},

		removeGalleryStyles() {
			this.visuals.forEach(v => {
				const graphicClass = v.className.match(/iit-graphic--([\w]+)/)
				if (graphicClass) {
					v.className = `iit-graphic iit-graphic--${graphicClass[1]}`
				}
				const img = v.querySelector('img')
				if (img) {
					img.style = ''
				}
			})
		}
  }

  IIT.init()
}())
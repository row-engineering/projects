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
			document.body.classList.add('tech-hubs')

			this.switchMasthead()
			this.groupHubs()
			this.addNavigation()
			this.expandListeners()
		},

		switchMasthead() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.querySelector('.masthead').style.visibility = 'visible'
		},

		groupHubs() {
			const hubs = document.querySelectorAll('.post-content > h3')
			hubs.forEach((hub, idx) => {
				const city = hub
				const tagline = hub.nextElementSibling
				const image = tagline.nextElementSibling
				const link = city.querySelector('a')

				if (this.formattingPasses(city, tagline, image, link)) {
					const positionMarker = city.previousElementSibling
					const markup = `
						<div class="tech-hubs__hub" data-idx="${idx}">
							<button class="tech-hubs__hub-btn" data-path="${link.href}" data-idx="${idx}">
								<div class="tech-hubs__hub-wrapper">
									<div class="tech-hubs__hub-text">
										<h3 class="tech-hubs__hub-city">${city.innerText}</h3>
										<h4 class="tech-hubs__hub-tagline">${tagline.innerText}</h4>
									</div>
								</div>
								<div class="tech-hubs__hub-expand">Expand</div>
							</button>
							<div class="tech-hubs__hub-content"></div>
						</div>
					`
					positionMarker.insertAdjacentHTML('afterend', markup)

					// delete the duped city & tagline
					city.parentElement.removeChild(city)
					tagline.parentElement.removeChild(tagline)

					// move the image rather than recreating it, so we don't have to redo the lazy-loading
					const wrapper = document.querySelector(`.tech-hubs__hub[data-idx="${idx}"] .tech-hubs__hub-wrapper`)
					image.classList.add('tech-hubs__hub-image')
					wrapper.insertAdjacentElement('beforeend', image)
				}
			})
		},

		formattingPasses(city, tagline, image, link) {
			return city.tagName.toLowerCase() === 'h3'
				&& tagline.tagName.toLowerCase() === 'h4'
				&& image.querySelector('img')
				&& link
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

		expandListeners() {
			const hubBtns = document.querySelectorAll('.tech-hubs__hub-btn')
			hubBtns.forEach(btn => btn.addEventListener('click', (e) => this.toggleHub(e.currentTarget)))
		},

		toggleHub(btn) {
			const hub = btn.parentElement
			// if expanded, then collapse
			if (hub.classList.contains('expanded')) {
				hub.classList.remove('expanded')
			} else {
				// if already loaded, then simply expand
				if (hub.classList.contains('loaded')) {
					hub.classList.add('expanded')
				} else {
					// if not yet loaded, first fetch article, then expand
					this.openHub(btn)
				}
			}
		},

		openHub(btn) {
			const idx = btn.dataset.idx
			const path = btn.dataset.path

			if (path) {
				this.loadArticle(path, idx)
			}
		},

		loadArticle(url, idx) {
			const req = new XMLHttpRequest()
			req.addEventListener('load', () => this.processArticle(req, idx))
			req.open('GET', url)
			req.send()
		},

		processArticle(req, idx) {
			const div = document.createElement('div')
			div.innerHTML = req.responseText

			const content = div.querySelector('.post-content')
			if (content) {
				const targetEl = document.querySelector(`.tech-hubs__hub[data-idx="${idx}"] .tech-hubs__hub-content`)
				if (targetEl) {
					targetEl.appendChild(content)
					LazyLoad.observe()
					targetEl.parentElement.classList.add('loaded')
					targetEl.parentElement.classList.add('expanded')
				}
			}
		}
	}

	TechHubs.init()

}())
(function() {
	const TechHubs = {
		init() {
			document.body.classList.add('tech-hubs')

			this.switchMasthead()
			this.groupHubs()

			this.hubs = document.querySelectorAll('.tech-hubs__hub')

			this.addNavigation()
			this.expandListeners()
		},

		switchMasthead() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.querySelector('.masthead').style.visibility = 'visible'
		},

		groupHubs() {
			const cities = document.querySelectorAll('.post-content > h3')
			cities.forEach(city => {
				const tagline = city.nextElementSibling
				const image = tagline.nextElementSibling
				const link = city.querySelector('a')

				if (this.formattingPasses(city, tagline, image, link)) {
					const positionMarker = city.previousElementSibling
					const markup = `
						<div class="tech-hubs__hub" data-city="${city.innerText}" data-path="${link.href}">
							<button class="tech-hubs__hub-btn">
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
					const wrapper = document.querySelector(`.tech-hubs__hub[data-city="${city.innerText}"] .tech-hubs__hub-wrapper`)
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
				this.hubs.forEach(hub => {
					navHTML += `<li><button class="tech-hubs__nav-item mono" data-city="${hub.dataset.city}">${hub.dataset.city}</button></li>`
				})
				navHTML += '</ul></nav>'

				postContainer.insertAdjacentHTML('afterbegin', navHTML)
			}
		},

		expandListeners() {
			this.navBtns = document.querySelectorAll('.tech-hubs__nav-item')
			this.navBtns.forEach(btn => btn.addEventListener('click', (e) => this.goToHub(e.currentTarget)))

			const hubBtns = document.querySelectorAll('.tech-hubs__hub-btn')
			hubBtns.forEach(btn => btn.addEventListener('click', (e) => this.toggleHub(e.currentTarget.parentElement)))
		},

		goToHub(navBtn) {
			const city = navBtn.dataset.city
			const hub = document.querySelector(`.tech-hubs__hub[data-city="${city}"]`)
			if (hub) {
				this.toggleHub(hub, false)
				this.scrollToHub(hub)
			}
		},

		toggleHub(hub, potentialCollapse = true) {
			// if expanded, then collapse
			if (hub.classList.contains('expanded') && potentialCollapse) {
				hub.classList.remove('expanded')
			} else {
				// if already loaded, then simply expand
				if (hub.classList.contains('loaded')) {
					hub.classList.add('expanded')
				} else {
					// if not yet loaded, first fetch article, then expand
					this.openHub(hub)
				}
			}
		},

		openHub(hub) {
			const city = hub.dataset.city
			const path = hub.dataset.path

			if (path) {
				this.loadArticle(path, city)
			}
		},

		scrollToHub(hub) {
			const yOffset = hub.getBoundingClientRect().top + scrollY - 75 // adjust for sticky nav
			scrollTo(0, yOffset)
		},

		loadArticle(url, city) {
			const req = new XMLHttpRequest()
			req.addEventListener('load', () => this.processArticle(req, city))
			req.open('GET', url)
			req.send()
		},

		processArticle(req, city) {
			const div = document.createElement('div')
			div.innerHTML = req.responseText

			const content = div.querySelector('.post-content')
			if (content) {
				const targetEl = document.querySelector(`.tech-hubs__hub[data-city="${city}"] .tech-hubs__hub-content`)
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
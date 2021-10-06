(function() {
	const TechHubs = {
		init() {
			document.body.classList.add('tech-hubs')

			this.switchMasthead()
			this.groupHubs()

			this.hubs = document.querySelectorAll('.tech-hubs__hub')

			this.addNavigation()

			this.nav = document.querySelector('.tech-hubs__nav ul')
			this.activeNavItem = false

			this.expandListeners()
			this.activeHubListener()

			this.hashNavigate()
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
					const id = city.innerText.toLowerCase().replace(' ', '-').replace('í', 'i')
					const positionMarker = city.previousElementSibling
					const markup = `
						<div class="tech-hubs__hub" data-city="${city.innerText}" data-path="${link.href}" data-slug="${id}">
							<button class="tech-hubs__hub-btn">
								<div class="tech-hubs__hub-wrapper">
									<div class="tech-hubs__hub-text">
										<h3 class="tech-hubs__hub-city">${city.innerText}</h3>
										<h4 class="tech-hubs__hub-tagline">${tagline.innerText}</h4>
									</div>
								</div>
								<div class="tech-hubs__hub-expand"></div>
							</button>
							<div class="tech-hubs__hub-content">
								<div class="tech-hubs__hub-content__area"></div>
							</div>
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
					navHTML += `<li><button class="tech-hubs__nav-item mono" data-city="${hub.dataset.city}" data-slug="${hub.dataset.slug}">${hub.dataset.city}</button></li>`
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

		activeHubListener() {
			window.addEventListener('throttledscroll', () => this.setActiveNav(this.getActiveHub()))
		},

		getActiveHub() {
			let activeHub = false
			this.hubs.forEach(hub => {
				const rect = hub.getBoundingClientRect()
				if (rect.top < innerHeight/2 && rect.bottom > 0) {
					activeHub = hub.dataset.city
				}
			})
			return activeHub
		},

		setActiveNav(activeHub) {
			this.navBtns.forEach(btn => {
				if (btn.dataset.city === activeHub) {
					if (btn !== this.activeNavItem) {
						btn.classList.add('selected')
						if (this.nav.scrollWidth > window.innerWidth) {
							this.scrollNav(btn)
						}
						this.activeNavItem = btn
					}
				} else {
					btn.classList.remove('selected')
				}
			})
			// hack to force Safari to repaint a fixed element 🙄
			// https://newbedev.com/how-to-force-safari-to-repaint-position-fixed-elements-on-scroll
			this.nav.style.display = 'inline-flex'
			setTimeout(() => this.nav.style.display = 'flex', 0)
		},

		scrollNav(item) {
			const rect = item.getBoundingClientRect()
			if (rect.left > innerWidth * .75 || rect.left < 0) {
				const navScrollX = this.nav.scrollLeft + rect.left - (innerWidth * .5)
				this.nav.scrollTo(navScrollX, 0)
			}
		},

		loadArticle(url, city) {
			this.insertPlaceholder(city)

			const req = new XMLHttpRequest()
			req.addEventListener('load', () => this.processArticle(req, city))
			req.open('GET', url)
			req.send()
		},

		insertPlaceholder(city) {
			const targetEl = document.querySelector(`.tech-hubs__hub[data-city="${city}"] .tech-hubs__hub-content__area`)
			if (targetEl) {
				targetEl.innerHTML = `
					<h3>The big picture</h3>
					<p>Hypotheses agile development learning curve incubator A/B testing leverage social proof. Backing termsheet stealth. Ramen beta disruptive responsive web design scrum project series A financing android crowdsource long tail partnership technology hackathon infrastructure. Crowdfunding low hanging fruit A/B testing infographic buzz prototype value proposition twitter backing vesting period return on investment equity.</p>
					<p>Direct mailing product management sales funding supply chain equity scrum project niche market entrepreneur social media iteration facebook pivot. First mover advantage virality marketing release iPad research & development stock business model canvas. Technology traction angel investor scrum project twitter buyer creative startup business plan customer non-disclosure agreement marketing. Growth hacking founders ramen non-disclosure agreement iteration technology learning curve marketing infrastructure success.</p>
					<p>Paradigm shift business-to-consumer crowdfunding conversion twitter A/B testing buyer sales research & development accelerator partnership branding non-disclosure agreement. Stock pitch sales lean startup paradigm shift beta product management buzz agile development virality channels ecosystem. Long tail return on investment churn rate seed round market user experience launch party virality leverage channels iPhone learning curve holy grail. Partnership investor startup android network effects iPad.</p>
				`
				targetEl.parentElement.parentElement.classList.add('placeholder')
				targetEl.parentElement.parentElement.classList.add('expanded')
			}
		},

		processArticle(req, city) {
			const div = document.createElement('div')
			div.innerHTML = req.responseText

			let byline = div.querySelector('.post-subheader__byline')
			let hed = div.querySelector('.post-header__text__title')
			const content = div.querySelector('.post-content')
			if (content) {
				const targetEl = document.querySelector(`.tech-hubs__hub[data-city="${city}"] .tech-hubs__hub-content__area`)
				if (targetEl) {
					targetEl.innerHTML = ''
					targetEl.appendChild(content)
					this.styleStat(content)

					if (byline) {
						byline = byline.innerHTML.replace('By ', '')
						targetEl.insertAdjacentHTML('beforeend', `<div class="tech-hubs__hub-content__byline">${byline}</div>`)
					}

					if (hed) {
						hed = hed.innerHTML
						const id = targetEl.parentElement.parentElement.dataset.slug
						targetEl.insertAdjacentHTML('afterend', `<div class="tech-hubs__hub-content__share">${this.shareTools(id, hed)}</div>`)
					}

					if (window.LazyLoad) {
						LazyLoad.observe()
					} else {
						const interval = setInterval(() => {
							if (window.LazyLoad) {
								LazyLoad.observe()
								clearInterval(interval)
							}
						}, 300)
					}

					targetEl.parentElement.parentElement.classList.remove('placeholder')
					targetEl.parentElement.parentElement.classList.add('loaded')
				}
			}
		},

		styleStat(postContent) {
			const bigStat = postContent.querySelector('h3:nth-of-type(2)')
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
		},

		shareTools(hubId, hubHed) {
			const shareBtns = document.querySelector('.sharing-btns')
			const lpHed = document.querySelector('.post-header__text__title')

			let shareHTML = ''
			if (shareBtns && lpHed) {
				const regex = new RegExp(`${window.location.pathname}|${encodeURIComponent(window.location.pathname)}`, 'g')
				const shareHed = encodeURIComponent(`${lpHed.innerHTML}: ${hubHed}`)
			
				shareHTML = shareBtns.outerHTML
				shareHTML = shareHTML.replace(regex, `${window.location.pathname}${encodeURIComponent('#')}${hubId}`)
				shareHTML = shareHTML.replace(encodeURIComponent(lpHed.innerHTML), shareHed)
			}
			
			return shareHTML
		},

		hashNavigate() {
			if (location.hash) {
				const hash = location.hash.replace('#', '')
				const hubBtn = document.querySelector(`.tech-hubs__nav-item[data-slug="${hash}"]`)
				if (hubBtn) {
					this.goToHub(hubBtn)
				}
			}
		}
	}

	TechHubs.init()

}())
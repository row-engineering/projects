(function() {

	const GWArticle = {
		config: {
			group: '',
			collections: {
				'case-studies': {
					'key': 'gig-worker-case-studies',
					'title': 'Case Studies',
					'stories': []
				},
				'data-viz': {
					'key': 'gig-worker-data-viz',
					'title': 'Data Viz',
					'stories': []
				}
			},
		},

		getStoryGroups() {
			for (const group in this.config.collections) {
				const feed = `/feed/collection/${this.config.collections[group].key}/json`
				const req = new XMLHttpRequest()
				req.addEventListener('load', () => this.getStoryGroup(req, group))
				req.open('GET', feed)
				req.send()
			}
		},

		getStoryGroup(req, groupName) {
			const response = JSON.parse(req.responseText)
			const stories = response.items
			if (stories) {
				stories.forEach(story => {
					if (story.id) {
						if (story.link === location.pathname) {
							this.config.group = groupName
						}
						this.config.collections[groupName].stories.push(story)
					}
				})
			}

			this.checkIfDone(groupName)
		},

		checkIfDone(groupName) {
			// if this is the last group, then we can go ahead with building the rest of the page elements
			const groups = Object.keys(this.config.collections)
			if (groupName === groups[groups.length - 1]) {
				this.init()
			}
		},

		init() {
			document.body.className += ` gig-workers gig-workers--${this.group}`

			this.addNavigation()
			this.addTableOfContents()
			this.addSeriesExplainer()
			this.addCustomStyles()
			this.addEventListeners()
		},

		addNavigation() {
			const siteMenu = document.getElementById('hamburger-menu')
			if (siteMenu) {
				const stickyNav = `
					<div class="gig-workers__nav">
						<a class="gig-workers__nav-landing mono" href="/2021/beyond-silicon-valley/">Gig Workers</a>
						<button class="gig-workers__nav-open" aria-label="Open Gig Workers Table of Contents">
							<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve"><g>
								<path d="M511.267,197.258c-1.764-5.431-6.457-9.389-12.107-10.209l-158.723-23.065L269.452,20.157    c-2.526-5.12-7.741-8.361-13.45-8.361c-5.71,0-10.924,3.241-13.451,8.361l-70.988,143.827l-158.72,23.065    c-5.649,0.82-10.344,4.778-12.108,10.208c-1.765,5.431-0.293,11.392,3.796,15.377l114.848,111.954L92.271,482.671    c-0.966,5.628,1.348,11.314,5.967,14.671c2.613,1.898,5.708,2.864,8.818,2.864c2.388,0,4.784-0.569,6.978-1.723l141.967-74.638    l141.961,74.637c5.055,2.657,11.178,2.215,15.797-1.141c4.619-3.356,6.934-9.044,5.969-14.672l-27.117-158.081l114.861-111.955    C511.56,208.649,513.033,202.688,511.267,197.258z"/>
							</g></svg>
						</button>
					</div>
				`
				const slideoutNav = `
					<nav class="gig-workers__nav-menu">
						<button class="gig-workers__nav-close" aria-label="Close Gig Workers Table of Contents">
							<svg><use xlink:href="#X"></use></svg>
						</button>
						${this.getTableOfContents()}
					</nav>
				`
				siteMenu.insertAdjacentHTML('afterend', stickyNav + slideoutNav)
			}
		},

		addTableOfContents() {
			const placement = document.querySelector('.placement[data-position="1"]')
			if (placement) {
				if (placement.querySelector('#most-popular')) {
					this.insertInlineTOC()
				} else {
					let count = 0
					const interval = setInterval(() => {
						if (placement.querySelector('#most-popular') || count > 5) {
							this.insertInlineTOC()
							clearInterval(interval)
						} else {
							count++
						}
					}, 150)
				}
			}
		},

		insertInlineTOC() {
			const placement = document.querySelector('.placement[data-position="1"]')
			placement.innerHTML = `
				<div class="gig-workers__inline-nav">
					${this.getTableOfContents()}
				</div>
			`
			placement.id = 'gig-workers-toc'
			placement.style.display = 'block'
		},

		getTableOfContents() {
			let tocHTML = ''
			let tocSections = {}

			for (const group in this.config.collections) {
				const currentClass = group === this.config.group ? 'current' : ''

				tocSections[group] = `
					<li>
						<div class="gig-workers__toc-title">${this.config.collections[group].title}</div>
						<ul class="gig-workers__toc-group ${currentClass}">
					`
				this.config.collections[group].stories.forEach(story => {
					const selectedClass = location.pathname === link ? 'selected' : ''

					tocSections[group] += `<li><a class="gig-workers__toc-item ${selectedClass} mono" href="${story.link}">${story.title}</a></li>`
				})
				tocSections[group] += '</ul></li>'

				if (group === this.config.group) {
					tocHTML = tocSections[group] + tocHTML
				} else {
					tocHTML = tocHTML + tocSections[group]
				}
			}

			return `
				<div class="gig-workers__toc">
					<div class="gig-workers__toc-header">Table of Contents</div>
					<ul>
						<li><a class="gig-workers__toc-item mono" href="/2021/beyond-silicon-valley/">Landing Page</a></li>
						${tocHTML}
					</ul>
				</div>
			`
		},

		addSeriesExplainer() {
			const seriesExplainer = `
				<div class="gig-workers__explainer">
					<div class="gig-workers__explainer-wrapper">
						<a href="/2021/beyond-silicon-valley/">
							<svg class="gig-workers__explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
							<h3>
								<span>More from this series</span>
								This series covers gig workers lorem ipsum dolor etc etc etc consecteur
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

		addCustomStyles() {
		},

		addEventListeners() {
			const navOpen = document.querySelector('.gig-workers__nav-open')
			if (navOpen) {
				navOpen.addEventListener('click', () => document.body.classList.add('gig-nav-open'))
			}

			const navClose = document.querySelector('.gig-workers__nav-close')
			if (navClose) {
				navClose.addEventListener('click', () => document.body.classList.remove('gig-nav-open'))
			}

			const navBG = document.querySelector('.nav__background')
			if (navBG) {
				navBG.addEventListener('click', () => document.body.classList.remove('gig-nav-open'))
			}
		}
	}

	GWArticle.getStoryGroups()

}())
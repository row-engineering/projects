(function() {

	const GWArticle = {
		config: {
			group: '',
			collections: {
				'case-studies': {
					'key': 'sri-lanka-to-south-korea-what-its-like-to-be-a-gig-worker',
					'title': 'Profiles',
					'stories': [],
					'fetched': false
				},
				'data-viz': {
					'key': 'global-gig-work-a-deep-data-dive',
					'title': 'In Numbers',
					'stories': [],
					'fetched': false
				}
			},
		},

		init() {
			window._skip_balance_text = true

			document.body.classList.add('gig-workers')

			if (window.gwGroup) {
				this.setCurrentGroup()
	 		} else {
				window.addEventListener('DOMContentLoaded', () => this.setCurrentGroup())
			}

			this.getStoryGroups()
		},

		setCurrentGroup() {
			console.log(window.gwGroup)
			if (window.gwGroup) {
				this.config.group = window.gwGroup
				document.body.classList.add(`gig-workers--${this.config.group}`)
				this.addCustomStyles()
			}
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
						if (story.link.indexOf(location.pathname) > -1) {
							this.config.group = groupName
						}
						this.config.collections[groupName].stories.push(story)
					}
				})
			}
			this.config.collections[groupName].fetched = true

			this.proceedIfDone()
		},

		proceedIfDone() {
			let allDone = true
			for (const group in this.config.collections) {
				if (!this.config.collections[group].fetched) {
					allDone = false
				}
			}

			if (allDone) {
				this.proceed()
			}
		},

		proceed() {
			this.addNavigation()
			this.addTableOfContents()
			this.addSeriesExplainer()
			this.addFooterRecirc()
			this.addEventListeners()
		},

		addNavigation() {
			const siteMenu = document.getElementById('hamburger-menu')
			if (siteMenu) {
				const nav = `
					<div class="gig-workers__nav">
						<div class="gig-workers__nav-header">
							<div class="gig-workers__nav-header__wrapper">
								<button class="gig-workers__nav-toggle meta" aria-label="Toggle Table of Contents">
									The Global Gig Workers
									<svg><use xlink:href='#chevron'></use></svg>
								</button>
								<button class="gig-workers__nav-close" aria-label="Close Table of Contents">
									<svg><use xlink:href="#X"></use></svg>
								</button>
							</div>
						</div>
						<div class="gig-workers__nav-menu">
							${this.getTableOfContents()}
						</div>
					</div>
				`
				siteMenu.insertAdjacentHTML('afterend', nav)
			}
		},

		addTableOfContents() {
			const placement = this.findTOCPlacement()
			if (placement) {
				const inlineTOC = `
					<div class="gig-workers__inline-nav">
						${this.getTableOfContents()}
					</div>
				`
				placement.insertAdjacentHTML('afterend', inlineTOC)
			}
		},

		findTOCPlacement() {
			let consecInlineEls = []
			let placement = false

			const blocks = document.querySelectorAll('.post-content > *')
			for (let i = 0, l = blocks.length; i < l; i++) {
				const block = blocks[i]
				if (block.tagName === 'P' || block.tagName === 'HR' || block.className === 'chapter_break' || block.classList.contains('placement') || block.className.indexOf('--inline') > -1) {
					consecInlineEls.push(block)
					if (consecInlineEls.length >= 5) {
						placement = consecInlineEls[0]
						break;
					}
				} else {
					consecInlineEls = []
				}
			}
			
			return placement
		},

		getTableOfContents() {
			let tocHTML = ''
			let tocSections = {}
			for (const group in this.config.collections) {
				const currentClass = group === this.config.group ? 'current' : ''

				tocSections[group] = `
					<li>
						<div class="gig-workers__toc-heading meta">${this.config.collections[group].title}</div>
						<ul class="gig-workers__toc-group ${currentClass}">
					`
				this.config.collections[group].stories.forEach(story => {
					const selectedClass = story.link.indexOf(location.pathname) > -1 ? 'selected' : ''
					const title = (group === 'case-studies' ? `<span>${story.metadata.country.label}: </span>` : '') + story.title

					tocSections[group] += `<li class="gig-workers__toc-item ${selectedClass}"><a href="${story.link}">${title}</a></li>`
				})
				tocSections[group] += '</ul></li>'

				if (group === this.config.group) {
					tocHTML = tocSections[group] + tocHTML
				} else {
					tocHTML = tocHTML + tocSections[group]
				}
			}

			const isLeadArticle = location.pathname === '/2021/gig-workers-around-the-world-are-finally-organizing/'
			return `
				<div class="gig-workers__toc">
					<h5 class="gig-workers__toc-title meta">In this project</h5>
					<ul>
						<li class="gig-workers__toc-item ${isLeadArticle ? 'selected' : ''}"><a href="/2021/gig-workers-around-the-world-are-finally-organizing/">
							<span>Feature:</span> How gig workers are fighting back
						</a></li>
						${tocHTML}
					</ul>
				</div>
			`
		},

		addSeriesExplainer() {
			const seriesExplainer = `
				<div class="gig-workers__explainer">
					<div class="gig-workers__explainer-wrapper">
						<a href="/2021/the-global-gig-workers/">
							<svg class="gig-workers__explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
							<h3>
								<span>The Global Gig Workers</span>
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

		addCustomStyles() {
			if (this.config.group === 'case-studies') {
				this.modifyHeader()
				this.modifyByline()
			} else if (this.config.group === 'data-viz') {
				this.responsiveImgs()
				this.addBackToTopBtns()
				this.addBackToTopListeners()
			}
		},

		modifyHeader() {
			// use square crops in header image
			const headerImg = document.querySelector('.post-header__image')
			if (headerImg) {
				const modifiedImg = this.updateHeaderImg(headerImg)
				headerImg.outerHTML = modifiedImg
			}

			// adjust hed
			const hed = document.querySelector('.post-header__text__title')
			if (hed) {
				hed.classList.add(`post-header__text__title--${hed.innerText.length < 5 ? 'lg' : hed.innerText.length < 12 ? 'md' : 'sm'}`)
				hed.innerHTML = `<span>${hed.innerHTML}</span>`
			}
		},

		modifyByline: function(){
			const el = document.querySelector('div.post-subheader__byline') || false
			if (el) {
				el.innerHTML = el.innerHTML.replace('By ', 'As told to ')
			}
		},

		updateHeaderImg: function(figure) {
			const img = figure.querySelector('img')
			const source = figure.querySelector('source')

			if (img && source) {
				const loaded = !!source.srcset

				// srcset
				const srcset = loaded ? source.srcset : source.dataset.srcset
				const imgUrl = srcset.match(/([\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}.(jpg|jpeg|png)\s[\d]+w/)
				let newSrcset = srcset
				if (imgUrl) {
					const path = imgUrl[1]
					const ext = imgUrl[2]
					newSrcset = `
						${path}-900x900.${ext} 900w,
						${path}-640x640.${ext} 640w,
						${path}-320x320.${ext} 320w,
						${path}-160x160.${ext} 160w
					`
				}
				if (loaded) {
					figure.classList.remove('unloaded')
					figure.classList.remove('preload')
					img.srcset = newSrcset
				} else {
					img.dataset.srcset = newSrcset
				}

				// sizes
				img.sizes = '(min-width: 1440px) 720px, (min-width: 768px) 50vw, 100vw'

				// remove the <picture> element
				figure = `
					<figure class="${figure.className}" style="display: block;">
						<div class="image__container">
							<div class="image__wrapper">
								${img.outerHTML}
							</div>
						</div>
					</figure>
				`
			} else {
				figure = figure.outerHTML
			}

			return figure
		},

		responsiveImgs() {
			const responsiveImg = document.querySelector('.investors-mobile img') || false
			if (responsiveImg) {
				let isMobile = window.matchMedia('(max-width: 500px)').matches
				this.switchInvestorsImg(responsiveImg, isMobile)

				window.addEventListener('resize', () => {
					const isMobileNow = window.matchMedia('(max-width: 500px)').matches
					if (!isMobile && isMobileNow || isMobile && !isMobileNow) {
						isMobile = isMobileNow
						this.switchInvestorsImg(responsiveImg, isMobile)
					}
				})

			}
		},

		switchInvestorsImg( img, isMobile ) {
			if (img.src) {
				img.removeAttribute('size')
				img.removeAttribute('srcset')
				if (isMobile) {
					img.src = 'https://restofworld.org/wp-content/uploads/2021/09/mithani-gig-workers-investors-mobile-746x1024.jpg'
				} else {
					img.src = 'https://restofworld.org/wp-content/uploads/2021/09/mithani-gig-workers-investors-1600x859.jpg'
				}
				if (img.dataset.src) {
					if (isMobile) {
						img.dataset.src = 'https://restofworld.org/wp-content/uploads/2021/09/mithani-gig-workers-investors-mobile-746x1024.jpg'
					} else {
						img.dataset.src = 'https://restofworld.org/wp-content/uploads/2021/09/mithani-gig-workers-investors-1600x859.jpg'
					}
				}
			}
		},

		addBackToTopBtns() {
			const embeds = document.querySelectorAll('.embed.back-to-top')
			embeds.forEach(embed => {
				embed.insertAdjacentHTML('beforeend', '<button class="embed__scrollup" aria-label="scroll to top of embed">↑</button>')
			})
		},

		addBackToTopListeners() {
			const backToTopBtns = document.querySelectorAll('.embed__scrollup')
			backToTopBtns.forEach(btn => btn.addEventListener('click', (e) => {
				const embed = e.currentTarget.parentElement
				const offset = embed.getBoundingClientRect().top
				window.scrollTo(0, scrollY + offset - 80)
			}))
		},

		addFooterRecirc() {
			const footer = document.getElementById('bottom-article-recirc')
			if (footer) {
				let storiesHTML = ''
				const group = this.config.collections[this.config.group] ? this.config.group : 'data-viz'
				const stories = this.config.collections[group].stories
				stories.forEach(story => {
					if (story.link.indexOf(location.pathname) < 0) {
						const title = (group === 'case-studies' ? `<span>${story.metadata.country.label}: </span>` : '') + story.title
						storiesHTML += `<li class="gig-workers__recirc-story"><a href="${story.link}">${title}</a></li>`
					}
				})

				const recircHTML = `
					<section class="gig-workers__recirc">
						<h3 class="gig-workers__recirc-header">
							More from this series
						</h3>
						<ul class="gig-workers__recirc-stories">
							${storiesHTML}
						</ul>
					</section>
				`
				footer.insertAdjacentHTML('afterend', recircHTML)
			}
		},

		addEventListeners() {
			const navToggle = document.querySelector('.gig-workers__nav-toggle')
			if (navToggle) {
				navToggle.addEventListener('click', () => document.body.classList.toggle('gig-nav-open'))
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

	GWArticle.init()

}())
import config from './config'

(function() {
	const FordFoundation = {
		init() {
			this.header      = document.querySelector('.archive-header')
			this.articleList = document.querySelector('.articles')
			this.dividers    = document.getElementsByClassName('grant-divider')
			this.nav				 = null
			this.navLinks		 = null

			this.grants      = config.grants

			this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

			if (!this.articleList) return

			document.body.classList.add('series-ford')

			this.setupHeader()
			this.setupNav()
			this.loadAllArticles()
		},

		/************************ HEADER ************************/

		setupHeader() {
			if (!this.header) return

			this.insertHeaderImgs()
			this.modifyHeaderTitle()
			this.moveSubheader()
			this.initLoopingImgs()

			this.header.classList.add('unhide')
		},

		insertHeaderImgs() {
			const headerImgs = config.header.images
			if (headerImgs) {
				let imgsHTML = ''
				headerImgs.forEach(img => {
					const src = img.src
					const alt = img.alt || ''
					imgsHTML += `
						<picture>
							<source media="(orientation: portrait)" srcset="${src.replace('2800x1575', '1200x2133')} 1200w, ${src.replace('2800x1575', '600x1066')} 600w">
							<source media="(orientation: landscape)" srcset="${src} 2800w, ${src.replace('2800x1575', '1600x900')} 1600w, ${src.replace('2800x1575', '768x432')} 768w">
							<img alt="${alt}" src="${src.replace('2800x1575', '768x432')}" sizes="(min-width: 1360px) 1360px, 100vw">
						</picture>
					`
				})

				const headerImgsHTML = `
					<figure class="archive-header__image image">
						<div class="image__container">
							<div class="image__wrapper">${imgsHTML}</div>
						</div>
					</figure>
				`
				this.header.insertAdjacentHTML('afterbegin', headerImgsHTML)
			}
		},

		modifyHeaderTitle() {
			const headerTitle = this.header.querySelector('.archive-header__title')
			if (headerTitle) {
				const xSVG = '<svg viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg"><path d="m0.42589,0.13362a0.32587,0.32587 0 0 0 -0.19347,0.56004l11.82193,11.83211l-11.82193,11.82193a0.32763,0.32763 0 1 0 0.4684,0.45821l11.82193,-11.82193l11.82193,11.82193a0.32763,0.32763 0 0 0 0.4684,-0.45821l-11.82193,-11.82193l11.82193,-11.83211a0.32587,0.32587 0 0 0 -0.24438,-0.56004a0.32587,0.32587 0 0 0 -0.22402,0.10183l-11.82193,11.82193l-11.82193,-11.82193a0.32587,0.32587 0 0 0 -0.27493,-0.10183z"/></svg>'
				headerTitle.innerHTML = headerTitle.innerHTML.replace('x', xSVG)
			}
		},

		moveSubheader() {
			const subheader = document.body.querySelector('.archive-content__desc')
			if (subheader) {
				subheader.innerHTML = subheader.innerHTML.replace(':', ':<br/>')
				this.header.appendChild(subheader)
			}
		},

		initLoopingImgs() {
			this.headerImgs = this.header.querySelectorAll('.archive-header__image picture')

			this.headerImgIdx = 0
			this.headerImgs[0].classList.add('current')

			if (this.headerImgs.length < 2 || this.reducedMotion) return

			this.headerImgTimer = null

			const headerObserver = new IntersectionObserver(entries => {
				const isVisible = entries[0].isIntersecting
				isVisible ? this.startHeaderLoop() : this.stopHeaderLoop()
			})
			headerObserver.observe(this.header)

			document.addEventListener('visibilitychange', () => {
				document.visibilityState === 'visible' ? this.startHeaderLoop() : this.stopHeaderLoop()
			});
		},

		startHeaderLoop() {
			if (this.headerImgTimer) return
			this.headerImgTimer = setInterval(() => this.showNextHeaderImg(), 1500)
		},

		stopHeaderLoop() {
			clearInterval(this.headerImgTimer)
			this.headerImgTimer = null
		},

		showNextHeaderImg() {
			let nextIndex = this.headerImgIdx + 1
			if (nextIndex === this.headerImgs.length) {
				nextIndex = 0
			}

			const currentPicture = this.headerImgs[this.headerImgIdx]
			const nextPicture = this.headerImgs[nextIndex]

			const previousPicture = this.header.querySelector('.archive-header__image picture.previous')
			if (previousPicture) {
				previousPicture.classList.remove('previous')
			}

			// the current image stays visible underneath while the next one fades in on top of it
			currentPicture.classList.remove('current')
			currentPicture.classList.add('previous')
			nextPicture.classList.add('current')

			this.headerImgIdx = nextIndex
		},

		/************************ NAVIGATION ************************/

		setupNav() {
			this.insertNav()

			this.nav      = this.articleList.previousElementSibling
			this.navLinks = this.nav.querySelectorAll('.grant-nav__link')

			this.observeNavHeight()
			this.observeCurrentSection()
		},

		insertNav() {
			const navHTML = `
				<span class="grant-nav__title meta">View our coverage throughout the years</span>
				<nav class="grant-nav">
					<ul class="grant-nav__list">
						${Object.values(this.grants).map(grant => `
							<li class="grant-nav__item">
								<a href="#${this.nameToID(grant.title)}" class="grant-nav__link">
									${grant.title}
								</a>
							</li>
						`).join('')}
					</ul>
				</nav>
			`
			this.articleList.insertAdjacentHTML('beforebegin', navHTML)
		},

		observeNavHeight() {
			// store the nav's height to add as a scroll-margin-top to grant dividers
			// subtract 1px for the nav's top border
			const navHeightWatcher = new ResizeObserver(() => {
				document.documentElement.style.setProperty('--grant-nav-height', `${this.nav.offsetHeight -1}px`)
			})
			navHeightWatcher.observe(this.nav)
		},

		observeCurrentSection() {
			window.addEventListener('debouncedscroll', () => this.updateCurrentNavLink(), { passive: true })
			this.updateCurrentNavLink()
		},

		updateCurrentNavLink() {
			const navBottom = this.nav.getBoundingClientRect().bottom

			let currentDivider = null
			Array.from(this.dividers).forEach(divider => {
				// (+1px for rounding)
				if (divider.getBoundingClientRect().top <= navBottom + 1) {
					currentDivider = divider
				}
			})

			this.navLinks.forEach(link => {
				const isCurrent = currentDivider !== null && link.getAttribute('href') === `#${currentDivider.id}`

				link.classList.toggle('grant-nav__link--current', isCurrent)
				if (isCurrent) {
					link.setAttribute('aria-current', 'true')
				} else {
					link.removeAttribute('aria-current')
				}
			})
		},

		setInitialNav() {
			this.updateCurrentNavLink()

			// if the page was opened with a link to a section, jump to it now that it exists
			const linkedSection = location.hash ? document.getElementById(location.hash.slice(1)) : null
			if (linkedSection) {
				linkedSection.scrollIntoView()
			}
		},

		/************************ ARTICLES ************************/

		loadAllArticles() {
			const articlesURL = this.getArticlesURL()

			const nextPageLink = document.querySelector('.nav-links .nav-previous a')
			let nextPageURL = null
			if (nextPageLink) {
				nextPageURL = nextPageLink.href
				nextPageLink.removeAttribute('href')
			}

			fetch(articlesURL)
				.then(response => {
					if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
					return response.text()
				})
				.then(html => {
					this.insertAllArticles(html)
					this.setInitialNav()
					this.removePagination()
				})
				.catch(error => {
					console.error('Could not load all-articles.html:', error)
					if (nextPageLink) {
						nextPageLink.href = nextPageURL
					}
				})
		},

		getArticlesURL() {
			const thisScript = document.currentScript
			const articlesURL = new URL('all-articles.html', thisScript.src)
			articlesURL.search = new URL(thisScript.src).search // reuse the script's cache-busting param
			return articlesURL
		},

		insertAllArticles(html) {
			const articles = this.parseArticleList(html)
			this.insertGrantDividers(articles)
			this.replaceArticleList(articles)
		},

		parseArticleList(html) {
			const doc = new DOMParser().parseFromString(html, 'text/html')
			const articleList = doc.querySelector('.articles')
			if (!articleList) throw new Error('no .articles element in all-articles.html')

			return articleList
		},

		replaceArticleList(fullArticleList) {
			this.articleList.replaceWith(fullArticleList)
			this.articleList = fullArticleList
		},

		removePagination() {
			const pagination = document.querySelector('.posts-navigation')
			if (pagination) {
				pagination.remove()
			}
		},

		/************************ GRANT DIVIDERS ************************/

		insertGrantDividers(articleList) {
			const grantsWithDividers = new Set()

			// articles are newest first, so the first article found for each grant gets that grant's divider
			articleList.querySelectorAll('article').forEach(article => {
				const publishDate = this.getPublishDate(article)
				if (!publishDate) return

				const grant = this.findMatchingGrant(publishDate)
				if (!grant || grantsWithDividers.has(grant)) return

				this.insertGrantDivider(grant, article)
				grantsWithDividers.add(grant)
			})
		},

		getPublishDate(article) {
			const time = article.querySelector('time[datetime]')
			if (!time) return null

			// return the date as 'YYYY-MM-DD'
			return time.getAttribute('datetime').slice(0, 10)
		},

		findMatchingGrant(publishDate) {
			for (const startDate in this.grants) {
				if (publishDate >= startDate) return this.grants[startDate]
			}
			return null
		},

		insertGrantDivider(grant, article) {
			// suppress bottom border on previous article
			const previous = article.previousElementSibling
			if (previous && previous.classList.contains('article')) {
				previous.classList.add('borderless')
			}

			const headerHTML = `
				<div class="grant-divider" id="${this.nameToID(grant.title)}">
					<div class="grant-divider__text">
						<span class="grant-divider__text-years meta">${grant.years}</span>
						<h2 class="grant-divider__text-title">${grant.title}</h2>
					</div>
					${this.getGrantImageHTML(grant.image)}
				</div>
			`
			article.insertAdjacentHTML('beforebegin', headerHTML)
		},

		getGrantImageHTML(image) {
			if (!image || !image.src) return ''

			const src = image.src
			const alt = image.alt || ''

			return `
				<figure class="grant-divider__image image">
					<div class="image__container">
						<div class="image__wrapper">
							<picture>
								<source media="(orientation: portrait) and (max-width: 639px)" srcset="${src.replace('2800x1575', '900x900')} 900w, ${src.replace('2800x1575', '600x600')} 600w">
								<source media="(orientation: landscape), (min-width: 640px)" srcset="${src} 2800w, ${src.replace('2800x1575', '1600x900')} 1600w, ${src.replace('2800x1575', '768x432')} 768w">
								<img alt="${alt}" src="${src.replace('2800x1575', '768x432')}" sizes="(min-width: 840px) 800px, calc(100vw - 40px)" loading="lazy">
							</picture>
						</div>
					</div>
				</figure>
			`
		},

		nameToID(grantName) {
			return grantName.replace(/\s+/g, '-').toLowerCase()
		}
	}

	FordFoundation.init()
}())

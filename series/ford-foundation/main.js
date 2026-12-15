import config from './config'
import gsap from '../../vendor/gsap/minified/gsap.min'
import SplitText from '../../vendor/gsap/minified/SplitText.min'
import ScrambleText from '../../vendor/gsap/minified/ScrambleTextPlugin.min'

(function() {
	const FordFoundation = {
		init() {
			this.header      = document.querySelector('.archive-header')
			this.articleList = document.querySelector('.articles')
			this.seriesIntro = document.querySelector('.archive-content__series-content')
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

			this.addHeaderImgs()
			this.modifyHeaderTitle()
			this.moveSubheader()

			this.header.classList.add('unhide')

			this.initHeaderAnimation()
		},

		addHeaderImgs() {
			const headerImgs = config.header.images
			if (headerImgs) {
				const imgsHTML = this.getImgCarouselHTML(headerImgs, '(min-width: 1360px) 1360px, 100vw')
				const headerImgsHTML = `
					<figure class="archive-header__image image-carousel image">
						<div class="image__container">
							<div class="image__wrapper">${imgsHTML}</div>
						</div>
					</figure>
				`
				this.header.insertAdjacentHTML('afterbegin', headerImgsHTML)

				const headerCarousel = this.header.querySelector('.archive-header__image')
				this.initLoopingImgs(headerCarousel)
			}
		},

		modifyHeaderTitle() {
			const headerTitle = this.header.querySelector('.archive-header__title')
			if (headerTitle) {
				const xSVG = '<svg viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg"><path d="m0.42589,0.13362a0.32587,0.32587 0 0 0 -0.19347,0.56004l11.82193,11.83211l-11.82193,11.82193a0.32763,0.32763 0 1 0 0.4684,0.45821l11.82193,-11.82193l11.82193,11.82193a0.32763,0.32763 0 0 0 0.4684,-0.45821l-11.82193,-11.82193l11.82193,-11.83211a0.32587,0.32587 0 0 0 -0.24438,-0.56004a0.32587,0.32587 0 0 0 -0.22402,0.10183l-11.82193,11.82193l-11.82193,-11.82193a0.32587,0.32587 0 0 0 -0.27493,-0.10183z"/></svg>'
				headerTitle.innerHTML = headerTitle.innerHTML.replace('x', xSVG)
			}
		},

		initHeaderAnimation() {
			if (this.reducedMotion) return

			const title = this.header.querySelector('.archive-header__title span')
			const xIcon = title ? title.querySelector('svg') : null
			if (!title || !xIcon) return

			gsap.registerPlugin(SplitText, ScrambleText)

			// "Labor" and "Tech" decode from 0s and 1s while the X spins in between them, all at once
			const titleWords = SplitText.create(title, { type: 'words' })
			const words = titleWords.words

			const timeline = gsap.timeline({
				paused: true,
				onComplete: () => titleWords.revert()
			})

			timeline
				// fade in over .5s
				.from(words, { autoAlpha: 0, duration: .5 }, 0)
				// after fading in, the title appears as 0s and 1s that resolve back into the original words
				.to(words, {
					duration: 1.5,	// total length of the effect
					scrambleText: { text: '{original}', chars: '01', revealDelay: 1, speed: 2 }	// shuffle for 1.2s, at twice the default speed, then reveal the letters
				}, 0)

				// the X spins into place
				.from(xIcon, { scale: 0, rotation: -270, duration: 1, ease: 'back.out(1.7)' }, 1)

			// play once the header is on screen and the web font has loaded, so the letters are measured correctly
			const observer = new IntersectionObserver(entries => {
				if (entries[0].isIntersecting) {
					document.fonts.ready.then(() => timeline.play())
					observer.disconnect()
				}
			})
			observer.observe(this.header)
		},

		moveSubheader() {
			const subheader = document.body.querySelector('.archive-content__desc')
			if (subheader) {
				subheader.innerHTML = subheader.innerHTML.replace(':', ':<br/>')
				this.header.appendChild(subheader)
			}
		},


		/************************ NAVIGATION ************************/

		setupNav() {
			this.insertNav()

			this.nav       = document.querySelector('.grant-nav')
			this.navBar    = this.nav.querySelector('.grant-nav__bar')
			this.navToggle = this.nav.querySelector('.grant-nav__toggle')
			this.navLabel  = this.nav.querySelector('.grant-nav__toggle-label')
			this.navLinks  = this.nav.querySelectorAll('.grant-nav__link')

			this.observeNavHeight()
			this.observeScrollPosition()
			this.addNavListeners()
		},

		insertNav() {
			const grants = Object.values(this.grants)

			const navHTML = `
				<div class="grant-nav">
					<div class="grant-nav__bar">
						<div class="grant-nav__bar-wrapper">
							<button class="grant-nav__toggle meta" aria-expanded="false" aria-controls="grant-nav-menu">
								<span class="grant-nav__toggle-label">${this.getNavLabelHTML(grants[0])}</span>
								<svg class="grant-nav__toggle-icon" aria-hidden="true"><use xlink:href="#chevron"></use></svg>
							</button>
						</div>
					</div>
					<nav class="grant-nav__menu meta" id="grant-nav-menu" aria-label="Navigate between grants">
						<ul class="grant-nav__list">
							${grants.map(grant => `
								<li class="grant-nav__item">
									<a href="#${this.nameToID(grant.title)}" class="grant-nav__link">
										${this.getNavLabelHTML(grant)}
									</a>
								</li>
							`).join('')}
						</ul>
					</nav>
				</div>
			`

			const siteMenu = document.getElementById('hamburger-menu')
			if (siteMenu) {
				siteMenu.insertAdjacentHTML('afterend', navHTML)
			} else {
				document.body.insertAdjacentHTML('afterbegin', navHTML)
			}
		},

		getNavLabelHTML(grant) {
			const yearsHTML = grant.years.split('-')
				.map(y => { return `<span>${y}</span>` })
				.join('<span class="grant-nav__link-years-dash">-</span>')

			return `
				<span class="grant-nav__link-years">${yearsHTML}</span>
				<span class="grant-nav__link-title">${grant.title}</span>
			`
		},

		observeNavHeight() {
			// store the nav bar's height to add as a scroll-margin-top to grant dividers
			const navHeightWatcher = new ResizeObserver(() => {
				document.documentElement.style.setProperty('--grant-nav-height', `${this.navBar.offsetHeight}px`)
			})
			navHeightWatcher.observe(this.navBar)
		},

		observeScrollPosition() {
			window.addEventListener('throttledscroll', () => {
				this.showOrHideNav()
				this.updateCurrentNavLink()
			})

			this.showOrHideNav()
			this.updateCurrentNavLink()
		},

		showOrHideNav() {
			const hasScrolledPastIntro = this.seriesIntro.getBoundingClientRect().bottom < 0
			document.body.classList.toggle('show-nav', hasScrolledPastIntro)

			if (!hasScrolledPastIntro) {
				this.closeNavMenu()
			}
		},

		updateCurrentNavLink() {
			if (!this.nav) return

			// a section becomes current once its divider reaches the bottom of the nav bar at the top of the screen
			const navBottom = this.navBar.offsetHeight

			let currentDivider = null
			Array.from(this.dividers).forEach(divider => {
				// (+1px for rounding)
				if (divider.getBoundingClientRect().top <= navBottom + 1) {
					currentDivider = divider
				}
			})

			let currentLink = null
			this.navLinks.forEach(link => {
				const isCurrent = currentDivider !== null && link.getAttribute('href') === `#${currentDivider.id}`

				link.classList.toggle('grant-nav__link--current', isCurrent)
				if (isCurrent) {
					link.setAttribute('aria-current', 'true')
					currentLink = link
				} else {
					link.removeAttribute('aria-current')
				}
			})

			const labelLink = currentLink || this.navLinks[0]
			if (labelLink !== this.navLabelLink) {
				this.navLabel.innerHTML = labelLink.innerHTML
				this.navLabelLink = labelLink
			}
		},

		addNavListeners() {
			this.navToggle.addEventListener('click', () => {
				this.navMenuIsOpen() ? this.closeNavMenu() : this.openNavMenu()
			})

			this.navLinks.forEach(link => {
				link.addEventListener('click', () => this.closeNavMenu())
			})

			document.addEventListener('keydown', event => {
				if (event.key === 'Escape' && this.navMenuIsOpen()) {
					this.closeNavMenu()
					this.navToggle.focus()
				}
			})

			document.addEventListener('click', event => {
				if (this.navMenuIsOpen() && !this.nav.contains(event.target)) {
					this.closeNavMenu()
				}
			})
		},

		navMenuIsOpen() {
			return document.body.classList.contains('grant-nav-open')
		},

		openNavMenu() {
			document.body.classList.add('grant-nav-open')
			this.navToggle.setAttribute('aria-expanded', 'true')
		},

		closeNavMenu() {
			document.body.classList.remove('grant-nav-open')
			this.navToggle.setAttribute('aria-expanded', 'false')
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
			this.initGrantDividerCarousels()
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

		initGrantDividerCarousels() {
			const grantDividerCarousels = this.articleList.querySelectorAll('.grant-divider__image')
			grantDividerCarousels.forEach(carousel => this.initLoopingImgs(carousel))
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

			const imgsHTML = this.getImgCarouselHTML(grant.images, '(min-width: 840px) 800px, calc(100vw - 40px)')
			const headerHTML = `
				<div class="grant-divider" id="${this.nameToID(grant.title)}">
					<div class="grant-divider__wrapper" id="${this.nameToID(grant.title)}">
						<div class="grant-divider__text">
							<span class="grant-divider__text-years meta">${grant.years}</span>
							<h2 class="grant-divider__text-title">${grant.title}</h2>
						</div>
						<figure class="grant-divider__image image-carousel image">
							<div class="image__container">
								<div class="image__wrapper">${imgsHTML}</div>
							</div>
						</figure>
					</div>
				</div>
			`
			article.insertAdjacentHTML('beforebegin', headerHTML)
		},

		nameToID(grantName) {
			return grantName.replace(/\s+/g, '-').toLowerCase()
		},

		/************************ COMMON ************************/

		initLoopingImgs(carousEl) {
			if (!carousEl) return

			const carousel = {
				element:    carousEl,
				pictures:   carousEl.querySelectorAll('picture'),
				currentIdx: 0,
				timer:      null,
				isOnScreen: false,
			}

			if (carousel.pictures.length === 0) return
			carousel.pictures[0].classList.add('current')

			if (carousel.pictures.length < 2 || this.reducedMotion) return

			const visibilityObserver = new IntersectionObserver(entries => {
				carousel.isOnScreen = entries[0].isIntersecting
				carousel.isOnScreen ? this.startImgLoop(carousel) : this.stopImgLoop(carousel)
			})
			visibilityObserver.observe(carousel.element)

			document.addEventListener('visibilitychange', () => {
				const tabIsVisible = document.visibilityState === 'visible'
				tabIsVisible && carousel.isOnScreen ? this.startImgLoop(carousel) : this.stopImgLoop(carousel)
			})
		},

		startImgLoop(carousel) {
			if (carousel.timer) return
			carousel.timer = setInterval(() => this.showNextImg(carousel), 2500)
		},

		stopImgLoop(carousel) {
			clearInterval(carousel.timer)
			carousel.timer = null
		},

		showNextImg(carousel) {
			let nextIdx = carousel.currentIdx + 1
			if (nextIdx === carousel.pictures.length) {
				nextIdx = 0
			}

			const currentPicture = carousel.pictures[carousel.currentIdx]
			const nextPicture = carousel.pictures[nextIdx]

			const previousPicture = carousel.element.querySelector('picture.previous')
			if (previousPicture) {
				previousPicture.classList.remove('previous')
			}

			// the current image stays visible underneath while the next one fades in on top of it
			currentPicture.classList.remove('current')
			currentPicture.classList.add('previous')
			nextPicture.classList.add('current')

			carousel.currentIdx = nextIdx
		},

		getImgCarouselHTML(imgs, sizes) {
			let imgsHTML = ''

			imgs.forEach(img => {
				const src = img.src
				const alt = img.alt || ''

				if (!src) return

				imgsHTML += `
					<picture>
						<source media="(orientation: portrait)" srcset="${src.replace('2800x1575', '1200x2133')} 1200w, ${src.replace('2800x1575', '600x1066')} 600w">
						<source media="(orientation: landscape)" srcset="${src} 2800w, ${src.replace('2800x1575', '1600x900')} 1600w, ${src.replace('2800x1575', '768x432')} 768w">
						<img alt="${alt}" src="${src.replace('2800x1575', '768x432')}" sizes="${sizes}">
					</picture>
				`
			})

			return imgsHTML
		}

	}

	FordFoundation.init()
}())

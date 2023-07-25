import articles from './articles'
import ajax from '../../shared/utils/ajax'
import social from '../../shared/social'

(function() {

const Defiant50 = {
	articles: [],
	loadedIdx: 0,		// to track the articles we've lazy-loaded
	currentIdx: 0,	// to track the article the reader is currently on
	loading: false,
	allLoaded: false,
	main: document.querySelector('main#content'),
	mastHed: document.querySelector('.masthead-eyebrow .story-headline'),
	headerContainer: document.querySelector('.post-header'),
	endOfPage: document.getElementById('bottom-article-recirc'),

	init() {
		document.body.classList.add('defiant-50')

		this.addCustomHeader()
		this.initArticleLazyLoading()
		this.initHistory()
		this.addCustomNav()
		this.addEventListeners()
		this.loadNextArticle()
	},

	/**********
	 * HEADER *
	 **********/

	addCustomHeader() {
		// if introduction/landing page
		if (this.currentIdx === 0) {
			this.headerMarkup()
			this.initHeader()
		}
	},

	headerMarkup() {
		const header = document.querySelector('.post-header')
		const hedEl = document.querySelector('h1')

		if (header) {
			const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
			const path = `${base}/wp-content/projects/2023/defiant-50/assets`
			const imgHTML = `
				<div class="defiant-50__art">
					<div class="defiant-50__art-hand left" style="background-image: url(${path}/left-fist.png)"></div>
					<div class="defiant-50__art-boom" style="background-image: url(${path}/boom.png)"></div>
					<div class="defiant-50__art-hand right" style="background-image: url(${path}/right-fist.png)"></div>
				</div>
			`
			header.insertAdjacentHTML('beforeend', imgHTML)

			this.headerArt = header.querySelector('.defiant-50__art')
			this.leftFist  = header.querySelector('.defiant-50__art-hand.left')
			this.rightFist = header.querySelector('.defiant-50__art-hand.right')
			this.boom 		 = header.querySelector('.defiant-50__art-boom')
		}

		if (hedEl) {
			hedEl.innerHTML = `
				<span class="hed">
					<span>The</span> <span>defiant</span>
					<strong>50</strong>
				</span>
				<span class="subhed left">
					<span>Tech companies that are</span>
				</span>
				<span class="subhed right">
					<span>beating the West</span>
				</span>
			`
		}
	},

	initHeader() {
		if (this.headerArt) {
			// if (window.r.interaction) {
			// 	this.punch()
			// } else {
			// 	window.addEventListener('firstinteraction', () => this.punch())
			// }

			setTimeout(() => this.headerArt.classList.add('punch'), 500)
			window.addEventListener('scroll', () => this.box())
		}
	},

	// punch() {
	// 	this.headerArt.classList.add('punch')
	// 	setTimeout(() => this.headerArt.classList.remove('punch'), 300)
	// },

	box() {
		if (r.inView(this.headerArt)) {
			const bottom = this.headerArt.getBoundingClientRect().bottom

			const pctDown = (innerHeight - bottom)/bottom
			const pctSideways = Math.round(pctDown * 100)
			const pctOpacity = (100 - pctSideways) / 100

			this.leftFist.style.transform = `translate3d(-${pctSideways}%, 0, 0)`
			this.rightFist.style.transform = `translate3d(${pctSideways}%, 0, 0)`
			this.boom.style.opacity = pctOpacity
		}
	},

	/**************
	 * NAVIGATION *
	 **************/

	addCustomNav() {
		const siteMenu = document.getElementById('hamburger-menu')
		if (siteMenu) {
			const nav = `
				<div class="defiant-50__nav">
					<div class="defiant-50__nav-header">
						<div class="defiant-50__nav-header__wrapper">
							<button class="defiant-50__nav-toggle" aria-label="Toggle Table of Contents">
								<span class="sector">${this.articles[this.currentIdx].sector}</span>
								<svg><use xlink:href='#chevron'></use></svg>
							</button>
							<div class="defiant-50__nav-social">
								<span>Share</span>
								<div>
									${this.getShareTools()}
								</div>
							</div>
						</div>
					</div>
					<div class="defiant-50__nav-menu">
						<div class="defiant-50__toc">
							<ul>
							${this.getNavigation()}
							</ul>
						</div>
					</div>
				</div>
			`
			siteMenu.insertAdjacentHTML('afterend', nav)

			if (window.Sharing) {
				Sharing.customize()
			} else {
				window.addEventListener('sharingReady', () => Sharing.customize())
			}

			this.tocHeading = document.querySelector('.defiant-50__nav .sector')
			this.tocItems = document.querySelectorAll('.defiant-50__toc li')
			this.shareBtnsContainer = document.querySelector('.defiant-50__nav-social div')
		}
	},

	getNavigation() {
		let articleLinks = ''
		this.articles.forEach(a => {
			const text = a.sector
			const selectedClass = a.path.indexOf(location.pathname) > -1 ? 'selected' : ''
			articleLinks += `<li class="defiant-50__toc-item ${selectedClass}"><a class="market" href="${a.path}">${text}</a></li>`
		})
		return articleLinks
	},

	getShareTools() {
		const link = location.href + '?utm-source=sharing'
		const linkEncoded = encodeURIComponent(link)

		let socialLinks = ''
		social.forEach(platform => {
			let link = platform.link
			link = link.replace(/_LINK_/g, link)
			link = link.replace(/_ENCODEDLINK_/g, linkEncoded)
			link = link.replace(/_HEAD_/g, this.articles[this.currentIdx].hed)
			socialLinks += `
				<a href="${link}" title="Share on ${platform.medium}" data-platform="${platform.medium}" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--${platform.medium}">
					<svg><use xlink:href="#${platform.medium}"></use></svg>
				</a>
			`
		})
		return socialLinks
	},

	/****************
	 * LAZY-LOADING *
	 ****************/

	initArticleLazyLoading() {
		const env = _row && _row.env ? _row.env : 'prod'
		articles.forEach((article, idx) => {
			const isInitial = article.path[env] === location.pathname

			this.articles.push({
				sector: article.sector,
				path: article.path[env],
				loaded: isInitial,
				el: isInitial ? document.querySelector('article.post') : false,
				hed: isInitial ? document.querySelector('title').innerText.replace(' - Rest of World', '') : false
			})

			if (isInitial) {
				this.loadedIdx = idx
				this.currentIdx = idx

				this.articles[idx].el.classList.add('post--active')
			}
		})

		if (this.currentIdx < 0) {
			throw 'Could not find current article within collection'
		}
	},

	infiniteScroll() {
		if (!this.loading && !this.allLoaded && this.endOfPage.getBoundingClientRect().top < innerHeight * 3) {
			this.loadNextArticle()
		}
		this.findCurrentArticle()
	},

	loadNextArticle() {
		if (this.loadedIdx + 1 < this.articles.length) {
			this.articles[this.loadedIdx].el.classList.add('loading-next')

			this.currentIdx++
			this.loadedIdx++
			this.loading = true

			const nextArticlePath = this.articles[this.loadedIdx].path
			ajax(nextArticlePath, this.insertContent.bind(this))
		} else {
			this.allLoaded = true
		}
	},

	insertContent(response) {
		const div = document.createElement('div')
		div.innerHTML = response
		const title = div.querySelector('title').innerText.replace(' - Rest of World', '')
		const content = div.querySelector('article.post')
		this.articles[this.loadedIdx].hed = title
		this.articles[this.loadedIdx].el = content

		this.articles[this.loadedIdx - 1].el.classList.remove('loading-next')
		this.endOfPage.insertAdjacentElement('beforebegin', content)

		LazyLoad.observe(content)
		Sharing.customize(content)

		this.loading = false
	},

	findCurrentArticle() {
		for (let i = 0, l = this.articles.length; i < l; i++) {
			const article = this.articles[i]
			if (article.el && this.articles[i].path !== location.pathname) {
				const rect = article.el.getBoundingClientRect()
				if (rect.top <= innerHeight * .33 && rect.bottom > innerHeight * .33) {
					this.currentIdx = i
					this.updateCurrentArticle(article)
					this.manageReadingState(article)
					this.updateNav()
					break
				}
			}
		}
	},

	updateCurrentArticle(article) {
		const pageTitle = article.el.querySelector('h1').innerText
		this.mastHed.innerHTML = article.el.querySelector('h1').innerText

		if (!this.navigating) {
			history.pushState({ article: pageTitle }, '', article.path)
			document.title = window.dataLayer.title = pageTitle
		}

		window.dataLayer.location = location.href
		window.dataLayer.page = location.pathname

		gtag('event', 'page_view', {
			page_title: pageTitle,
			page_location: location.href,
			page_path: location.pathname,
		})
		gtag('event', `Dynamic PV - ${r.isMobile() ? 'Mobile' : 'Desktop'}`, {
			'event_category': 'Infinite Scroll - Package',
			'event_label': location.pathname,
			'value': this.currentIdx + 1
		})

		// if we're still on the same article after 10 sec, not speed-scrolling, send a 'quality pageview'
		const prevArticle = pageTitle
		setTimeout(() => {
			if (prevArticle === document.title) {
				gtag('event', `Engaged PV - ${r.isMobile() ? 'Mobile' : 'Desktop'}`, {
					'event_category': 'Infinite Scroll - Package',
					'event_label': location.pathname,
					'value': this.currentIdx + 1
				})
			}
		}, 10000)
	},

	manageHistory(event) {
		this.navigating = true

		const path = location.pathname
		let article = this.articles.filter(a => a.path === path)
		article = article.length ? article[0] : false

		if (article) {
			const isFirst = (event.state.first_story) ? true : false
			const self = this
			setTimeout(function(){
				if (isFirst) {
					window.scrollTo(0, 0);
				} else {
					article.el.scrollIntoView()
				}
				setTimeout(function(){
					self.navigating = false /* This timeout might not be needed, keeping for now */
				}, 52)
			}, 26)
			this.manageReadingState(article)
			this.updateNav()
		} else {
			this.navigating = false
		}
	},

	initHistory() {
		if (history.scrollRestoration) {
			history.scrollRestoration = 'manual';
		}
		history.replaceState( { 'first_story': 1 }, document.title, location.path)

		if (!window.dataLayer) {
			window.dataLayer = {}
		}
	},

	manageReadingState(article) {
		const oldActive = document.querySelector('.post--active')
		if (oldActive) {
			oldActive.classList.remove('post--active')
		}

		const articleBod = article.el.querySelector('.post-content')
		ReadingState.setCurrentContentEl(articleBod)

		article.el.classList.add('post--active')
	},

	updateNav() {
		this.tocHeading.innerHTML = this.articles[this.currentIdx].sector
		this.tocItems.forEach(item => {
			const link = item.querySelector('a')
			link.href.indexOf(location.pathname) > -1 ? item.classList.add('selected') : item.classList.remove('selected')
		})

		this.shareBtnsContainer.innerHTML = this.getShareTools()
		Sharing.customize()
	},

	navState() {
		!r.inView(this.headerContainer) ? document.body.classList.add('show-nav') : document.body.classList.remove('show-nav')
	},

	/*******************
	 * EVENT LISTENERS *
	 *******************/

	addEventListeners() {

		window.addEventListener('throttledscroll', () => {
			this.navState()
			this.infiniteScroll()
		})

		window.addEventListener('popstate', (e) => this.manageHistory(e))

		const navToggle = document.querySelector('.defiant-50__nav-toggle')
		if (navToggle) {
			navToggle.addEventListener('click', () => document.body.classList.toggle('defiant-50--nav-open'))
		}

		const navClose = document.querySelector('.defiant-50__nav-close')
		if (navClose) {
			navClose.addEventListener('click', () => document.body.classList.remove('defiant-50--nav-open'))
		}

		const navBG = document.querySelector('.nav__background')
		if (navBG) {
			navBG.addEventListener('click', () => document.body.classList.remove('defiant-50--nav-open'))
		}
	}
}

Defiant50.init()

}())
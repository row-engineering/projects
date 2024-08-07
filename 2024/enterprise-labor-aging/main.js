import ajax from '../../shared/utils/ajax'
import social from '../../shared/social'

(function() {

	const LaborEnterprise = {

		articles: [],
		loadedIdx: -1,	// to track the articles we've lazy-loaded
		currentIdx: -1,	// to track the article the reader is currently on
		loading: false,
		allLoaded: false,
		main: document.querySelector('main#content'),
		topHeader: document.querySelector('.post-header'),
		endOfPage: document.getElementById('bottom-article-recirc'),

		fetchFeed() {
			let feedPath = '/feed/series/graying-gig-workers/json'
			let backupFeed = '/wp-content/projects/2024/enterprise-labor-aging/articles.json'

			ajax(
				feedPath,
				(r) => this.getArticles(r, true),
				() => ajax(
					backupFeed,
					(r) => this.getArticles(r, false),
					() => console.warn('Unable to load other articles in series')
				)
			)
		},

		getArticles(responseText, liveFeed) {
			// live feed or draft mode?
			// in draft mode, we can't rely on article paths and must adjust accordingly
			this.liveFeed = liveFeed
			if (!liveFeed) {
				console.log('Series: using hard-coded feed')
			} else {
				console.log('Series: using live feed')
			}

			let response
			try {
				response = JSON.parse(responseText)
			} catch(e) {
				console.warn('Unable to parse series feed')
			}

			if (response) {
				const articles = response.items
				if (articles) {
					this.init(articles)
				}
			}
		},

		init(articles) {
			this.customMarkup()
			this.initHistory()
			this.initArticleLazyLoading(articles)
			this.addEventListeners()

			document.body.classList.add('labor-aging')
		},

		articleMatches(title, path, fullMatch = true) {
			let match = false
			if (this.liveFeed) {
				if (fullMatch) {
					match = path === location.pathname
				} else {
					match = path.indexOf(location.pathname) > -1
				}
			} else {
				const article = this.currentIdx > -1 ? this.articles[this.currentIdx].el : document.querySelector('article.post')
				if (article) {
					const currentTitle = article.querySelector('h1').innerText
					match = currentTitle.toLowerCase() === title.toLowerCase()
				}
			}
			return match
		},

		/****************
		 * LAZY-LOADING *
		 ****************/

		initArticleLazyLoading(articles) {
			this.saveArticlesData(articles)
			this.setInitialIdx()
			this.setInitialArticleData()
			this.addCustomNav()
		},

		saveArticlesData(articles) {
			articles.forEach(article => {
				const domain = location.hostname.split('.').pop();
				const path = article.link.replace(new RegExp('(http(s)?:\/\/)?restofworld.' + `(${domain})`), '')
				this.articles.unshift({
					path,
					hed: article.title,
					loaded: false,
					el: false
				})
			})
		},

		setInitialIdx() {
			for (let i = 0, l = this.articles.length; i < l; i++) {
				if (this.articleMatches(this.articles[i].hed, this.articles[i].path)) {
					this.loadedIdx = i
					this.currentIdx = i
					break
				}
			}

			if (this.currentIdx < 0) {
				throw 'Could not find current article within collection'
			}
		},

		setInitialArticleData() {
			this.articles[this.currentIdx].loaded = true
			this.articles[this.currentIdx].el = document.querySelector('article.post')
			this.articles[this.currentIdx].el.classList.add('post--active')
		},

		onScroll() {
			if (!this.loading && !this.allLoaded && this.endOfPage.getBoundingClientRect().top < innerHeight * 3) {
				this.loadNextArticle()
			}
			this.findCurrentArticle()
			this.navState()
		},

		loadNextArticle() {
			const nextIdx = this.articles[this.currentIdx + 1] ? this.currentIdx + 1 : 0
			if (!this.articles[nextIdx].loaded) {
				this.articles[this.currentIdx].el.classList.add('loading-next')

				this.currentIdx = nextIdx
				this.loadedIdx = nextIdx
				this.loading = true

				const nextArticlePath = this.articles[this.currentIdx].path
				ajax(nextArticlePath, this.insertContent.bind(this))
			} else {
				this.allLoaded = true
			}
		},

		insertContent(response) {
			const article = document.createElement('div')
			article.innerHTML = response

			const content = article.querySelector('article.post')
			const rowObj = article.querySelector('script#row_')

			this.articles[this.loadedIdx].el = content
			const prevIdx = this.loadedIdx > 0 ? this.loadedIdx - 1 : this.articles.length - 1
			this.articles[prevIdx].el.classList.remove('loading-next')
			this.endOfPage.insertAdjacentElement('beforebegin', content)

			new Article(content, rowObj)
			LazyLoad.observe(content)
			Sharing.customize(content)

			this.loading = false
		},

		findCurrentArticle() {
			for (let i = 0, l = this.articles.length; i < l; i++) {
				const article = this.articles[i]
				if (article.el && !this.articleMatches(this.articles[i].hed, this.articles[i].path)) {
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
			const pageTitle = article.hed

			if (!this.navigating) {
				history.pushState({ article: pageTitle }, '', article.path)
				document.title = window.dataLayer.title = pageTitle
			}

			window.dataLayer.location = location.href
			window.dataLayer.page = location.pathname
			const pageloadEvent = new CustomEvent('new_pageload', {
				detail: {
					'prevArticle' : pageTitle
					}
				})

			window.dispatchEvent(pageloadEvent)
		},

		manageHistory(event) {
			this.navigating = true

			let article = this.articles.filter(a => this.articleMatches(a.hed, a.path))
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
			history.replaceState( { 'first_story': 1 }, document.title, location.href)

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
			this.tocHeading.innerHTML = this.articles[this.currentIdx].hed
			this.tocItems.forEach(item => {
				const link = item.querySelector('a')
				this.articleMatches(link.innerHTML, link.href, false) ? item.classList.add('selected') : item.classList.remove('selected')
			})

			this.shareBtnsContainer.innerHTML = this.getShareTools()
			Sharing.customize()
		},

		navState() {
			!r.inView(this.topHeader) ? document.body.classList.add('show-nav') : document.body.classList.remove('show-nav')
		},

		/*****************
		 * CUSTOM MARKUP *
		 *****************/

		customMarkup() {
			// NADA
		},

		addCustomNav() {
			const siteMenu = document.getElementById('hamburger-menu')
			if (siteMenu) {
				const nav = `
					<div class="labor-aging__nav">
						<div class="labor-aging__nav-header">
							<div class="labor-aging__nav-header__wrapper">
								<button class="labor-aging__nav-toggle" aria-label="Toggle Table of Contents">
									<span class="hed">${this.articles[this.currentIdx].hed}</span>
									<svg><use xlink:href='#chevron'></use></svg>
								</button>
								<div class="labor-aging__nav-social">
									<span>Share</span>
									<div>
										${this.getShareTools()}
									</div>
								</div>
							</div>
						</div>
						<div class="labor-aging__nav-menu">
							<div class="labor-aging__toc">
								<ul>${this.getNavigation()}</ul>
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

				this.tocHeading = document.querySelector('.labor-aging__nav .hed')
				this.tocItems = document.querySelectorAll('.labor-aging__toc li')
				this.shareBtnsContainer = document.querySelector('.labor-aging__nav-social div')
			}
		},

		getNavigation() {
			let articleLinks = ''
			this.articles.forEach(a => {
				const selectedClass = this.articleMatches(a.hed, a.path, false) ? 'selected' : ''
				articleLinks += `<li class="labor-aging__toc-item ${selectedClass}"><a class="hed" href="${a.path}">${a.hed}</a></li>`
			})
			return articleLinks
		},

		getShareTools() {
			const articleLink = location.href + '?utm-source=sharing'
			const linkEncoded = encodeURIComponent(articleLink)

			let socialLinks = ''
			social.forEach(platform => {
				let link = platform.link
				link = link.replace(/_LINK_/g, articleLink)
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

		/*******************
		 * EVENT LISTENERS *
		 *******************/

		addEventListeners() {

			window.addEventListener('throttledscroll', () => this.onScroll())

			window.addEventListener('popstate', (e) => this.manageHistory(e))

			const navToggle = document.querySelector('.labor-aging__nav-toggle')
			if (navToggle) {
				navToggle.addEventListener('click', () => document.body.classList.toggle('labor-aging--nav-open'))
			}

			const navClose = document.querySelector('.labor-aging__nav-close')
			if (navClose) {
				navClose.addEventListener('click', () => document.body.classList.remove('labor-aging--nav-open'))
			}

			const navBG = document.querySelector('.nav__background')
			if (navBG) {
				navBG.addEventListener('click', () => document.body.classList.remove('labor-aging--nav-open'))
			}
		},
	}

	LaborEnterprise.fetchFeed()

}())
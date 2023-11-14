import ajax from '../../../shared/utils/ajax'
import social from '../../../shared/social'
import svgs from '../assets/svgs'
import Baubles from '../baubles/main'

(function () {

	const ChinaEcommerce = {
		articles: [],
		loadedIdx: -1,	// to track the articles we've lazy-loaded
		currentIdx: -1,	// to track the article the reader is currently on
		loading: false,
		allLoaded: false,
		main: document.querySelector('main#content'),
		topHeader: document.querySelector('.post-header'),
		endOfPage: document.getElementById('bottom-article-recirc'),

		fetchFeed() {
			let feedPath = '/feed/series/china-ecommerce/json'
			const env = window._row.env
			if (env) {
				feedPath = '/wp-content/projects/series/china-ecommerce/article/articles.' + env + '.json'
			}
			ajax(feedPath, this.getArticles.bind(this), () => { console.log('Unable to load other articles in series') })
		},

		getArticles(responseText) {
			let response
			try {
				response = JSON.parse(responseText)
			} catch (e) {
				console.warn('Unable to load other articles in series')
			}

			if (response) {
				const articles = response.items
				if (articles) {
					this.init(articles)
				}
			}
		},

		init(articles) {
			this.initHistory()
			this.initArticleLazyLoading(articles)
			this.addHeaderBaubles(document)
			this.addFlameDropcap(document)
			this.addPullquoteBaubles(document)
			this.styleDivider(document)
			this.addCustomNav()
			this.addEventListeners()

			document.body.classList.add('china-ecommerce')
		},

		/**********
		* BAUBLES *
		**********/

		addHeaderBaubles(article) {
			if (location.pathname.indexOf('what-is-that-thing') > -1) {
				return
			}

			if (article === document) {
				article = document.querySelector('article')
			}

			const headerImg = article.querySelector('.post-header__image')
			if (headerImg && !headerImg.classList.contains('image-baubles')) {
				headerImg.classList.add('image-baubles')

				const options = {
					arrangement: 'edges',
					baubleType: 'mixed'
				}
				new Baubles(headerImg.parentElement, options)
			}
		},

		addFlameDropcap(article) {
			let dropcap = article.querySelector('.has-drop-cap')
			if (dropcap) {
				let flame = `<div class='flame dropcap-accent bauble bauble--icon'>${svgs.flame}</div>`
				dropcap.insertAdjacentHTML('beforebegin', flame)
			}
		},

		addPullquoteBaubles(article) {
			const pullquotes = article.querySelectorAll('.pullquote')
			if (pullquotes.length) {
				pullquotes.forEach(q => {
					q.classList.add('image-baubles')
				})

				const options = {
					arrangement: 'edges',
					skipSides: ['left', 'right'],
					baubleType: 'icon',
					innerEl: '*'
				}
				new Baubles(pullquotes[0].parentElement, options)
			}
		},

		styleDivider(article) {
			let chapterBreaks = article.querySelectorAll('.chapter_break, .post-content > hr')
			let baubles = [svgs.star, svgs.flame, svgs.lightning]
			let baubleNames = ['star', 'flame', 'lightning']

			chapterBreaks.forEach((chapterBreak) => {
				if (baubles.length <= 0) {
					baubles = [svgs.star, svgs.flame, svgs.lightning]
					baubleNames = ['star', 'flame', 'lightning']
				}

				let idx = Math.floor(Math.random() * baubles.length)
				let bauble = baubles[idx]
				let type = baubleNames[idx]
				baubles.splice(idx, 1)
				baubleNames.splice(idx, 1)
				let baubleSVG = `<div class="bauble bauble--icon bauble--${type}">` + bauble + '</div>'

				if (chapterBreak.classList.contains('.chapter_break')) {
					chapterBreak.innerHTML = baubleSVG + baubleSVG + baubleSVG + baubleSVG
				} else {
					const chapterBreakEl = document.createElement( 'span' )
					chapterBreakEl.className = 'chapter_break'
					chapterBreakEl.innerHTML = baubleSVG + baubleSVG + baubleSVG + baubleSVG
					chapterBreak.parentNode.replaceChild( chapterBreakEl.cloneNode(true), chapterBreak )
				}				
			})
		},

		/****************
		* LAZY-LOADING *
		****************/

		initArticleLazyLoading(articles) {
			this.saveArticlesData(articles)
			this.setInitialIdx()
			this.setInitialArticleData()
		},

		saveArticlesData(articles) {
			articles.forEach(article => {
				const domain = location.href.match('.([a-z]+)\/')[1];
				const path = article.link.replace(new RegExp('(http(s)?:\/\/)?restofworld.' + `(${domain})`), '')
				this.articles.unshift({
					path,
					id: article.id,
					hed: article.title,
					loaded: false,
					el: false
				})

			})
		},

		setInitialIdx() {
			for (let i = 0, l = this.articles.length; i < l; i++) {
				if (location.pathname.indexOf(this.articles[i].path) > -1) {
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
			this.articles[this.currentIdx].el = document.getElementById(`post-${this.articles[this.currentIdx].id}`)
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
			const div = document.createElement('div')
			div.innerHTML = response
			const content = div.querySelector('article.post')
			const customJS = div.querySelector('#custom-article-js')
			if (customJS) {
				var script = document.createElement('script')
				script.src = customJS.src
				script.setAttribute('data-idx', document.querySelectorAll('.post').length + 1)
				script.id = 'custom-article-js'
				document.body.insertAdjacentElement('beforeend', script)
			}

			const customCSS = div.querySelector('#custom-article-css')
			if (customCSS) {
				document.head.insertAdjacentElement('beforeend', customCSS)
			}

			this.articles[this.loadedIdx].el = content
			const prevIdx = this.loadedIdx > 0 ? this.loadedIdx - 1 : this.articles.length - 1
			this.articles[prevIdx].el.classList.remove('loading-next')
			this.endOfPage.insertAdjacentElement('beforebegin', content)
			const rowObj = div.querySelector('script#row_')
			try {
				window._row = JSON.parse(rowObj.innerHTML)
			} catch (e) {
				console.error('Unable to get window._row data for lazy-loaded article, some article components may not function properly', e)
			}

			new Article(content)
			LazyLoad.observe(content)
			Sharing.customize(content)
			this.addFlameDropcap(content)
			this.addPullquoteBaubles(content)
			this.styleDivider(content)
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
						this.addHeaderBaubles(article.el)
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

			gtag('event', 'page_view', {
				page_title: pageTitle
			})

			// if we're still on the same article after 10 sec, not speed-scrolling, send a 'quality pageview'
			const prevArticle = pageTitle
			setTimeout(() => {
				if (prevArticle === document.title) {
					gtag('event', 'enagaged_pageview', {
						page_title: pageTitle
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
				setTimeout(function () {
					if (isFirst) {
						window.scrollTo(0, 0);
					} else {
						article.el.scrollIntoView()
					}
					setTimeout(function () {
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
			history.replaceState({ 'first_story': 1 }, document.title, location.path)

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

		/*************
		* NAVIGATION *
		*************/

		addCustomNav() {
			const siteMenu = document.getElementById('hamburger-menu')
			if (siteMenu) {
				const nav = `
					<div class="china-ecommerce__nav">
						<div class="china-ecommerce__nav-header">
							<div class="china-ecommerce__nav-header__wrapper">
								<div class="china-ecommerce__nav-toggle__wrapper">
									<button class="china-ecommerce__nav-toggle" aria-label="Toggle Table of Contents">
										<span class="title">${this.articles[this.currentIdx].hed}</span>
										<svg><use xlink:href='#chevron'></use></svg>
									</button>
								</div>
								<div class="series_descriptor"><a href="/series/china-shopping-cart/">China: The World's Shopping Cart</a></div>
								<div class="china-ecommerce__nav-social">
									${this.getShareTools()}
								</div>
							</div>
						</div>
						<div class="china-ecommerce__nav-menu">
							<div class="china-ecommerce__toc">
								<ul>
									<li class="china-ecommerce__toc-item"><a class="title" href="/series/china-shopping-cart/">Series Homepage</a></li>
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

				this.tocHeading = document.querySelector('.china-ecommerce__nav .title')
				this.tocItems = document.querySelectorAll('.china-ecommerce__toc li')
				this.shareBtnsContainer = document.querySelector('div.china-ecommerce__nav-social')
			}
		},

		getTOCHeader(article) {
			return `<strong>${article.title}</strong>`
		},

		getNavigation() {
			let articleLinks = ''
			this.articles.forEach(a => {
				const text = a.hed
				const selectedClass = a.path.indexOf(location.pathname) > -1 ? 'selected' : ''
				articleLinks += `<li class="chinese-ecommerce__toc-item ${selectedClass}"><a class="item" href="${a.path}">${text}</a></li>`
			})
			return articleLinks
		},

		getShareTools(isArticleNavBar = true) {
			const link = location.href + '?utm-source=sharing'
			const linkEncoded = encodeURIComponent(link)

			let socialLinks = ''
			social.forEach(platform => {
				let link = platform.link
				link = link.replace(/_LINK_/g, link)
				link = link.replace(/_ENCODEDLINK_/g, linkEncoded)
				link = isArticleNavBar ? link.replace(/_HEAD_/g, this.articles[this.currentIdx].hed) : link.replace(/_HEAD_/g, document.title)

				socialLinks += `
					<a href="${link}" title="Share on ${platform.medium}" data-platform="${platform.medium}" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--${platform.medium}">
						<svg><use xlink:href="#${platform.medium}"></use></svg>
					</a>
        `
			})
			return socialLinks
		},

		navState() {
			!r.inView(this.topHeader) ? document.body.classList.add('show-nav') : document.body.classList.remove('show-nav')
		},

		updateNav() {
			this.tocHeading.innerHTML = '<strong>' + this.articles[this.currentIdx].hed + '</strong>'
			this.tocItems.forEach(item => {
				const link = item.querySelector('a')
				link.href.indexOf(location.pathname) > -1 ? item.classList.add('selected') : item.classList.remove('selected')
			})
			this.shareBtnsContainer.innerHTML = this.getShareTools()
			Sharing.customize()
		},

		/*******************
		 * EVENT LISTENERS *
		 *******************/

		addEventListeners() {

			window.addEventListener('throttledscroll', () => this.onScroll())

			window.addEventListener('popstate', (e) => this.manageHistory(e))

			const navToggle = document.querySelector('.china-ecommerce__nav-toggle')
			if (navToggle) {
				navToggle.addEventListener('click', () => document.body.classList.toggle('china-ecommerce--nav-open'))
			}

			const navClose = document.querySelector('.china-ecommerce__nav-close')
			if (navClose) {
				navClose.addEventListener('click', () => document.body.classList.remove('china-ecommerce--nav-open'))
			}

			const navBG = document.querySelector('.nav__background')
			if (navBG) {
				navBG.addEventListener('click', () => document.body.classList.remove('china-ecommerce--nav-open'))
			}

			const embeds = document.getElementsByClassName('embed--restofworld')
			window.addEventListener('message', e => {
				// TO DO: uncomment this once we host the embed code within our own repo
				// if (e.origin === location.origin) {
          [...embeds].forEach(embed => {
            const iframe = embed.querySelector('iframe')
            if (iframe && iframe.contentWindow === e.source) {
              if (typeof e.data === 'number') {
								iframe.height = `${e.data}px`
							}
            }
          })
        // }
			})
		},


	}
	ChinaEcommerce.fetchFeed()
}())
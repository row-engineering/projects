import ajax from '../../shared/utils/ajax'

(function() {

	const RestOfReligion = {
		articles: [],
		loadedIdx: -1,	// to track the articles we've lazy-loaded
		currentIdx: -1,	// to track the article the reader is currently on
		loading: false,
		allLoaded: false,
		main: document.querySelector('main#content'),
		topHeader: document.querySelector('.post-header'),
		endOfPage: document.getElementById('bottom-article-recirc'),

		fetchFeed() {
			const rubric = _row.rubric
			const rubricLink = rubric.link
			const book = rubricLink.replace('/series/the-book-of-', '')

			let feedPath = `/feed${rubric.link}/json`
			let backupFeed = `/wp-content/projects/2024/digital-divinity/articles-${book}.json`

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
			// this.customMarkup()
			this.initHistory()
			this.initArticleLazyLoading(articles)
			this.addEventListeners()

			document.body.classList.add('digital-divinity')
		},

		articleMatches(path) {
			return path.indexOf(location.pathname) > -1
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
				if (this.articleMatches(this.articles[i].path)) {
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
				if (article.el && !this.articleMatches(this.articles[i].path)) {
					const rect = article.el.getBoundingClientRect()
					if (rect.top <= innerHeight * .33 && rect.bottom > innerHeight * .33) {
						this.currentIdx = i
						this.updateCurrentArticle(article)
						this.manageReadingState(article)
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

			let article = this.articles.filter(a => this.articleMatches(a.path))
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

		/*******************
		 * EVENT LISTENERS *
		 *******************/

		addEventListeners() {

			window.addEventListener('throttledscroll', () => this.onScroll())

			window.addEventListener('popstate', (e) => this.manageHistory(e))
		},
	}

	RestOfReligion.fetchFeed()

}())
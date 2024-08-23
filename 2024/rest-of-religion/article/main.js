import ajax from '../../../shared/utils/ajax'

(function() {

	const RestOfReligion = {
		series: {},
		articles: [],
		chapterIdx: -1,
		loadedIdx: -1,	// to track the articles we've lazy-loaded
		articleIdx: -1,	// to track the article the reader is currently on
		loading: false,
		allLoaded: false,
		chapterBtns: document.getElementsByClassName('religion-atf__nav-chapter__btn'),
		main: document.querySelector('main'),
		endOfPage: document.getElementById('bottom-article-recirc'),

		fetchFeed() {
			const rubric = _row.rubric
			const rubricLink = rubric.link
			const book = rubricLink.replace('/series/the-book-of-', '')

			// let feedPath = `/feed${rubric.link}/json`
			let feedPath = '/wp-content/projects/2024/rest-of-religion/navigation.json'
			let backupFeed = `/wp-content/projects/2024/rest-of-religion/articles-${book}.json`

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
			console.log(`Series: using ${liveFeed ? 'live' : 'hard-coded'} feed`)

			let response
			try {
				response = JSON.parse(responseText)
			} catch(e) {
				console.warn('Unable to parse series feed')
			}

			if (response && response.chapters.length) {
				this.init(response)
			}
		},

		init(seriesData) {
			this.series = seriesData
			this.series.chapters.forEach(c => c.items = c.items.reverse())

			this.findOurPlace()

			if (this.articleIdx < 0) {
				throw 'Could not find current article within series'
			}

			document.body.classList.add('shadow-ban')
			document.body.classList.add('religion')

			this.saveArticlesData()
			this.customMarkup()
			this.initHistory()
			this.addEventListeners()
		},

		/*****************
		 * CUSTOM MARKUP *
		 *****************/

		customMarkup() {
			this.atfNavigation()
			this.setATFNavHeight()
			this.bookHead()
			this.storyMarkup(true)
			this.pageLeaves()

			this.bookList = document.querySelector('.religion-atf__nav')
			this.currentBook = document.querySelector('.religion-atf__book')
			this.bookmark = document.querySelector('.religion-head__bookmark')
			this.headText = document.querySelector('.religion-head__text')
		},

		atfNavigation() {
			const booksHTML = this.bookListHTML()
			const currentBookHTML = this.currentBookHTML()

			const navHTML = `
				<div class="religion-atf">
					<ol class="religion-atf__nav">
						${booksHTML}
					</ol>
					<div class="religion-atf__book">
						${currentBookHTML}
					</div>
				</div>
			`
			this.main.insertAdjacentHTML('beforebegin', navHTML)
		},

		bookListHTML() {
			const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''

			let booksHTML = []
			this.series.chapters.forEach((chapter, idx) => {
				const currentClass = this.chapterIdx === idx ? 'religion-atf__nav-chapter--current' : ''
				const bookHTML = `
					<li class="religion-atf__nav-chapter ${currentClass}">
						<button class="religion-atf__nav-chapter__btn" data-chapter="${chapter.slug}" aria-label="Read articles in ${chapter.name}">
							<div class="religion-atf__nav-chapter__book">
								<div class="religion-atf__nav-chapter__cover">
									<img src="${base}${chapter.image.small}">
								</div>
								<div class="religion-atf__nav-chapter__inside"></div>
							</div>
							<span class="religion-atf__nav-chapter__name meta">${chapter.name}</span>
						</button>
					</li>
				`
				booksHTML.push(bookHTML)
			})

			// find the current chapter and move it to always be the 3rd (middle) item in the list
			const currentChapterLI = booksHTML.splice(this.chapterIdx, 1)
			booksHTML.splice(2, 0, currentChapterLI[0])

			return booksHTML.join('')
		},

		currentBookHTML() {
			const pubDate = this.formatPubDate()
			const currentBookHTML = `
				<h2 class="religion-atf__book-name">${this.series.chapters[this.chapterIdx].name}</h2>
				<p class="religion-atf__book-desc">${this.series.chapters[this.chapterIdx].description}</p>
				<div class="religion-atf__book-time meta">
					<time datetime="${pubDate.metaDate}">${pubDate.displayDate}</time>
				</div>
			`
			return currentBookHTML
		},

		formatPubDate() {
			const pubDate = new Date(_row.publishDate)
			const metaDate = pubDate.toLocaleString('af-ZA', { day: '2-digit', month: '2-digit', year: 'numeric' })	// 2024-07-10
			const displayDate = pubDate.toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })	// 10 July 2024
			return {
				metaDate,
				displayDate
			}
		},

		setATFNavHeight() {
			const tallestImg = document.querySelector('.religion-atf__nav-chapter--current img')
			if (tallestImg) {
				const atfNav = document.querySelector('.religion-atf')
				if (tallestImg.complete) {
					document.body.style = `--atf-height: ${atfNav.clientHeight}px;`
				} else {
					tallestImg.addEventListener('load', () => document.body.style = `--atf-height: ${atfNav.clientHeight}px;`)
				}
			}
		},

		bookHead() {
			const headHTML = `
				<div class="religion-head">
					<button class="religion-head__bookmark meta" aria-label="Copy link">
						<img src="/wp-content/projects/2024/rest-of-religion/illustrations/bookmark.png">
					</button>
					<span class="religion-head__text meta">${this.getStoryHead()}</span>
					<div class="religion-head__toc"></div>
				</div>
			`

			this.main.insertAdjacentHTML('afterbegin', headHTML)
		},

		getStoryHead() {
			return `${this.series.chapters[this.chapterIdx].name} ${this.chapterIdx + 1}:${this.articleIdx + 1}`
		},

		storyMarkup(firstStory = false) {
			this.storyImage()
			this.storyContent()

			if (firstStory) {
				this.storyFooter()
			}
		},

		storyImage() {
			const currentArticle = this.articles[this.loadedIdx]
			const ftImage = currentArticle.el.querySelector('.post-header__image .image__wrapper')
			if (ftImage) {
				const srcAttr = ftImage.querySelector('[data-src]') ? 'data-src' : 'src'
				const srcsetAttr = ftImage.querySelector('[data-src]') ? 'data-srcset' : 'srcset'

				// TO DO: adjust image srcset, sizes
				const src = currentArticle.image.small
				const srcset = `${currentArticle.image.small} 480w, ${currentArticle.image.large} 1000w`
				const sizes = '(min-width: 1000px) 400px, (orientation: landscape) calc(50vw - 100px), calc(100vw - 100px)'
				const imgHTML = `<img ${srcAttr}="${src}" ${srcsetAttr}="${srcset}" sizes="${sizes}">`
				ftImage.innerHTML = imgHTML
			}
		},

		storyContent() {
			const currentArticle = this.articles[this.loadedIdx].el

			// move story into container
			currentArticle.insertAdjacentHTML('afterbegin', '<div class="religion-content"></div>')
			const container = currentArticle.querySelector('.religion-content')
			while (container.nextElementSibling) {
				container.appendChild(container.nextElementSibling)
			}

			// move byline
			const byline = container.querySelector('.post-subheader__byline')
			const headerText = container.querySelector('.post-header__text')
			if (byline && headerText) {
				byline.classList.add('post-header__text__byline')
				headerText.insertAdjacentElement('beforeend', byline)
			}
		},

		storyFooter() {
			const footerHTML = `
				<div class="religion-footer">
					<div class="religion-footer__credit">
						Supported by <span>Henry Luce Foundation</span>
					</div>
				</div>
			`

			const currentArticle = this.articles[this.loadedIdx].el
			currentArticle.insertAdjacentHTML('beforeend', footerHTML)
		},

		pageLeaves() {
			for (let i = 0, l = 4; i < l; i++) {
				const leafHTML = `<div class="religion-leaf" data-idx="${i + 1}"></div>`
				this.main.insertAdjacentHTML('beforeend', leafHTML)
			}
		},

		/**********
		 * SERIES *
		 **********/

		findOurPlace() {
			this.series.chapters.forEach((c, i) => {
				const storyIdx = c.items.findIndex(s => location.pathname.indexOf(s.slug) > -1)
				if (storyIdx > -1) {
					this.loadedIdx = storyIdx
					this.articleIdx = storyIdx
					this.chapterIdx = i
				}
			})
		},

		articleMatches(path) {
			return path.indexOf(location.pathname) > -1
		},

		saveArticlesData(newChapter) {
			this.articles = []

			const articles = this.series.chapters[this.chapterIdx].items
			articles.forEach((article, idx) => {
				const path = `/2024/${article.slug}/`
				const loaded = idx === this.articleIdx && !newChapter
				const el = loaded && !newChapter ? document.querySelector('article.post') : false

				if (el) {
					el.classList.add('post--active')
				}

				this.articles.push({
					hed: article.title,
					image: article.image,
					path,
					loaded,
					el
				})
			})
		},

		setInitialArticleData() {
			this.articles[this.articleIdx].loaded = true
			this.articles[this.articleIdx].el = document.querySelector('article.post')
		},

		onScroll() {
			if (!this.loading && !this.allLoaded && this.endOfPage.getBoundingClientRect().top < innerHeight * 3) {
				this.loadNextArticle()
			}
			this.findCurrentArticle()
		},

		loadNextArticle() {
			const nextIdx = this.articles[this.loadedIdx + 1] ? this.loadedIdx + 1 : 0
			if (!this.articles[nextIdx].loaded) {
				this.articles[this.loadedIdx].el.classList.add('loading-next')

				this.loadedIdx = nextIdx
				this.loading = true

				const nextArticlePath = this.articles[this.loadedIdx].path
				ajax(nextArticlePath, this.insertContent.bind(this))
			} else {
				this.allLoaded = true
			}
		},

		insertContent(response, newChapter = false) {
			const article = document.createElement('div')
			article.innerHTML = response

			const content = article.querySelector('article.post')
			const rowObj = article.querySelector('script#row_')

			this.articles[this.loadedIdx].el = content
			this.storyMarkup(newChapter)

			if (!newChapter) {
				const prevIdx = this.loadedIdx > 0 ? this.loadedIdx - 1 : this.articles.length - 1
				this.articles[prevIdx].el.classList.remove('loading-next')
			}
			this.endOfPage.insertAdjacentElement('beforebegin', content)

			new Article(content, rowObj)

			if (window.LazyLoad) {
				LazyLoad.observe(content)
			} else {
				window.addEventListener('lazyloadReady', () => LazyLoad.observe(content))
			}

			if (window.Sharing) {
				Sharing.customize(content)
			} else {
				window.addEventListener('sharingReady', () => Sharing.customize(content))
			}

			this.loading = false
			this.articles[this.loadedIdx].loaded = true
		},

		findCurrentArticle() {
			for (let i = 0, l = this.articles.length; i < l; i++) {
				const article = this.articles[i]
				if (article.el && !this.articleMatches(this.articles[i].path)) {
					const rect = article.el.getBoundingClientRect()
					if (rect.top <= innerHeight * .33 && rect.bottom > innerHeight * .33) {
						this.articleIdx = i
						this.updateCurrentArticle(article)
						this.manageReadingState(article)
						break
					}
				}
			}
		},

		updateCurrentArticle(article) {
			this.headText.innerText = this.getStoryHead()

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

		/**************
		 * NAVIGATION *
		 **************/

		selectChapter(btn) {
			const chapterIdx = this.series.chapters.findIndex(c => c.slug === btn.dataset.chapter)
			if (chapterIdx > -1) {
				this.loading = true

				const firstArticle = this.series.chapters[chapterIdx].items[0]
				const articlePath = `/2024/${firstArticle.slug}/`

				ajax(articlePath, (response) => {
					this.resetNewChapter(chapterIdx)
					this.updateATFNav()
					this.chapterNavListeners()
					this.removeCurrentArticles()
					this.saveArticlesData()
					this.insertContent(response, true)
					this.updateCurrentArticle(this.articles[0])
				})
			}
		},

		updateATFNav() {
			this.bookList.innerHTML = this.bookListHTML()
			this.currentBook.innerHTML = this.currentBookHTML()
		},

		removeCurrentArticles() {
			const articles = this.main.querySelectorAll('article.post')
			articles.forEach(a => a.parentElement.removeChild(a))
		},

		resetNewChapter(chapterIdx) {
			this.chapterIdx = chapterIdx
			this.articleIdx = 0
			this.loadedIdx = 0
			this.allLoaded = false
		},

		/*******************
		 * EVENT LISTENERS *
		 *******************/

		addEventListeners() {
			window.addEventListener('throttledscroll', () => this.onScroll())
			window.addEventListener('popstate', (e) => this.manageHistory(e))
			window.addEventListener('debouncedresize', () => this.setATFNavHeight())

			Array.from(this.chapterBtns).forEach(btn => btn.addEventListener('click', (e) => this.selectChapter(e.currentTarget)))

			this.bookmark.addEventListener('click', () => this.copyLink())
		},

		copyLink() {
			const copyContent = () => {
				let feedback
				try {
					navigator.clipboard.writeText(location.href)
					this.bookmark.style.setProperty('--feedback', '\'Link copied\'')
				} catch (err) {
					console.log(err)
					this.bookmark.style.setProperty('--feedback', '\'Link not copied\'')
				}
				this.bookmark.classList.add('feedback')
				setTimeout(() => this.bookmark.classList.remove('feedback'), 2000)
			}
			
			copyContent()
			gtag('event', 'copy_anchor_link', { 'link_id': location.href })
		}
	}

	RestOfReligion.fetchFeed()

}())
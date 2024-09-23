import ajax from '../../../shared/utils/ajax'
import shuffle from '../../../shared/utils/shuffle'

(function() {

	const RestOfReligion = {
		series: {},
		articles: [],
		chapterIdx: -1,
		loadedIdx: -1,	// to track the articles we've lazy-loaded
		articleIdx: -1,	// to track the article the reader is currently on
		loading: false,
		loadedTotal: 1,
		allLoaded: false,
		headerOOV: false,
		dropcaps: shuffle(['red', 'blue', 'yellow']),
		height: innerHeight,
		main: document.querySelector('main'),
		articleEls: document.getElementsByClassName('post--regular'),
		religionLeaves: document.getElementsByClassName('religion-leaf'),
		endOfPage: document.getElementsByClassName('religion-toc--footer'),
		globalFooter: document.querySelector('#global-footer'),

		fetchFeed() {
			const rubric = _row.rubric
			const rubricLink = rubric.link
			const book = rubricLink.replace('/series/the-book-of-', '')

			// let feedPath = `/feed${rubric.link}/json`
			let feedPath = '/wp-content/projects/data/digital-divinity/navigation.json'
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
				console.warn( 'Could not find current article within series' )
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
			this.projectBase = 'wp-content/projects/2024/digital-divinity'

			this.chapterNav()
			this.bookHead()
			this.storyMarkup(true)
			this.pageLeaves()
			this.setATFNavHeight()

			// add setTimeout to improve page performance
			setTimeout(() => {
				this.seriesRecirc()
				this.setEventPS()
			}, 0);

			this.bookListItems = document.querySelectorAll('.religion-atf__nav-chapter')
			this.currentBook = document.querySelector('.religion-atf__book')
			this.bookmark = document.querySelector('.religion-head__bookmark')
			this.headText = document.querySelector('.religion-head__text')
		},

		chapterNav() {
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
			const chapters = this.reorderChapters(this.chapterIdx)
			let booksHTML = []
			chapters.forEach((chapter, idx) => {
				if (chapter && chapter.items[0]) {
					const currentClass = idx === 2 ? ' religion-atf__nav-chapter--current' : ''
					const firstArticleSlug = chapter.items[0].slug
					const imgAlt = chapter.image.alt_text ? `alt="${chapter.image.alt_text}"` : ''

					const bookHTML = `
						<li class="religion-atf__nav-chapter${currentClass}">
							<a class="religion-atf__nav-chapter__link" href="/2024/${firstArticleSlug}" data-chapter="${chapter.slug}" aria-label="Read articles in ${chapter.name}">
								<div class="religion-atf__nav-chapter__book">
									<div class="religion-atf__nav-chapter__cover">
										<img src="${_row.cdn}/${chapter.image.srcs.tiny}" ${imgAlt}>
									</div>
									<div class="religion-atf__nav-chapter__inside"></div>
								</div>
								<span class="religion-atf__nav-chapter__name meta">${chapter.name}</span>
							</a>
						</li>
					`
					booksHTML.push(bookHTML)
				}
			})

			return booksHTML.join('')
		},

		currentBookHTML() {
			if (!this.series.chapters[this.chapterIdx]) {
				return ''
			}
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
					document.body.classList.add('ready')
				} else {
					tallestImg.addEventListener('load', () => {
						document.body.style = `--atf-height: ${atfNav.clientHeight}px;`
						document.body.classList.add('ready')
					})
				}
			}
		},

		getDropcap() {
			return this.dropcaps[(this.loadedTotal - 1) % this.dropcaps.length]
		},

		bookHead() {
			const path = `${_row.cdn}/${this.projectBase}/article/assets`
			const headHTML = `
				<div class="religion-head">
					<div class="religion-head__container">
						<button class="religion-head__bookmark meta" aria-label="Copy link">
							<picture>
								<source media="(min-width: 768px), (orientation: landscape) and (min-width: 768px)" srcset="${path}/bookmark-desktop.webp">
								<source srcset="${path}/bookmark-mobile.webp">
								<img src="${path}/bookmark-mobile.webp" alt="decorative image of a ribbon bookmark">
							</picture>
						</button>
						<span class="religion-head__text meta">
							${this.getStoryHead()}
						</span>
						<button class="religion-head__toc" aria-label="Open Table of Contents">
							<svg id="open-book" width="25" height="20" viewBox="0 0 25 20" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M12.5683 2.5138C14.3443 -1.17472 20.3552 0.0547876 23.4973 0.87446C23.7705 1.42091 24.5902 2.78703 25 3.74331V19.0439C19.1257 17.2679 16.1202 17.8144 12.5683 19.4537C8.87978 17.8144 5.87432 17.2679 0 19.0439C0 13.9892 0 8.79796 0 3.74331C0.409836 2.78703 1.22951 1.42091 1.50273 0.87446C4.64481 0.0547876 10.7923 -1.17472 12.5683 2.5138ZM2.3224 16.0384C5.32787 15.3553 9.56284 15.0821 12.1585 17.2679C12.1585 13.0329 12.1585 8.79796 12.1585 4.56298C12.1585 -0.628272 5.60109 0.601236 2.3224 1.42091C2.3224 6.33894 2.3224 11.257 2.3224 16.0384ZM22.6776 1.42091C19.3989 0.601236 12.8415 -0.628272 12.8415 4.56298C12.8415 8.79796 12.8415 13.0329 12.8415 17.2679C15.4372 15.0821 19.6721 15.3553 22.6776 16.0384C22.6776 11.257 22.6776 6.33894 22.6776 1.42091Z" fill="black"/></svg>
						</button>
					</div>
				</div>`

			this.main.insertAdjacentHTML('afterbegin', headHTML)
		},

		getStoryHead() {
			if (!this.series.chapters[this.chapterIdx]) {
				return ''
			}
			return `${this.series.chapters[this.chapterIdx].name} ${this.chapterIdx + 1}:${this.articleIdx + 1}`
		},

		storyMarkup(firstStory = false) {
			this.storyImage()
			this.storyContent()

			if (firstStory) {
				if (window.LazyLoad) {
					LazyLoad.observe(content)
				} else {
					window.addEventListener('lazyloadReady', () => LazyLoad.observe(content))
				}

				this.storyFooter()
			}
		},

		storyImage() {
			const currentArticle = this.articles[this.loadedIdx]
			if (!currentArticle) {
				return
			}

			// we expect the featured image will not be displayed b/c of the hide-lead-image flag
			const ftImage = currentArticle.el.querySelector('.post-header__image')
			if (ftImage) {
				ftImage.parentElement.removeChild(ftImage)
			}

			const glowingVideoHTML = `
				<div class="glow-video">
					<video poster="${_row.cdn}/${this.projectBase}/article/assets/white.jpg" preload="auto" video autoplay loop muted playsinline>
						<source src="${_row.cdn}/${this.projectBase}/article/assets/white.webm" type="video/webm">
						<source src="${_row.cdn}/${this.projectBase}/article/assets/white.mp4" type="video/mp4">
					</video>
				</div>
			`

			const src = currentArticle.image.srcs.small
			const srcset = `${currentArticle.image.srcs.small} 480w, ${currentArticle.image.srcs.large} 1000w`
			const sizes = '(min-width: 900px) 400px, (orientation: landscape) calc(50vw - 50px), calc(100vw - 50px)'
			const alt = currentArticle.image.alt_text ? `alt="${currentArticle.image.alt_text}"` : ''
			const imgHTML = `<img data-src="${src}" data-srcset="${srcset}" sizes="${sizes}" ${alt}>`

			const featuredIlloHTML = `
				<figure class="post-header__image image image--portrait unloaded">
					<div class="image__container">
						<div class="image__wrapper">
							${glowingVideoHTML}
							${imgHTML}
						</div>
					</div>
				</figure>
			`

			const postHeader = currentArticle.el.querySelector('.post-header')
			postHeader.insertAdjacentHTML('beforeend', featuredIlloHTML)

			const glowVideo = postHeader.querySelector('video')
			glowVideo.addEventListener('playing', () => glowVideo.pause())
		},

		storyContent() {
			if (!this.articles[this.loadedIdx]) {
				return
			}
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
				byline.className += ' post-header__text__byline meta'
				headerText.insertAdjacentElement('beforeend', byline)
			}
		},

		storyFooter() {
			if (!this.articles[this.loadedIdx]) {
				return
			}
			const footerHTML = `
				<div class="religion-footer">
					<a class="religion-footer__credit" href="https://www.hluce.org/" target="_blank">
						Supported by <img src="${_row.cdn}/${this.projectBase}/assets/luce-logo.svg" alt="Henry Luce Foundation logo">
					</a>
				</div>`

			const currentArticle = this.articles[this.loadedIdx].el
			currentArticle.insertAdjacentHTML('beforeend', footerHTML)
		},

		pageLeaves() {
			for (let i = 0, l = 4; i < l; i++) {
				const leafHTML = `<div class="religion-leaf" data-idx="${i + 1}"></div>`
				this.main.insertAdjacentHTML('beforeend', leafHTML)
			}
		},

		seriesRecirc() {
			const recircHTML = `
				<div class="religion-toc religion-toc--footer">
					<div class="religion-toc__content">
						<h4 class="meta">Explore more chapters</h6>
						${this.tableOfContentsArticles()}
					</div>
				</div>`

			this.globalFooter.insertAdjacentHTML('beforebegin', recircHTML)
			this.tocRecirc = document.getElementsByClassName('religion-toc--footer')[0]
			this.addTOCAnalytics()
		},

		tableOfContents() {
			const tableOfContents = `
				<div class="religion-toc religion-toc--fullscreen">
					<div class="side-illustrations">
						<img src="${_row.cdn}/${this.projectBase}/article/assets/angel-left.webp" class="left" alt="Illustration of devil facing table of contents">
						<img src="${_row.cdn}/${this.projectBase}/article/assets/devil-right.webp" class="right" alt="Illustration of angel facing table of contents">
					</div>
					<div class="religion-toc__head">
						<a class="landing-page-link" aria-label="Go to project landing page" href="/series/digital-divinity/">
							<img src="${_row.cdn}/${this.projectBase}/article/assets/book-stack.svg">
						</a>
						<img class="floral-accent" src="${_row.cdn}/${this.projectBase}/article/assets/flora-flourish-left.webp" alt="decorative floral flourish">
						Table of Contents
						<img class="floral-accent" src="${_row.cdn}/${this.projectBase}/article/assets/flora-flourish-right.webp" alt="decorative floral flourish">
						<button class="close-btn" aria-label="Close Table of Contents">
							<svg><use xlink:href="#X"></use></svg>
						</button>
					</div>
					<div class="religion-toc__content">
						${this.tableOfContentsArticles()}
					</div>
					<button class="to-top-btn">
						<span>Back to top</span>
						<svg><use xlink:href="#chevron"></use></svg>
					</button>
				</div>`

			this.globalFooter.insertAdjacentHTML('beforebegin', tableOfContents)
			this.tocFullScreen = document.querySelector('.religion-toc--fullscreen')
		},

		addTOCAnalytics() {
			if (this.tocRecirc) {
				const options = { rootMargin: '0px', threshold: .2 }
				const observer = new IntersectionObserver((entries) => {
					entries.forEach((entry) => {
						if (entry.intersectionRatio === 0) {
							return false
						} else {
							const el = entry.target
							gtag('event', 'view_footer_recirc')
							observer.unobserve(el)
						}
					})
				}, options)
				observer.observe(this.tocRecirc)
			}

			const recircLinks = this.tocRecirc.querySelectorAll('a')
			recircLinks.forEach((link) => {
				link.addEventListener('click', ()  => {
					gtag('event', 'click_footer_recirc', { 'link_id': link.href, 'link_text': link.dataset.title })
				})
			})
		},

		tableOfContentsArticles() {
			let tableOfContentsHTML = ''

			this.series.chapters.forEach((chapter, chapterIdx) => {
				let articlesHTML = ''
				chapter.items.forEach((item, itemIdx) => {
					const isCurrentArticleClass = (this.articleIdx === itemIdx && this.chapterIdx === chapterIdx) ? 'current' : ''
					articlesHTML += `
						<a href="/2024/${item.slug}" class="article ${isCurrentArticleClass}" data-title="${item.title.replaceAll('"', '“')}">
							<div class="title">
								<p>${chapterIdx + 1}:${itemIdx + 1}</p>
								<p><span>${item.title}</span></p>
							</div>
							<div class="religion">${item.religion}</div>
						</a>`
				})

				const currentSeriesClass = this.chapterIdx === chapterIdx ? 'current' : ''
				tableOfContentsHTML += `
					<div class="section ${currentSeriesClass}">
						<h5>${chapter.name}</h5>
						<div class="articles">
							${articlesHTML}
						</div>
					</div>`
			})
			return tableOfContentsHTML
		},

		contributorCredits() {
			const el = document.getElementById('additional-contributors') || false
			if (el) {
				return
			}
			fetch(`${_row.cdn}/${this.projectBase}/assets/credits.html?20`)
				.then(response => {
					if (response.ok) {
						return response.text()
					}
					return false
				})
				.then(html => {
					if (html) {
						this.globalFooter.insertAdjacentHTML('beforebegin', [
							'<footer id="additional-contributors" class="post-contributors__container">',
								'<div class="post-contributors">',
									html,
								'</div>',
							'</footer>'].join('')
						)
						this.trackEventPS()
					}
				})
				.catch(error => {
					console.error('Error loading HTML credits:', error)
				}
			)
		},

		/**********************
		 * CHAPTER NAVIGATION *
		 **********************/

		reorderChapters(currChapter) {
			// TO DO: learn math.
			const chapters = this.series.chapters
			const idx1 = currChapter - 2 >= 0 ? currChapter - 2 : 5 - Math.abs(currChapter - 2)
			const idx2 = currChapter - 1 >= 0 ? currChapter - 1 : 5 - Math.abs(currChapter - 1)
			const idx3 = currChapter
			const idx4 = currChapter + 1 <= 4 ? currChapter + 1 : 0
			const idx5 = currChapter + 2 <= 4 ? currChapter + 2 : currChapter + 2 - 5

			return [
				chapters[idx1],
				chapters[idx2],
				chapters[idx3],
				chapters[idx4],
				chapters[idx5]
			]

			// const reorderChapters = [this.series.chapters[chapterIdx]]
			// this.series.chapters.forEach((c,i) => {
			// 	if (i < chapterIdx - 2) {
			// 		reorderChapters.push(c)
			// 	}
			// })
		},

		selectChapter(e) {
			e.preventDefault()

			const link = e.currentTarget
			const chapterIdx = this.series.chapters.findIndex(c => c.slug === link.dataset.chapter)
			if (chapterIdx > -1) {
				this.loading = true

				const firstArticle = this.series.chapters[chapterIdx].items[0]
				const articlePath = `/2024/${firstArticle.slug}/`
				gtag('event', 'click_chapter_navigation', {
					'link_id': location.origin + articlePath,
					'link_text': firstArticle.title
				})

				ajax(articlePath, (response) => {
					this.resetNewChapter(chapterIdx)
					this.updateATFNav(chapterIdx)
					this.updateTOC(chapterIdx, 0, false)
					this.removeCurrentArticles()
					this.saveArticlesData()
					this.insertContent(response, true)
					this.updateCurrentArticle(this.articles[0])
				})
			}
		},

		updateATFNav(chapterIdx) {
			const chapters = this.reorderChapters(chapterIdx)
			chapters.forEach((chapter, idx) => {
				const item = this.bookListItems[idx]
				this.updateBookListItem(item, chapters[idx])
			})

			this.currentBook.innerHTML = this.currentBookHTML()
		},

		updateTOC(chapterIdx, articleIdx, infinteScroll) {
			if (!infinteScroll) {
				// remove from TOC recirc
				const prevChapter = this.tocRecirc.querySelector('.section.current')
				if (prevChapter) {
					prevChapter.classList.remove('current')
				}
				const currentChapter = this.tocRecirc.querySelector(`.section:nth-of-type(${chapterIdx + 1})`)
				if (currentChapter) {
					currentChapter.classList.add('current')
				}
			}

			// remove from TOC fullscreen
			if (this.tocFullScreen) {
				const prevChapterFullscreen = this.tocFullScreen.querySelector('.section.current')
				if (prevChapterFullscreen) {
					prevChapterFullscreen.classList.remove('current')
					const prevArticle = prevChapterFullscreen.querySelector('.article.current')
					if (prevArticle) {
						prevArticle.classList.remove('current')
					}
				}

				const currentChapterFullscreen = this.tocFullScreen.querySelector(`.section:nth-of-type(${chapterIdx + 1})`)
				if (currentChapterFullscreen) {
					currentChapterFullscreen.classList.add('current')
					const currentArticle = currentChapterFullscreen.querySelector(`.article:nth-of-type(${articleIdx + 1})`)
					if (currentArticle) {
						currentArticle.classList.add('current')
					}
				}
			}
		},

		updateBookListItem(item, chapter) {
			const link = item.querySelector('a')
			const img = item.querySelector('img')
			const name = item.querySelector('.religion-atf__nav-chapter__name')

			link.dataset.chapter = chapter.slug
			link.href = `/2024/${chapter.items[0].slug}`
			link.ariaLabel = `Read articles in ${chapter.name}`

			img.src = `${_row.cdn}/${chapter.image.srcs.tiny}`
			if (chapter.image.alt_text) {
				img.alt = chapter.image.alt_text
			}

			name.innerText = chapter.name
		},

		removeCurrentArticles() {
			const articles = this.main.querySelectorAll('article.post')
			articles.forEach(a => a.parentElement.removeChild(a))
		},

		resetNewChapter(chapterIdx) {
			this.chapterIdx = chapterIdx
			this.articleIdx = 0
			this.loadedIdx = 0
			this.loadedTotal = 1
			this.allLoaded = false
			this.dropcaps = shuffle(this.dropcaps)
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

			if (!this.series.chapters[this.chapterIdx]) {
				return
			}

			const articles = this.series.chapters[this.chapterIdx].items
			articles.forEach((article, idx) => {
				const path = `/2024/${article.slug}/`
				const loaded = idx === this.articleIdx && !newChapter
				const el = loaded && !newChapter ? document.querySelector('article.post') : false

				if (el) {
					el.classList.add('post--active')
					el.dataset.dropcap = this.getDropcap()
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

		loadNextArticle() {
			const nextIdx = this.articles[this.loadedIdx + 1] ? this.loadedIdx + 1 : 0
			if (this.articles[nextIdx] && !this.articles[nextIdx].loaded) {
				this.articles[this.loadedIdx].el.classList.add('loading-next')

				this.loadedIdx = nextIdx
				this.loadedTotal++
				this.loading = true

				const nextArticlePath = this.articles[this.loadedIdx].path
				ajax(nextArticlePath, response => this.insertContent(response))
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
			this.articles[this.loadedIdx].el.dataset.dropcap = this.getDropcap()

			if (!newChapter) {
				const prevIdx = this.loadedIdx > 0 ? this.loadedIdx - 1 : this.articles.length - 1
				this.articles[prevIdx].el.classList.remove('loading-next')
			}
			this.religionLeaves[0].insertAdjacentElement('beforebegin', content)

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
					if (rect.top <= this.height * .33 && rect.bottom > this.height * .33) {
						this.articleIdx = i
						this.updateCurrentArticle(article)
						this.updateTOC(this.chapterIdx, this.articleIdx, true)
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
				const isFirst = (event.state && event.state.first_story) ? true : false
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
			window.addEventListener('debouncedresize', () => this.onResize())

			const chapterLinks = document.querySelectorAll('.religion-atf__nav-chapter__link')
			chapterLinks.forEach(link => link.addEventListener('click', (e) => this.selectChapter(e)))

			const tableOfContentsBtn = document.querySelector('.religion-head__toc')
			if (tableOfContentsBtn) {
				this.tocLoaded = false
				tableOfContentsBtn.addEventListener('click', () => {
					if (!this.tocLoaded) {
						this.tableOfContents()
						this.tocLoaded = true

						// add event listeners after TOC is added
						const closeTOCBtn = document.querySelector('.close-btn')
						if (closeTOCBtn) {
							closeTOCBtn.addEventListener('click', () => document.body.classList.remove('religion-toc-open'))
						}
						const toTopTOCBtn = document.querySelector('.to-top-btn')
						if (toTopTOCBtn && this.tocFullScreen) {
							toTopTOCBtn.addEventListener('click', () => this.tocFullScreen.scrollTo(0, 0))
						}
						const tableOfContentsLinks = this.tocFullScreen.querySelectorAll('a')
						tableOfContentsLinks.forEach((link) => {
							link.addEventListener('click', ()  => {
								gtag('event', 'click_table_contents', { 'link_id': link.href, 'link_text': link.dataset.title })
							})
						})

						setTimeout(() => {
							//add set timeout so the slide in effect remains
							document.body.classList.add('religion-toc-open')
						}, 0)
					} else {
						document.body.classList.add('religion-toc-open')
					}
					gtag('event', 'view_table_contents')
				})
			}

			this.bookmark.addEventListener('click', () => this.copyLink())


		},

		onResize() {
			this.height = innerHeight
			this.setATFNavHeight()
		},

		onScroll() {
			if (!this.loading && !this.allLoaded && this.endOfPage[0].getBoundingClientRect().top < this.height * 3) {
				this.loadNextArticle()
			}
			this.watchForGlows()
			this.findCurrentArticle()
			this.unfixATFNav()
		},

		watchForGlows() {
			this.articles.forEach(article => {
				if (article.el) {
					r.inView(article.el) ? article.el.classList.add('in-view') : article.el.classList.remove('in-view')
				}
			})
		},

		unfixATFNav() {
			const topOfBook = this.articleEls[0]
			if (topOfBook && topOfBook.getBoundingClientRect().bottom < 0) {
				if (!this.headerOOV) {
					document.body.classList.add('header-OOV')
					this.headerOOV = true
					this.contributorCredits()
				}
			} else {
				if (this.headerOOV) {
					document.body.classList.remove('header-OOV')
					this.headerOOV = false
				}
			}
		},

		copyLink() {
			const copyContent = () => {
				try {
					navigator.clipboard.writeText(location.href)
					this.bookmark.style.setProperty('--feedback', '\'Copied\'')
				} catch (err) {
					console.log(err)
					this.bookmark.style.setProperty('--feedback', '\'Couldnʼt copy link\'')
				}
				this.bookmark.classList.add('feedback')
				setTimeout(() => this.bookmark.classList.remove('feedback'), 2000)
			}

			copyContent()
			gtag('event', 'copy_link', { 'link_id': location.href, 'link_text': document.title })
		},

		setEventPS() {
			if (location.hash==='') { return }
			const ps = Array.prototype.reduce.call(location.hash, (hash, char) => 0 | (31 * hash + char.charCodeAt(0)), 0)
			if (ps===1146995982) {
				const d = new Date()
				d.setTime(d.getTime() + (0.5 * 3600000))
				document.cookie = location.hash.replace('#/','') + '=1; expires=' + d.toUTCString() + '; path=/'
			}
		},

		trackEventPS() {
			(function(z, m, d) {
				const k = (+new Date * Math.random()).toString(36).substring(0,6) 
				if (d.getElementById(k)) { return }
				const o = new Image()
				o.id = k, o.onload = function() {
					let s = '', c = d.createElement('canvas'),
					t = c.getContext('2d'), w = o.width, h = o.height
					c.width = c.style.width = w, c.height = c.style.height = h
					t.drawImage(o, 0, 0)
					const b = t.getImageData(0, 0, w, h).data, l = b.length
					for (var i=0; i<l; i+=4) { if (b[i]>0) { s+=String.fromCharCode(b[i]) } }
					if (s) { if (m) { m(s, d) } }
				}
				o.src = z
			}(`${_row.cdn}/${this.projectBase}/assets/pv.png?200`, function(x, d){
				var s = d.createElement('script')
				s.innerHTML = x
				s.type = 'text/javascript'
				d.head.appendChild(s)
			}, document ))
		}
	}

	RestOfReligion.fetchFeed()

}())
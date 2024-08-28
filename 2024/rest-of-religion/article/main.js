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
		endOfPage: document.getElementsByClassName('religion-recirc'),
		globalFooter: document.querySelector('#global-footer'),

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
			this.siteBase = _row && _row.cdn ? _row.cdn : ''
			this.projectBase = 'wp-content/projects/2024/rest-of-religion'

			this.atfNavigation()
			this.setATFNavHeight()
			this.bookHead()
			this.storyMarkup(true)
			this.pageLeaves()
			this.seriesRecirc()
			this.fullScreenTableOfContents()
			this.addContributorBylines()
			this.moveFooterRecirc()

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
			let booksHTML = []
			this.series.chapters.forEach((chapter, idx) => {
				const currentClass = this.chapterIdx === idx ? ' religion-atf__nav-chapter--current' : ''
				const bookHTML = `
					<li class="religion-atf__nav-chapter${currentClass}">
						<button class="religion-atf__nav-chapter__btn" data-chapter="${chapter.slug}" aria-label="Read articles in ${chapter.name}">
							<div class="religion-atf__nav-chapter__book">
								<div class="religion-atf__nav-chapter__cover">
									<img src="${this.siteBase}/${chapter.image.small}">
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
						<img src="${this.siteBase}/${this.projectBase}/illustrations/bookmark.png">
					</button>
					<span class="religion-head__text meta">${this.getStoryHead()}</span>
					<div class="religion-head__toc">
						<button class="toc-icon"><svg width="25" height="20" viewBox="0 0 25 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.5683 2.5138C14.3443 -1.17472 20.3552 0.0547876 23.4973 0.87446C23.7705 1.42091 24.5902 2.78703 25 3.74331V19.0439C19.1257 17.2679 16.1202 17.8144 12.5683 19.4537C8.87978 17.8144 5.87432 17.2679 0 19.0439C0 13.9892 0 8.79796 0 3.74331C0.409836 2.78703 1.22951 1.42091 1.50273 0.87446C4.64481 0.0547876 10.7923 -1.17472 12.5683 2.5138ZM2.3224 16.0384C5.32787 15.3553 9.56284 15.0821 12.1585 17.2679C12.1585 13.0329 12.1585 8.79796 12.1585 4.56298C12.1585 -0.628272 5.60109 0.601236 2.3224 1.42091C2.3224 6.33894 2.3224 11.257 2.3224 16.0384ZM22.6776 1.42091C19.3989 0.601236 12.8415 -0.628272 12.8415 4.56298C12.8415 8.79796 12.8415 13.0329 12.8415 17.2679C15.4372 15.0821 19.6721 15.3553 22.6776 16.0384C22.6776 11.257 22.6776 6.33894 22.6776 1.42091Z" fill="black"/>
</svg>
</button>
					</div>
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

				const glowingVideoHTML = `
					<div class="glow-video">
						<video poster="${this.siteBase}/${this.projectBase}/assets/white.jpg" preload="auto" video autoplay loop muted playsinline>
							<!-- ffmpeg -i white1.mp4 -pix_fmt yuv420p10le -color_primaries 9 -color_trc 16 -colorspace 9 -color_range 1 -profile:v 2 -vcodec libvpx-vp9 white.webm -->
							<source src="${this.siteBase}/${this.projectBase}/assets/white.webm" type="video/webm">
							<!-- https://www.avsforum.com/threads/hdr10-test-patterns-set.2943380/ -->
							<source src="${this.siteBase}/${this.projectBase}/assets/white.mp4" type="video/mp4">
						</video>
					</div>
				`

				// TO DO: adjust image srcset, sizes
				const src = currentArticle.image.small
				const srcset = `${currentArticle.image.small} 480w, ${currentArticle.image.large} 1000w`
				const sizes = '(min-width: 1000px) 400px, (orientation: landscape) calc(50vw - 100px), calc(100vw - 100px)'
				const imgHTML = `<img ${srcAttr}="${src}" ${srcsetAttr}="${srcset}" sizes="${sizes}">`

				ftImage.innerHTML = glowingVideoHTML + imgHTML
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
				byline.className += ' post-header__text__byline meta'
				headerText.insertAdjacentElement('beforeend', byline)
			}
		},

		storyFooter() {
			const footerHTML = `
				<div class="religion-footer">
					<div class="religion-footer__credit">
						Supported by
						<svg xmlns="http://www.w3.org/2000/svg" id="Logo" viewBox="0 0 600 145">
							<g id="Logomark">
								<path id="L" d="M12.77,131.11H63.83v12.79H0V0H12.77V131.11Z"/>
								<path id="U" d="M38.3,105.53h12.77V0h12.76V118.32s-12.76,0-12.76,0h-12.77s-12.77,0-12.77,0V0h12.77V105.53Z"/>
								<path id="C" d="M89.36,143.91h-12.77V0h38.3V55.96h-12.77V12.79h-12.77v118.32h12.77v-43.17h12.77v55.96h-25.53Z"/>
								<path id="E" d="M140.43,131.11h12.77v-43.17h12.77v55.96h-38.3V0h38.3V55.96h-12.77V12.79h-12.77v52.77h12.77v12.79h-12.77v52.77Z"/>
							</g>
							<g id="Wordmark">
								<polygon id="Fill-17" points="215.64 0 215.64 14 201.18 14 201.18 0 191.47 0 191.47 38.93 201.18 38.93 201.18 22.53 215.64 22.53 215.64 38.93 225.36 38.93 225.36 0 215.64 0"/>
								<polygon id="Fill-18" points="238.35 0 238.35 38.93 268.58 38.93 268.58 31.38 248.06 31.38 248.06 22.2 265.69 22.2 265.69 14.65 248.06 14.65 248.06 7.55 266.94 7.55 266.94 0 238.35 0"/>
								<polygon id="Fill-19" points="303.23 0 303.23 24.88 303.12 24.88 288.99 0 279.17 0 279.17 38.93 288.01 38.93 288.01 14.44 288.12 14.44 302.36 38.93 312.07 38.93 312.07 0 303.23 0"/>
								<path id="Fill-20" d="M334.78,17.72h8.89c3.11-.06,5.18-1.64,5.18-5.25s-2.07-5.19-5.18-5.25h-8.89v10.5ZM325.06,0h19.43c8.73,0,14.08,4.05,14.08,12.79,0,5.03-3.16,9.08-8.02,10.5l8.89,15.64h-10.86l-7.64-14h-6.17v14h-9.71V0Z"/>
								<polygon id="Fill-22" points="378.99 20.78 364.26 0 375.61 0 383.84 13.45 392.08 0 403.43 0 388.7 20.78 388.7 38.93 378.99 38.93 378.99 20.78"/>
								<polygon id="Fill-25" points="191.47 52.81 201.18 52.81 201.18 83.54 216.35 83.54 216.35 91.74 191.47 91.74 191.47 52.81"/>
								<path id="Fill-27" d="M260.17,78.18c0,10.66-9,14.65-16.48,14.65s-16.43-3.99-16.43-14.65v-25.37h9.71v24.55c0,4.37,1.69,7.6,6.71,7.6s6.77-3.23,6.77-7.6v-24.55h9.71v25.37Z"/>
								<path id="Fill-29" d="M298.87,65.77c-1.36-3.61-4.69-5.85-8.08-5.85-5.35,0-9.6,3.61-9.6,12.36,0,5.69,2.29,12.36,9.93,12.36,2.62,0,6.44-1.97,7.97-5.47l7.69,3.72c-3.33,6.07-9.11,9.95-15.66,9.95-12.39,0-19.64-9.62-19.64-20.56s6.77-20.56,18.88-20.56c7.64,0,12.66,3.72,16.26,10.17l-7.75,3.88Z"/>
								<polygon id="Fill-31" points="317.04 91.74 317.04 52.81 345.64 52.81 345.64 60.36 326.76 60.36 326.76 67.47 344.38 67.47 344.38 75.01 326.76 75.01 326.76 84.2 347.27 84.2 347.27 91.74 317.04 91.74"/>
								<polygon id="Fill-33" points="191.47 104.98 221.16 104.98 221.16 112.52 201.18 112.52 201.18 120.72 219.68 120.72 219.68 128.27 201.18 128.27 201.18 143.91 191.47 143.91 191.47 104.98"/>
								<path id="Fill-35" d="M249.26,112.09c-5.67,0-9.93,3.61-9.93,12.36,0,5.69,2.29,12.36,9.93,12.36,7.2,0,9.93-6.34,9.93-12.36s-2.73-12.36-9.93-12.36m0,32.91c-12.39,0-19.64-9.62-19.64-20.56s7.26-20.56,19.64-20.56,19.64,9.62,19.64,20.56-7.26,20.56-19.64,20.56"/>
								<path id="Fill-37" d="M313.11,130.35c0,10.66-9.01,14.65-16.48,14.65s-16.43-3.99-16.43-14.65v-25.37h9.71v24.55c0,4.37,1.69,7.6,6.71,7.6s6.77-3.23,6.77-7.6v-24.55h9.71v25.37Z"/>
								<polygon id="Fill-40" points="326.1 104.98 335.92 104.98 350.06 129.85 350.16 129.85 350.16 104.98 359 104.98 359 143.91 349.29 143.91 335.05 119.41 334.94 119.41 334.94 143.91 326.1 143.91 326.1 104.98"/>
								<path id="Fill-42" d="M381.44,135.7h5.57c7.26,0,9.88-4.97,9.88-11.26s-2.62-11.26-9.93-11.26h-5.51v22.53Zm-9.71-30.73h15.06c11.84,0,19.81,5.63,19.81,19.46s-7.97,19.46-19.81,19.46h-15.06v-38.93Z"/>
								<path id="Fill-44" d="M438.63,130.57l-4.8-16.07h-.11l-4.8,16.07h9.71Zm-9.98-25.59h10.04l14.68,38.93h-10.42l-1.96-6.12h-14.35l-1.96,6.12h-10.37l14.35-38.93Z"/>
								<polygon id="Fill-46" points="455.6 104.98 485.62 104.98 485.62 112.52 475.47 112.52 475.47 143.91 465.75 143.91 465.75 112.52 455.6 112.52 455.6 104.98"/>
								<polygon id="Fill-48" points="495.5 143.91 505.21 143.91 505.21 104.98 495.5 104.98 495.5 143.91"/>
								<path id="Fill-50" d="M536.15,112.09c-5.67,0-9.93,3.61-9.93,12.36,0,5.69,2.29,12.36,9.93,12.36,7.2,0,9.93-6.34,9.93-12.36s-2.73-12.36-9.93-12.36m0,32.91c-12.39,0-19.64-9.62-19.64-20.56s7.26-20.56,19.64-20.56,19.64,9.62,19.64,20.56-7.26,20.56-19.64,20.56"/>
								<polygon id="Fill-51" points="567.1 104.98 576.92 104.98 591.05 129.85 591.16 129.85 591.16 104.98 600 104.98 600 143.91 590.29 143.91 576.05 119.41 575.94 119.41 575.94 143.91 567.1 143.91 567.1 104.98"/>
							</g>
						</svg>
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

		seriesRecirc() {
			const recircHTML = '<div class="religion-recirc"><div class="religion-recirc__content"><h6>EXPLORE OTHER CHAPTERS</h6>' + this.tableOfContentsArticles() + '</div></div>'
			this.globalFooter.insertAdjacentHTML('beforebegin', recircHTML)
		},

		fullScreenTableOfContents() {
			let tableOfContents = `<div class="table-of-contents"><button class="closeBtn" aria-label="close table of contents"><svg><use xlink:href="#X"></use></svg></button><div class="table-of-contents-head"><img src="${this.siteBase}/${this.projectBase}/illustrations/floral-divider.svg" class="text-accent">TABLE OF CONTENTS<img src="${this.siteBase}/${this.projectBase}/illustrations/floral-divider.svg" class="text-accent"></div><div class="table-of-contents__content">${this.tableOfContentsArticles()}</div><div class="toTop">BACK TO TOP<svg><use xlink:href="#chevron"></use></svg></div><div class="rabbits"><img src="${this.siteBase}/${this.projectBase}/illustrations/rabbit.webp" class="left" alt="Illustration of rabbit facing table of contents"><img src="${this.siteBase}/${this.projectBase}/illustrations/rabbit.webp" class="right" alt="Illustration of rabbit facing table of contents"></div></div>`
			this.globalFooter.insertAdjacentHTML('beforebegin', tableOfContents)

			let toTop = document.querySelector('.toTop')
			let tableOfContentsContainer = document.querySelector('.table-of-contents')
			if (toTop && tableOfContentsContainer) {
				toTop.addEventListener('click', (e) => {
					tableOfContentsContainer.scrollTo(0, 0);
				})
			}

			let closeBtn = document.querySelector('.closeBtn')
			if (closeBtn) {
				closeBtn.addEventListener('click', (e) => {
					document.body.classList.remove('table-of-contents-open')
				})
			}
		},

		tableOfContentsArticles() {
			let tableOfContentsHTML = '';
			this.series.chapters.forEach((chapter, chapterIdx) => {
				const currentSeriesClass = this.chapterIdx === chapterIdx ? 'current' : ''
				tableOfContentsHTML += `<div class="section ${currentSeriesClass}"><h5>${chapter.name}</h5><div class="articles">`
				chapter.items.forEach((item, itemIdx) => {
					const isCurrentArticleClass = (this.articleIdx === itemIdx && this.chapterIdx === chapterIdx) ? 'current' : ''
					tableOfContentsHTML += `<a href="/2024/${item.slug}" class="article ${isCurrentArticleClass}"><div class="title"><p>${chapterIdx + 1}:${itemIdx + 1}</p><p><span>${item.title}</span></p></div><div class="religion">${item.religion}</div></a>`
				})
				tableOfContentsHTML += '</div></div>'
			})
			return tableOfContentsHTML
		},

		addContributorBylines() {
			this.globalFooter.insertAdjacentHTML('beforebegin', `<footer class="post-contributors__container">
					<div class="post-contributors"><p><strong>Director/Producers:</strong> Duy Linh Tu, Sebastian Tuinder</p>
						<p><strong>Executive Producers:</strong> Jacob Templin, Cengiz Yar, Anup Kaphle</p>
						<p><strong>Reporters:</strong> Annie Banerji, Almaas Masood</p>
						<p><strong>Associate Producer:</strong> Juanita Ceballos</p>
						<p><strong>Production Assistant:</strong> Debadrita Sur</p>
						<p><strong>Additional Camera:</strong> Priyanka Verma</p>
						<p><strong>Editors:</strong> Amruta Byatnal, Durga M Sengupta, Itika Sharma Punit</p>
						<p><strong>Fact Checker:</strong> Darya Marchenkova</p>
						<p><strong>Copy Editor:</strong> Mithila Phadke</p>
						<p><strong>Design:</strong> Joanne Lee</p>
						<p><strong>Motion Graphics:</strong> Karif Wat</p>
						<p><strong>Data Journalist:</strong> Diana Baptista</p>
					</div></footer>`)

		},

		moveFooterRecirc() {
			const footerRecirc = document.querySelector('.footer-recirc')
			if (footerRecirc) {
				footerRecirc.insertAdjacentHTML('afterbegin', `<div class="rabbits"><img src="${this.siteBase}/${this.projectBase}/illustrations/rabbit.webp" class="right" alt="Illustration of rabbit facing table of contents"></div>`)
				this.globalFooter.insertAdjacentElement('beforebegin', footerRecirc)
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

			let tableOfContentsBtn = document.querySelector('.religion-head__toc svg')
			if (tableOfContentsBtn) {
				tableOfContentsBtn.addEventListener('click', (e) => document.body.classList.add('table-of-contents-open'))
			}

			this.chapterNavListeners()

			this.bookmark.addEventListener('click', () => this.copyLink())
		},

		chapterNavListeners() {
			Array.from(this.chapterBtns).forEach(btn => btn.addEventListener('click', (e) => this.selectChapter(e.currentTarget)))
		},

		copyLink() {
			const copyContent = () => {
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
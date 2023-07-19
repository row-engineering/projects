import cafes from '../internet-cafes/data'
import headerImages from './header-images'
import ajax from '../../shared/utils/ajax'
import social from '../../shared/social'

(function () {

	const InternetCafes = {
		articles: [],
		loadedIdx: 0,		// to track the articles we've lazy-loaded
		currentIdx: 0,	// to track the article the reader is currently on
		loading: false,
		allLoaded: false,
		main: document.querySelector('main#content'),
		mastHed: document.querySelector('.masthead-eyebrow .story-headline'),
		headerContainer: document.querySelector('.post-header'),
		endOfPage: document.getElementById('bottom-article-recirc'),

		fetchFeed() {
			let feedPath = '/feed/series/internet-cafes/json'
			const env = window._row.env
			if (env) {
				feedPath = '/wp-content/projects/2023/internet-cafes/articles.' + env + '.json'
			}
			ajax(feedPath, this.getArticles.bind(this), () => { console.log('Unable to load other articles in series') })
		},

		getArticles(responseText) {
			let response
			try {
				response = JSON.parse(responseText)
			} catch (e) {
				console.warn('Unable to load articles in series')
			}

			if (response) {
				const articles = response.items
				if (articles) {
					this.init(articles)
				}
			}
		},

		init(articles) {
			window.addEventListener('imagesloaded', () => document.body.classList.add('internet-cafes'))
			
			this.addCustomHeader()
			this.initHistory()
			this.saveArticlesData(articles)
			this.addCustomNav()
			this.addEventListeners()
			this.loadNextArticle()
		},

		/**********
		 * HEADER *
		 **********/

		addCustomHeader() {
			this.insertHeaderPhotos()
			this.insertCustomHed()
			//window.addEventListener('throttledscroll', () => )
			//window.addEventListener('load', () => this.loadImages())
			this.headerMedia = this.headerContainer.querySelector('.post-header__image')
			this.headerImages = this.headerMedia.querySelectorAll('.internet-cafes__header-image, .internet-cafes__header-text')
			//this.unblurImages()
		},

		insertHeaderPhotos() {
			const headerMediaContainer = document.querySelector('.post-header__image .image__wrapper')
			if (headerMediaContainer) {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				const path = `${base}/wp-content/projects/2023/internet-cafes--landing/assets`

				let totalImgs = 0
				let imagesHTML = ''
				headerImages.forEach((m, i) => {
					imagesHTML += `
					<div class="internet-cafes__header-image">
						<img src="${path}/${m.path}">
					</div>
					`

					if (i/2 < cafes.length && i % 2 === 1) {
						let x = Math.round(i / 2) - 1
						console.log(x)
						imagesHTML += `
						<h3 class="internet-cafes__header-text palette-${cafes[x].palette}" data-order=${x}>${cafes[x].place}</h3>
						`
					}

					totalImgs++
				})

				headerMediaContainer.innerHTML = imagesHTML

				let totalLoaded = 0
				const images = headerMediaContainer.querySelectorAll('img')
				images.forEach(img => {
					if (img.complete) {
						totalLoaded++
					} else {
						img.addEventListener('load', () => {
							totalLoaded++
							if (totalLoaded === totalImgs) {
								const customEvent = new Event('imagesloaded')
								window.dispatchEvent(customEvent)
							}
						})
					}
				})

				if (totalLoaded === totalImgs) {
					const customEvent = new Event('imagesloaded')
					window.dispatchEvent(customEvent)
				}
			}
		},

		unblurImages() {
			const fadein = function(entries) {
				entries.forEach((entry) => {
					const el = entry.target
					if (entry.intersectionRatio !== 1) {
					el.style.opacity = 0
					el.style.filter = 'blur(1.5rem)'
					} else if (entry.intersectionRatio){
					el.style.opacity = 1
					el.style.filter = 'blur(0)'
					}
				})
				}
				const observer = new IntersectionObserver((entries) => fadein(entries), { rootMargin: '10% 0px -20%', threshold: 1 })

				this.headerImages.forEach((img) => {
						observer.observe(img)
					})
				/*
			const size = Math.abs(this.headerMedia.getBoundingClientRect().bottom)
			const increment = size / 240
			this.headerImages.forEach(image => {
				const order = image.getAttribute('data-order') || (Math.random() * 10)
				if (order === '0' || Math.abs(this.headerMedia.getBoundingClientRect().top) > (increment * order)) {
					image.style.opacity = 1
					image.style.filter = 'blur(0)'
				} else {
					image.style.opacity = 0
					image.style.filter = 'blur(1.5rem)'
				}
			})*/
		},

		loadImages() {
			this.headerImages.forEach(image => {
				const order = image.getAttribute('data-order') || (Math.random() * 10)
				if (order === '0') {
					image.style.opacity = 1
					image.style.filter = 'blur(0)'
				}
			})
		},

		insertCustomHed() {
			const hed = document.querySelector('.post-header__text__title')
			if (hed) {
				hed.innerHTML = `
				<span class="prefix">A look at the world's last</span>
				<span>internet cafes</span>
			`
			}
		},
		/**************
		 * NAVIGATION *
		 **************/

		addCustomNav() {
			const siteMenu = document.getElementById('hamburger-menu')
			if (siteMenu) {
				const nav = `
				<div class="internet-cafes__nav">
					<div class="internet-cafes__nav-header">
						<div class="internet-cafes__nav-header__wrapper">
							<button class="internet-cafes__nav-toggle" aria-label="Toggle Table of Contents">
								<span class="cafe">${this.getTOCHeader(this.articles[this.currentIdx])}</span>
								<svg><use xlink:href='#chevron'></use></svg>
							</button>
							<div class="internet-cafes__nav-social">
								<span>Share</span>
								<div>
									${this.getShareTools()}
								</div>
							</div>
						</div>
					</div>
					<div class="internet-cafes__nav-menu">
						<div class="internet-cafes__toc">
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

				this.tocHeading = document.querySelector('.internet-cafes__nav .cafe')
				this.tocItems = document.querySelectorAll('.internet-cafes__toc li')
				this.shareBtnsContainer = document.querySelector('.internet-cafes__nav-social div')
			}
		},

		getTOCHeader(article) {
			let header
			if (article.place && article.country) {
				const loc = article.place + ', ' + article.country
				header = `<strong>${loc}</strong>`
			} else {
				header = `<strong>${article.hed}</strong>`
			}

			return header
		},

		getNavigation() {
			let articleLinks = ''
			this.articles.forEach(a => {
				const text = this.getTOCHeader(a)
				const selectedClass = a.path.indexOf(location.pathname) > -1 ? 'selected' : ''
				articleLinks += `<li class="internet-cafes__toc-item ${selectedClass}"><a class="cafe" href="${a.path}">${text}</a></li>`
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

		saveArticlesData(articles) {
			articles.forEach(article => {
				const matchingCafe = cafes.filter((m) => m.country === article.metadata.country.label)

				if (matchingCafe && matchingCafe.length > 0) {
					const cafe = matchingCafe[0]
					const domain = location.href.match('.([a-z]+)\/')[1];
					const path = article.link.replace(new RegExp('(http(s)?:\/\/)?restofworld.' + `(${domain})`), '')
					this.articles.unshift({
						path,
						id: article.id,
						hed: article.title,
						place: cafe.place,
						country: cafe.country,
						cafe: cafe.cafe,
						palette: cafe.palette,
						loaded: false,
						el: false
					})
				}
			})

			this.articles.unshift({
				path: location.pathname,
				id: _row.id,
				hed: 'Introduction',
				place: false,
				country: false,
				cafe: false,
				palette: '20',
				loaded: true,
				el: document.querySelector('article.post')
			})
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
			const content = div.querySelector('article.post')
			this.articles[this.loadedIdx].el = content

			this.addCustomKicker()
			this.photogByline()
			this.modifyGalleryCaptions()
			content.classList.add(`palette-${this.articles[this.loadedIdx].palette}`)

			this.articles[this.loadedIdx - 1].el.classList.remove('loading-next')
			this.endOfPage.insertAdjacentElement('beforebegin', content)

			this.fadeInImages(content)
			LazyLoad.observe(content)
			Sharing.customize(content)

			this.loading = false
		},

		addCustomKicker() {
			const place = this.articles[this.loadedIdx].place
			const kicker = `<h5 class="post-header__text__cafe">${place}</h5>`
			const hed = this.articles[this.loadedIdx].el.querySelector('.post-header')
			hed.insertAdjacentHTML('afterbegin', kicker)
		},

		photogByline() {
			const postHeader = this.articles[this.loadedIdx].el.querySelector('.post-header')
			if (postHeader) {
				const byline = this.articles[this.loadedIdx].el.querySelector('.post-subheader__byline')
				if (byline) {
					byline.innerHTML = byline.innerHTML.replace(' and ', '<br>Photography by ')
				}
			}
		},

		modifyGalleryCaptions() {
			const galleryCaptions = this.articles[this.loadedIdx].el.querySelectorAll('.gallery__caption')
			galleryCaptions.forEach(c => c.innerHTML = `<span>${c.innerHTML}</span>`)
		},

		fadeInImages(articleEl) {
			const fadein = function (entries) {
				entries.forEach((entry) => {
					if (entry.intersectionRatio === 0) {
						return false
					} else {
						const el = entry.target
						el.classList.add('fadein')
						observer.unobserve(el)
					}
				})
			}
			const observer = new IntersectionObserver((entries) => fadein(entries), { threshold: .25, rootMargin: '0px 0px' })

			const imgs = articleEl.querySelectorAll('.post-content .image')
			imgs.forEach((s) => observer.observe(s))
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
			const pageTitle = article.hed
			this.mastHed.innerHTML = article.hed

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

			document.documentElement.className = `palette-${article.palette}`
			article.el.classList.add('post--active')
		},

		updateNav() {
			this.tocHeading.innerHTML = this.getTOCHeader(this.articles[this.currentIdx])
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

			const navToggle = document.querySelector('.internet-cafes__nav-toggle')
			if (navToggle) {
				navToggle.addEventListener('click', () => document.body.classList.toggle('internet-cafes--nav-open'))
			}

			const navClose = document.querySelector('.internet-cafes__nav-close')
			if (navClose) {
				navClose.addEventListener('click', () => document.body.classList.remove('internet-cafes--nav-open'))
			}

			const navBG = document.querySelector('.nav__background')
			if (navBG) {
				navBG.addEventListener('click', () => document.body.classList.remove('internet-cafes--nav-open'))
			}
		}
	}

	InternetCafes.fetchFeed()

}())
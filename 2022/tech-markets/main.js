// https://restofworld.org/2022/tech-markets/

import markets from './data'
import ajax from '../../shared/utils/ajax'
import social from '../../shared/social'

(function() {

  const TechMarkets = {
    
    articles: [],
		loadedIdx: -1,	// to track the articles we've lazy-loaded
		currentIdx: -1,	// to track the article the reader is currently on
    loading: false,
    allLoaded: false,
    main: document.querySelector('main#content'),
		mastHed: document.querySelector('.masthead-eyebrow .story-headline'),
		topHeader: document.querySelector('.post-header'),
    endOfPage: document.getElementById('bottom-article-recirc'),

    fetchFeed() {
      let feedPath = '/feed/series/tech-markets/json'
      const env = window._row.env
      if (env) {
        feedPath = '/wp-content/projects/2022/tech-markets/articles.' + env + '.json'
      }
      ajax(feedPath, this.getArticles.bind(this), () => { console.log('Unable to load other articles in series') } )
    },

    getArticles(responseText) {
      let response
      try {
        response = JSON.parse(responseText)
      } catch(e) {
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
      this.customMarkup()
			this.fadeInImages(document)
      this.initHistory()
      this.initArticleLazyLoading(articles)
      this.addEventListeners()

      document.body.classList.add('tech-markets', 'shadow-ban')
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
				const matchingMarket = markets.filter((m) => m.country === article.metadata.country.label)
				if (matchingMarket) {
					const market = matchingMarket[0]
          const domain = location.href.match('.([a-z]+)\/')[1];
          const path = article.link.replace(new RegExp('(http(s)?:\/\/)?restofworld.' + `(${domain})`), '')
					this.articles.unshift({
						path,
						id: article.id,
						hed: article.title,
						city: market.city,
						country: market.country,
						market: market.market,
						palette: market.palette,
						loaded: false,
						el: false
					})
				}
      })
    },

    setInitialIdx() {
      for (let i = 0, l = this.articles.length; i < l; i++) {
        if (this.articles[i].path === location.pathname) {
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
      document.documentElement.className = `palette-${this.articles[this.loadedIdx].palette}`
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
      this.articles[this.loadedIdx].el = content

			this.addKicker(content)
			this.photogByline(content)
			this.modifyGalleryCaptions(content)
			content.classList.add(`palette-${this.articles[this.loadedIdx].palette}`)

			const prevIdx = this.loadedIdx > 0 ? this.loadedIdx - 1 : this.articles.length - 1
			this.articles[prevIdx].el.classList.remove('loading-next')
      this.endOfPage.insertAdjacentElement('beforebegin', content)

			this.fadeInImages(content)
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

      gtag('event', 'Dynamic PV', {
        'event_category': 'Infinite Scroll - Package',
        'event_label': location.pathname,
        'value': this.currentIdx + 1
      })

			// if we're still on the same article after 10 sec, not speed-scrolling, send a 'quality pageview'
			const prevArticle = pageTitle
			setTimeout(() => {
				if (prevArticle === document.title) {
					gtag('event', 'Engaged PV', {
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
			!r.inView(this.topHeader) ? document.body.classList.add('show-nav') : document.body.classList.remove('show-nav')
		},

    /*****************
     * CUSTOM MARKUP *
     *****************/

    customMarkup() {
			const idxMatch = markets.findIndex((m) => m.country === _row.country[0])
      if (idxMatch) {
				const city = markets[idxMatch].city
				const market = markets[idxMatch].market
      	this.addKicker(document, city, market)
			}
			this.photogByline(document)
      this.modifyGalleryCaptions(document)
    },

		/**
		 * When we call the following three functions from customMarkup, this.articles hasn't been set yet,
		 * so we can't rely on this.articles[this.loadedIdx].el and need to pass the element instead.
		 */

    addKicker(articleEl, city = this.articles[this.loadedIdx].city, market = this.articles[this.loadedIdx].market) {
			const hed = articleEl.querySelector('h1')
			const kicker = `<h5 class="post-header__text__market">${city}: ${market}</h5>`
			hed.insertAdjacentHTML('beforebegin', kicker)
    },

		photogByline(articleEl) {
			const postHeader = articleEl.querySelector('.post-header')
      if (postHeader) {
        const byline = articleEl.querySelector('.post-subheader__byline')
        if (byline) {
					byline.innerHTML = byline.innerHTML.replace(' and ', '<br>Photography by ')
        }
      }
		},

    modifyGalleryCaptions(articleEl) {
      const galleryCaptions = articleEl.querySelectorAll('.gallery__caption')
      galleryCaptions.forEach(c => c.innerHTML = `<span>${c.innerHTML}</span>`)
    },

    addCustomNav() {
			const siteMenu = document.getElementById('hamburger-menu')
			if (siteMenu) {
      	const nav = `
					<div class="tech-markets__nav">
						<div class="tech-markets__nav-header">
							<div class="tech-markets__nav-header__wrapper">
								<button class="tech-markets__nav-toggle" aria-label="Toggle Table of Contents">
									<span class="market">${this.getTOCHeader(this.articles[this.currentIdx])}</span>
									<svg><use xlink:href='#chevron'></use></svg>
								</button>
								<div class="tech-markets__nav-social">
									<span>Share</span>
									<div>
										${this.getShareTools()}
									</div>
								</div>
							</div>
						</div>
						<div class="tech-markets__nav-menu">
							<div class="tech-markets__toc">
								<ul>
									<li class="tech-markets__toc-item"><a class="market" href="/2022/tech-markets"><strong>Introduction</strong></a></li>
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

				this.tocHeading = document.querySelector('.tech-markets__nav .market')
				this.tocItems = document.querySelectorAll('.tech-markets__toc li')
				this.shareBtnsContainer = document.querySelector('.tech-markets__nav-social div')
			}
		},

		getTOCHeader(article) {
			const loc = article.city !== article.country ? `${article.city}, ${article.country}` : article.city
			return `<strong>${loc}</strong>: ${article.market}`
		},

    getNavigation() {
			let articleLinks = ''
			this.articles.forEach(a => {
				const text = this.getTOCHeader(a)
				const selectedClass = a.path.indexOf(location.pathname) > -1 ? 'selected' : ''
				articleLinks += `<li class="tech-markets__toc-item ${selectedClass}"><a class="market" href="${a.path}">${text}</a></li>`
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

    /*******************
     * EVENT LISTENERS *
     *******************/

    addEventListeners() {

      window.addEventListener('throttledscroll', () => this.onScroll())

      window.addEventListener('popstate', (e) => this.manageHistory(e))

      const navToggle = document.querySelector('.tech-markets__nav-toggle')
      if (navToggle) {
        navToggle.addEventListener('click', () => document.body.classList.toggle('tech-markets--nav-open'))
      }

      const navClose = document.querySelector('.tech-markets__nav-close')
      if (navClose) {
        navClose.addEventListener('click', () => document.body.classList.remove('tech-markets--nav-open'))
      }

      const navBG = document.querySelector('.nav__background')
      if (navBG) {
        navBG.addEventListener('click', () => document.body.classList.remove('tech-markets--nav-open'))
      }
    },

		fadeInImages(articleEl) {
			const fadein = function(entries) {
        entries.forEach((entry) => {
          if (entry.intersectionRatio === 0) {
            return false
          } else {
            const el = entry.target
            el.classList.remove('invisible')
            observer.unobserve(el)
          }
        })
      }
      const observer = new IntersectionObserver((entries) => fadein(entries), { threshold: .25, rootMargin: '0px 0px' })

			const imgs = articleEl.querySelectorAll('.post-content .image')
      imgs.forEach((img) => {
				img.classList.add('invisible')
				observer.observe(img)
			})
		},
  }

  TechMarkets.fetchFeed()

}())
import markets from '../tech-markets/data'
import ajax from '../../shared/utils/ajax'

(function() {

  const TechMarkets = {
		header: {
			frameIdx: 0,
			paused: true,
			playback: false
		},
    articles: [],
		idx: 0,
    loading: false,
    allLoaded: false,
    main: document.querySelector('main#content'),
    endOfPage: document.getElementById('bottom-article-recirc'),

    fetchFeed() {
      const feedPath = '/feed/series/tech-markets/json'
      ajax(feedPath, this.getArticles.bind(this), () => { console.warn('Unable to load articles in series') } )
    },

    getArticles(responseText) {
			let response
      try {
        response = JSON.parse(responseText)
      } catch(e) {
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
			this.addCustomMarkup()
      this.initHistory()
      this.saveArticlesData(articles)
      this.addEventListeners()
			this.loadNextArticle()

      document.body.classList.add('tech-markets')
    },

    /*****************
     * CUSTOM MARKUP *
     *****************/

    addCustomMarkup() {
			this.headerMarkup()
			// this.insertTOC()
			this.saveSelectors()
			this.initHeader()
    },

		headerMarkup() {
			this.insertHeaderSlides()
			this.insertCustomHed()
		},

		insertHeaderSlides() {
			// NOTE: header video images need to be cropped to 16:9 to match header image (so the content doesn't shift)
			const headerMediaContainer = document.querySelector('.post-header__image .image__wrapper')
			if (headerMediaContainer) {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				const imagesPath = `${base}/wp-content/uploads/2022/11`

				let imagesHTML = ''
				markets.forEach(m => {
					const src = `${imagesPath}/${m.image}-768x432.jpg`
					const srcset = `${imagesPath}/${m.image}-768x432.jpg 768w, ${imagesPath}/${m.image}-1600x900.jpg 1600w, ${imagesPath}/${m.image}-2800x1575.jpg 2800w`
					imagesHTML += `
						<img class="tech-markets__header-image hidden" src="${src}" srcset="${srcset}" sizes="100vw" alt="Photo of ${m.market} in ${m.city}">
					`
				})

				headerMediaContainer.innerHTML = imagesHTML
			}
		},

		insertCustomHed() {
			const hed = document.querySelector('.post-header__text__title')
			if (hed) {
				hed.innerHTML = `
					<span class="prefix">This is what a tech market looks like in</span>
					<span class="city"><span></span></span>
				`
			}
		},

		saveSelectors() {
			this.headerMedia = document.querySelector('.post-header__image')
			this.headerImages = this.headerMedia.querySelectorAll('.tech-markets__header-image')
			this.city = document.querySelector('.post-header__text__title .city span')
			this.dek = document.querySelector('.post-header__text__dek')
		},

		initHeader() {
			this.totalMarkets = markets.length

			if (this.headerImages && this.city && this.dek) {
				this.updateHeaderText()

				const headerText = document.querySelector('.post-header__text')
				headerText.classList.add('unhide')

				this.headerImages[0].classList.remove('hidden')

				this.startHeaderSlideshow()
			}
		},

		startHeaderSlideshow() {
			this.header.playback = setInterval(() => this.headerSlideshow(), 2000)
		},

		pauseHeaderSlideshow() {
			clearInterval(this.header.playback)
			this.header.playback = false
		},

		headerSlideshow() {
			if (this.header.playback) {
				this.headerImages[this.header.frameIdx].classList.add('hidden')
				this.header.frameIdx = this.header.frameIdx === this.totalMarkets - 1 ? 0 : this.header.frameIdx + 1
				this.headerImages[this.header.frameIdx].classList.remove('hidden')
				this.updateHeaderText()
			}
		},

		updateHeaderText() {
			const frame = markets[this.header.frameIdx]
			this.city.innerText = frame.city
			this.dek.innerText = frame.market
		},

		pauseOOVHeader() {
			const inView = r.inView(this.headerMedia)
			if (inView && !this.header.playback) {
				this.startHeaderSlideshow()
			} else if (this.header.playback && !inView) {
				this.pauseHeaderSlideshow()
			}
		},

		 insertTOC() {
      const siteMenu = document.getElementById('hamburger-menu')
      if (siteMenu) {
        let articleLinks = ''
        this.articles.forEach(a => {
          const selectedClass = a.path === location.pathname ? 'selected' : ''
          articleLinks += `<li class="tech-markets__toc-item ${selectedClass}"><a href="${a.path}">${a.hed}</a></li>`
        })

        const nav = `
          <div class="tech-markets__nav">
            <div class="tech-markets__nav-header">
              <div class="tech-markets__nav-header__wrapper">
                <button class="tech-markets__nav-toggle meta" aria-label="Toggle Table of Contents">
                  How to Buy
                  <svg><use xlink:href='#chevron'></use></svg>
                </button>
                <button class="tech-markets__nav-close" aria-label="Close Table of Contents">
                  <svg><use xlink:href="#X"></use></svg>
                </button>
              </div>
            </div>
            <div class="tech-markets__nav-menu">
              <div class="tech-markets__toc">
                <ul>
                  ${articleLinks}
                </ul>
              </div>
            </div>
          </div>
        `
        siteMenu.insertAdjacentHTML('afterend', nav)

        this.tocItems = document.querySelectorAll('.tech-markets__toc li')
      }
    },

    /****************
     * LAZY-LOADING *
     ****************/

    saveArticlesData(articles) {
      articles.forEach(article => {
				const matchingMarket = markets.filter((m) => m.country === article.metadata.country.label)
				if (matchingMarket) {
					const market = matchingMarket[0]
					const path = article.link.replace(/(https?:\/\/)?(restofworld\.(test|xyz|org))/, '')
					this.articles.unshift({
						path,
						id: article.id,
						hed: article.title,
						city: market.city,
						market: market.market,
						palette: market.palette,
						loaded: false,
						el: false
					})
				}
      })

			this.articles.unshift({
				path: location.pathname,
				id: _row.id,
				hed: 'Tech Markets',
				city: false,
				market: false,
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
			if (this.idx + 1 < this.articles.length) {
				this.articles[this.idx].el.classList.add('loading-next')
				
				this.idx++
				this.loading = true

        const nextArticlePath = this.articles[this.idx].path
        ajax(nextArticlePath, this.insertContent.bind(this))
			} else {
        this.allLoaded = true
      }
    },

    insertContent(response) {
      const div = document.createElement('div')
      div.innerHTML = response
      const content = div.querySelector('article.post')
      this.articles[this.idx].el = content

			this.addCustomKicker()
			this.photogByline()
			this.modifyGalleryCaptions()
			content.classList.add(`palette-${this.articles[this.idx].palette}`)
			
			this.articles[this.idx - 1].el.classList.remove('loading-next')
      this.endOfPage.insertAdjacentElement('beforebegin', content)
			
			this.fadeInImages(content)
      LazyLoad.observe(content)
      Sharing.customize(content)

      this.loading = false
    },

		addCustomKicker() {
			const city = this.articles[this.idx].city
			const market = this.articles[this.idx].market
			const kicker = `<h5 class="post-header__text__market">${city}: ${market}</h5>`
			const hed = this.articles[this.idx].el.querySelector('h1')
			hed.insertAdjacentHTML('beforebegin', kicker)
		},

		photogByline() {
			const postHeader = this.articles[this.idx].el.querySelector('.post-header')
      if (postHeader) {
        const byline = this.articles[this.idx].el.querySelector('.post-subheader__byline')
        if (byline) {
					byline.innerHTML = byline.innerHTML.replace(' and ', '<br>Photography by ')
        }
      }
		},

		modifyGalleryCaptions() {
      const galleryCaptions = this.articles[this.idx].el.querySelectorAll('.gallery__caption')
      galleryCaptions.forEach(c => c.innerHTML = `<span>${c.innerHTML}</span>`)
    },

		fadeInImages(articleEl) {
			const fadein = function(entries) {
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
            this.updateCurrentArticle(article)
            this.manageReadingState(article)
            // this.updateTOC()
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
				page_title: pageTitle,
				page_location: location.href,
				page_path: location.pathname,
			})
			gtag('event', `Dynamic PV - ${r.isMobile() ? 'Mobile' : 'Desktop'}`, {
				'event_category': 'DPV - Tech Markets',
				'event_label': location.pathname,
				'value': this.idx + 1
			})

			// if we're still on the same article after 10 sec, not speed-scrolling, send a 'quality pageview'
			const prevArticle = pageTitle
			setTimeout(() => {
				if (prevArticle === document.title) {
					gtag('event', `Engaged PV - ${r.isMobile() ? 'Mobile' : 'Desktop'}`, {
						'event_category': 'DPV - Tech Markets',
						'event_label': location.pathname,
						'value': this.idx + 1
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
        this.updateTOC()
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

    updateTOC() {
      this.tocItems.forEach(item => {
        const link = item.querySelector('a')
        if (item.classList.contains('selected')) {
          item.classList.add('visited')
        }
        link.href.indexOf(location.pathname) > -1 ? item.classList.add('selected') : item.classList.remove('selected')
      })
    },

    /*******************
     * EVENT LISTENERS *
     *******************/

    addEventListeners() {

			document.addEventListener('visibilitychange', () => {
				document.hidden ? this.pauseHeaderSlideshow() : this.startHeaderSlideshow()
			})

      window.addEventListener('throttledscroll', () => {
				this.pauseOOVHeader()
				this.infiniteScroll()
			})

      window.addEventListener('popstate', (e) => this.manageHistory(e))

      // const navToggle = document.querySelector('.tech-markets__nav-toggle')
      // if (navToggle) {
      //   navToggle.addEventListener('click', () => document.body.classList.toggle('tech-markets-nav-open'))
      // }

      // const navClose = document.querySelector('.tech-markets__nav-close')
      // if (navClose) {
      //   navClose.addEventListener('click', () => document.body.classList.remove('tech-markets-nav-open'))
      // }

      // const navBG = document.querySelector('.nav__background')
      // if (navBG) {
      //   navBG.addEventListener('click', () => document.body.classList.remove('tech-markets-nav-open'))
      // }
    }
  }

  TechMarkets.fetchFeed()

}())
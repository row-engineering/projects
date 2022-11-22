import ajax from '../../shared/utils/ajax'

(function() {

  const TechMarkets = {
		markets: {
      'tokyo': {
				city: 'Tokyo',
				market: 'Akihabara',
			},
      'jakarta': {
				city: 'Jakarta',
				market: 'Glodok',
			},
      'hong-kong': {
				city: 'Hong Kong',
				market: 'Shan Shui Po / Golden Computer Center',
			},
      'bangalore': {
				city: 'Bangalore',
				market: 'SP Road',
			},
      'mexico-city': {
				city: 'CDMX',
				market: 'El bazar de Lomas Verdes',
			},
      'sao-paulo': {
				city: 'São Paulo',
				market: 'Santa Ifigênia',
			},
      'lagos': {
				city: 'Lagos',
				market: 'Computer Village'
			},
      'taipei': {
				city: 'Taipei',
				market: 'Guanghua Digital Plaza',
			},
    },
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
			this.insertHeaderVideo()
			this.insertCustomHed()
		},

		insertHeaderVideo() {
			// NOTE: header video images need to be cropped to 16:9 to match header image (so the content doesn't shift)
			const headerMedia = document.querySelector('.post-header__image')
			if (headerMedia) {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				const videoPath = `${base}/wp-content/uploads/2022/11/tech-markets-header-vid.mp4`
				const videoHTML = `
					<div class="tech-markets__video" id="featured-video-player">
						<video width="100%" height="100%" muted loop src="${videoPath}"></video>
					</div>
				`
				headerMedia.insertAdjacentHTML('beforeend', videoHTML)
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
			this.headerVideo = document.querySelector('.tech-markets__video video')
			this.city = document.querySelector('.post-header__text__title .city span')
			this.dek = document.querySelector('.post-header__text__dek')
		},

		initHeader() {
			this.totalMarkets = Object.keys(this.markets).length

			if (this.headerVideo && this.city && this.dek) {
				this.updateHeaderText()

				const headerText = document.querySelector('.post-header__text')
				headerText.classList.add('unhide')

				if (this.headerVideo.readyState === 3) {
					this.startHeaderSlideshow()
				} else {
					this.headerVideo.addEventListener('canplay', () => this.startHeaderSlideshow(), { once: true })
				}
			}
		},

		startHeaderSlideshow() {
			// when we're restarting the video, reset to the beginning of the current frame to keep image timed with the text
			this.headerVideo.currentTime = Math.floor(this.headerVideo.currentTime)
			this.headerVideo.play()
			this.header.paused = false
			this.header.playback = setInterval(() => this.headerSlideshow(), 1000)
		},

		pauseHeaderSlideshow() {
			clearInterval(this.header.playback)
			this.headerVideo.pause()
			this.header.paused = true
			this.header.playback = false
		},

		headerSlideshow() {
			if (!this.header.paused) {
				this.headerVideo.pause()
				this.header.paused = true
				setTimeout(() => {
					if (this.header.playback) {
						this.headerVideo.play()
						this.header.paused = false
						this.header.frameIdx = this.header.frameIdx === this.totalMarkets - 1 ? 0 : this.header.frameIdx + 1
						this.updateHeaderText()
					}
				}, 3000)
			}
		},

		updateHeaderText() {
			const frame = Object.keys(this.markets)[this.header.frameIdx]
			this.city.innerText = this.markets[frame].city
			this.dek.innerText = this.markets[frame].market
		},

		pauseOOVHeader() {
			const inView = r.inView(this.headerVideo)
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
        const path = article.link.replace(/(https?:\/\/)?(restofworld\.(test|xyz|org))/, '')
        if (article.id) {
          this.articles.unshift({
            id: article.id,
            path: path,
            hed: article.title,
            loaded: false,
            el: false
          })
        }
      })

			this.articles.unshift({
				id: _row.id,
				path: location.pathname,
				hed: 'Tech Markets',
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
			this.modifyGalleries()

      this.endOfPage.insertAdjacentElement('beforebegin', content)

      LazyLoad.observe(content)
      Sharing.customize(content)

      this.loading = false
    },

		addCustomKicker() {
			const city = Object.keys(this.markets).filter(k => this.articles[this.idx].path.indexOf(k) > -1)
			const market = city ? this.markets[city[0]].market : ''
			const kicker = `<h5 class="post-header__text__market">${this.markets[city[0]].city}: ${market}</h5>`
			const hed = this.articles[this.idx].el.querySelector('h1')
			hed.insertAdjacentHTML('beforebegin', kicker)
		},

		modifyGalleries() {
      const galleryCaptions = this.articles[this.idx].el.querySelectorAll('.gallery__caption')
      galleryCaptions.forEach(c => c.innerHTML = `<span>${c.innerHTML}</span>`)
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

      window.addEventListener('throttledscroll', () => {
				this.pauseOOVHeader()
				this.infiniteScroll()
			})

			document.addEventListener('visibilitychange', () => {
				document.hidden ? this.pauseHeaderSlideshow() : this.startHeaderSlideshow()
			})

      // window.addEventListener('popstate', (e) => this.manageHistory(e))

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
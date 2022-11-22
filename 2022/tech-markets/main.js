import ajax from '../../shared/utils/ajax'

(function() {

  const TechMarkets = {
    markets: {
      'jakarta': 'Glodok',
      'hong-kong': 'Shan Shui Po / Golden Computer Center',
      'mexico-city': 'El bazar de Lomas Verdes',
      'tokyo': 'Akihabara',
      'bangalore': 'SP Road',
      'taipei': 'Guanghua Digital Plaza',
      'lagos': 'Computer Village'
    },
    articles: [],
		idx: -1,
    loading: false,
    allLoaded: false,
    main: document.querySelector('main#content'),
    endOfPage: document.getElementById('bottom-article-recirc'),

    fetchFeed() {
      const feedPath = '/feed/series/tech-markets/json'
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
      this.initHistory()
      this.initArticleLazyLoading(articles)
      this.addEventListeners()

      document.body.classList.add('tech-markets')
    },

    /****************
     * LAZY-LOADING *
     ****************/

    initArticleLazyLoading(articles) {
      this.saveArticlesData(articles)
      this.setInitialIdx()
      this.setInitialArticleData()
      this.reorderArticles()
    },

    saveArticlesData(articles) {
      articles.forEach(article => {
        const path = article.link.replace(/(https?:\/\/)?(restofworld\.(test|xyz|org))/, '')
        if (article.id) {
          const city = Object.keys(this.markets).filter(k => article.link.indexOf(k) > -1)
          const kicker = city ? this.markets[city[0]] : ''
          this.articles.unshift({
            id: article.id,
            path: path,
            hed: article.title,
						city: city[0],
            kicker,
            loaded: false,
            el: false
          })
        }
      })
    },

    setInitialIdx() {
      for (let i = 0, l = this.articles.length; i < l; i++) {
        if (this.articles[i].path === location.pathname) {
          this.idx = i
          break
        }
      }

      if (this.idx < 0) {
        throw 'Could not find current article within collection'
      }
    },

    setInitialArticleData() {
      this.articles[this.idx].loaded = true
      this.articles[this.idx].el = document.getElementById(`post-${this.articles[this.idx].id}`)
      this.articles[this.idx].el.classList.add('post--active')
    },

    reorderArticles() {
      const rearr = this.articles.slice(this.idx).concat(this.articles.slice(0, this.idx))
      this.articles = rearr
      this.idx = 0
    },

    onScroll() {
      if (!this.loading && !this.allLoaded && this.endOfPage.getBoundingClientRect().top < innerHeight * 3) {
        this.loadNextArticle()
      }
      this.findCurrentArticle()
    },

    loadNextArticle() {
      this.idx = this.articles[this.idx + 1] ? this.idx + 1 : 0

      if (!this.articles[this.idx].loaded) {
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

			this.addKicker(content, this.articles[this.idx].city)

      this.endOfPage.insertAdjacentElement('beforebegin', content)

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
            this.updateCurrentArticle(article)
            this.manageReadingState(article)
            // this.updateTOC()
            break
          }
        }
      }
    },

    updateCurrentArticle(article) {
      const pageTitle = `${article.hed}`
      const navigating = this.navigating || false

      if (!navigating) {
        history.pushState({ article: article.hed }, '', article.path)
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
        'event_category': 'Tech Markets',
        'event_label': location.pathname,
        'value': this.idx + 1
      })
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

    /*****************
     * CUSTOM MARKUP *
     *****************/

    customMarkup() {
			const city = Object.keys(this.markets).filter(k => location.pathname.indexOf(k) > -1)
      if (city) {
      	this.addKicker(document, city[0])
			}
      this.modifyGalleries()
      // this.addTableOfContents()
    },

    addKicker(articleEl, city) {
			const hed = articleEl.querySelector('h1')
			const kicker = `<h5 class="post-header__text__market">${this.getKicker(city)}</h5>`
			hed.insertAdjacentHTML('beforebegin', kicker)
    },

    getKicker(city) {
      const capitalize = function(string) {
        return string.charAt(0).toUpperCase() + string.slice(1)
      }
      const cityDisplay = city.split('-').map(w => capitalize(w)).join(' ')
      return `${cityDisplay}: ${this.markets[city]}`
    },

    modifyGalleries() {
      const galleryCaptions = document.querySelectorAll('.gallery__caption')
      galleryCaptions.forEach(c => c.innerHTML = `<span>${c.innerHTML}</span>`)
    },

    addTableOfContents() {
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
                  Tech Markets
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

    /*******************
     * EVENT LISTENERS *
     *******************/

    addEventListeners() {

      window.addEventListener('throttledscroll', () => this.onScroll())

      window.addEventListener('popstate', (e) => this.manageHistory(e))

      const navToggle = document.querySelector('.tech-markets__nav-toggle')
      if (navToggle) {
        navToggle.addEventListener('click', () => document.body.classList.toggle('tech-markets-nav-open'))
      }

      const navClose = document.querySelector('.tech-markets__nav-close')
      if (navClose) {
        navClose.addEventListener('click', () => document.body.classList.remove('tech-markets-nav-open'))
      }

      const navBG = document.querySelector('.nav__background')
      if (navBG) {
        navBG.addEventListener('click', () => document.body.classList.remove('tech-markets-nav-open'))
      }
    }
  }

  TechMarkets.fetchFeed()

}())
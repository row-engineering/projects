// https://restofworld.org/2021/the-global-gig-workers/

import ajax from '../../shared/utils/ajax'

(function() {

  const GigWorkers = {
    articles: [],
    loading: false,
    allLoaded: false,
		main: document.querySelector('main#content'),
		mastHed: document.querySelector('.masthead-eyebrow .story-headline'),
    endOfPage: document.getElementById('bottom-article-recirc'),

    fetchFeed() {
      const feedPath = '/feed/series/life-as-a-gig-worker/json'
      ajax(feedPath, this.getArticles.bind(this), () => { console.log('Unable to load other articles in series') } )
    },

    getArticles(responseText) {
      try {
        const response = JSON.parse(responseText)
        const articles = response.items
        if (articles) {
          this.init(articles)
        }
      } catch(e) {
        console.log('Unable to load other articles in series')
      }
    },

    init(articles) {
      this.initHistory()
      this.initArticleLazyLoading(articles)
      this.customMarkup()
      this.addEventListeners()

      document.body.classList.add('gig-workers')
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
        const top_level_domain = window.location.href.match('.([a-z]+)\/')[0].slice(1, -1);
        const path = article.link.replace(new RegExp('(http(s)?:\/\/)?restofworld.' + `(${top_level_domain})`), '')
        if (article.id) {
          this.articles.push({
            id: article.id,
            path: path,
            hed: article.title,
            loaded: false,
            el: false
          })
        }
      })
    },

    setInitialIdx() {
      this.idx = -1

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
      if (!this.loading && !this.allLoaded && this.endOfPage.getBoundingClientRect().top < innerHeight * 2) {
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

      this.endOfPage.insertAdjacentElement('beforebegin', content)
      this.articles[this.idx].el = content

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
            this.updateTOC()
            break
          }
        }
      }
    },

    updateCurrentArticle(article) {
      const pageTitle = article.hed
			this.mastHed.innerHTML = article.hed

			if (!this.navigating) {
        history.pushState({ article: article.hed }, '', article.path)
        document.title = window.dataLayer.title = pageTitle
      }

      window.dataLayer.location = location.href
      window.dataLayer.page = location.pathname
      window.ga('send', 'pageview', window.dataLayer)
      window.ga('send', 'event', 'DPV', 'Gig Workers', (window.r.isMobile()) ? 'mobile' : 'desktop' )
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
      this.addSeriesExplainer()
      this.addTableOfContents()
    },

    addSeriesExplainer(container = document) {
      const seriesExplainer = `
        <div class="gig-workers__explainer">
          <div class="gig-workers__explainer-wrapper">
            <a href="/series/life-as-a-gig-worker">
              <svg class="gig-workers__explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
              <h3>
                <span>Life as a gig worker</span>
                From ride-hailing in Pakistan to domestic work in Vietnam, here's what a day looks like for platform workers.
              </h3>
            </a>
          </div>
        </div>
      `

      const postSubheader = container.querySelector('.post-subheader')
      if (postSubheader) {
        postSubheader.insertAdjacentHTML('beforeend', seriesExplainer)
      }

      const readingHeader = container.querySelector('.reading-header')
      if (readingHeader) {
        readingHeader.insertAdjacentHTML('beforeend', seriesExplainer)
      }
    },

    addTableOfContents() {
      const siteMenu = document.getElementById('hamburger-menu')
      if (siteMenu) {
        let articleLinks = ''
        this.articles.forEach(a => {
          const selectedClass = a.path === location.pathname ? 'selected' : ''
          articleLinks += `<li class="gig-workers__toc-item ${selectedClass}"><a href="${a.path}">${a.hed}</a></li>`
        })

        const nav = `
          <div class="gig-workers__nav">
            <div class="gig-workers__nav-header">
              <div class="gig-workers__nav-header__wrapper">
                <button class="gig-workers__nav-toggle meta" aria-label="Toggle Table of Contents">
                  Gig Workers
                  <svg><use xlink:href='#chevron'></use></svg>
                </button>
                <button class="gig-workers__nav-close" aria-label="Close Table of Contents">
                  <svg><use xlink:href="#X"></use></svg>
                </button>
              </div>
            </div>
            <div class="gig-workers__nav-menu">
              <div class="gig-workers__toc">
                <ul>
                  ${articleLinks}
                </ul>
              </div>
            </div>
          </div>
        `
        siteMenu.insertAdjacentHTML('afterend', nav)

        this.tocItems = document.querySelectorAll('.gig-workers__toc li')
      }
    },
    /*******************
     * EVENT LISTENERS *
     *******************/

    addEventListeners() {

      window.addEventListener('throttledscroll', () => this.onScroll())

      window.addEventListener('popstate', (e) => this.manageHistory(e))

      const navToggle = document.querySelector('.gig-workers__nav-toggle')
      if (navToggle) {
        navToggle.addEventListener('click', () => document.body.classList.toggle('gig-workers-nav-open'))
      }

      const navClose = document.querySelector('.gig-workers__nav-close')
      if (navClose) {
        navClose.addEventListener('click', () => document.body.classList.remove('gig-workers-nav-open'))
      }

      const navBG = document.querySelector('.nav__background')
      if (navBG) {
        navBG.addEventListener('click', () => document.body.classList.remove('gig-workers-nav-open'))
      }
    }
  }

  GigWorkers.fetchFeed()

}())
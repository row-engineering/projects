import ajax from '../../shared/utils/ajax'

(function() {

  const H2B = {
    articles: [],
    loading: false,
    allLoaded: false,
    main: document.querySelector('main#content'),
    recirc: document.getElementById('bottom-article-recirc'),

    fetchFeed() {
      const feedPath = '/feed/series/how-to-buy/json'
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
      if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
      }
      history.replaceState( { 'first_story': 1 }, document.title, location.path)

      if (!window.dataLayer) {
        window.dataLayer = {}
      }

      this.initArticleLazyLoading(articles)
      this.customMarkup()
      this.addEventListeners()

      document.body.classList.add('h2b')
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
        const path = article.link.replace(/(https?:\/\/)?(restofworld\.(test|xyz|org))/, '')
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

    onScroll() {
      if (!this.loading && !this.allLoaded && this.recirc.getBoundingClientRect().top < innerHeight * 2) {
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

      this.decreaseFtImgSize(content)
      this.addSeriesExplainer(content)
      this.recirc.insertAdjacentElement('beforebegin', content)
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
      const pageTitle = `${article.hed}`
      const navigating = this.navigating || false

      if (!navigating) {
        history.pushState({ article: article.hed }, '', article.path)
        document.title = window.dataLayer.title = pageTitle
      }

      window.dataLayer.location = location.href
      window.dataLayer.page = location.pathname
      window.ga('send', 'pageview', window.dataLayer)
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

    manageReadingState(article) {
      const oldActive = document.querySelector('.post--active')
      if (oldActive) {
        oldActive.classList.remove('post--active')
      }

      const articleBod = article.el.querySelector('.post-content')
      ReadingState.updateContentEl(articleBod)

      setTimeout(() => article.el.classList.add('post--active'), 500) // give the reading header transition time to complete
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
      this.decreaseFtImgSize()
      this.addSeriesExplainer()
      this.addTableOfContents()
    },

    decreaseFtImgSize(container = document) {
      const img = container.querySelector('.post-header__image img')

      if (img) {
        const loaded = !!img.srcset

        // sizes
        img.sizes = '(min-width: 640px) 600px, 100vw'

        // srcset
        const srcset = loaded ? img.srcset : img.dataset.srcset
        const imgUrl = srcset.match(/(\/[\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}[-\d]*\.(jpg|jpeg|png)\s[\d]+w/)
        let newSrcset = srcset
        if (imgUrl) {
          const path = imgUrl[1]
          const ext = imgUrl[2]
          newSrcset = `
            ${path}-900x900.${ext} 900w,
            ${path}-640x640.${ext} 640w,
            ${path}-320x320.${ext} 320w,
            ${path}-160x160.${ext} 160w
          `
        }

        if (loaded) {
          const figure = img.closest('figure')
          figure.classList.remove('unloaded')
          figure.classList.remove('preload')
          img.srcset = newSrcset
        } else {
          img.dataset.srcset = newSrcset
        }
      }
    },

    addSeriesExplainer(container = document) {
      const seriesExplainer = `
        <div class="h2b__explainer">
          <div class="h2b__explainer-wrapper">
            <a href="/series/how-to-buy">
              <svg class="h2b__explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
              <h3>
                <span>How to Buy</span>
                How, and what, people buy online differs drastically from country to country, region to region.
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
          articleLinks += `<li class="h2b__toc-item ${selectedClass}"><a href="${a.path}">${a.hed}</a></li>`
        })

        const nav = `
          <div class="h2b__nav">
            <div class="h2b__nav-header">
              <div class="h2b__nav-header__wrapper">
                <button class="h2b__nav-toggle meta" aria-label="Toggle Table of Contents">
                  How to Buy
                  <svg><use xlink:href='#chevron'></use></svg>
                </button>
                <button class="h2b__nav-close" aria-label="Close Table of Contents">
                  <svg><use xlink:href="#X"></use></svg>
                </button>
              </div>
            </div>
            <div class="h2b__nav-menu">
              <div class="h2b__toc">
                <ul>
                  ${articleLinks}
                </ul>
              </div>
            </div>
          </div>
        `
        siteMenu.insertAdjacentHTML('afterend', nav)

        this.tocItems = document.querySelectorAll('.h2b__toc li')
      }
    },

    /*******************
     * EVENT LISTENERS *
     *******************/

    addEventListeners() {

      window.addEventListener('throttledscroll', () => this.onScroll())

      window.addEventListener('popstate', () => this.manageHistory(event))

      const navToggle = document.querySelector('.h2b__nav-toggle')
      if (navToggle) {
        navToggle.addEventListener('click', () => document.body.classList.toggle('h2b-nav-open'))
      }

      const navClose = document.querySelector('.h2b__nav-close')
      if (navClose) {
        navClose.addEventListener('click', () => document.body.classList.remove('h2b-nav-open'))
      }

      const navBG = document.querySelector('.nav__background')
      if (navBG) {
        navBG.addEventListener('click', () => document.body.classList.remove('h2b-nav-open'))
      }
    }
  }

  H2B.fetchFeed()

}())
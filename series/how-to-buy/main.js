import ajax from '../../shared/utils/ajax'

(function() {

  const H2B = {
    articles: [],
    loading: false,
    allLoaded: false,
    main: document.querySelector('main#content'),
    endOfPage: document.getElementById('bottom-article-recirc'),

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
      this.initHistory()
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
      this.reorderArticles()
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
      const pageTitle = `${article.hed}`
      const navigating = this.navigating || false

      if (!navigating) {
        history.pushState({ article: article.hed }, '', article.path)
        document.title = window.dataLayer.title = pageTitle
      }

      window.dataLayer.location = location.href
      window.dataLayer.page = location.pathname
      window.ga('send', 'pageview', window.dataLayer)
      window.ga('send', 'event', 'DPV', 'How To Buy', (window.r.isMobile()) ? 'mobile' : 'desktop' )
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
      this.makeStatBlockInline()
      //this.addNewsletterSignup()
    },

    addSeriesExplainer(container = document) {
      const seriesExplainer = `
        <div class="h2b__explainer">
          <div class="h2b__explainer-wrapper">
            <a href="/series/how-to-buy">
              <svg class="h2b__explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
              <h3>
                <span>How to Buy</span>
                From fresh meat in Bengaluru to old clothes in Florianópolis.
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

    makeStatBlockInline() {
      console.log('tett')
      const statBlocks = document.querySelectorAll('.blockquote--regular')
      statBlocks.forEach(block => {
        var textWrapper = document.createElement('div')
        textWrapper.classList.add('blockquote__wrapper')
        const quoteText = block.querySelector('p')
        const citation = block.querySelector('cite')
        textWrapper.appendChild(quoteText)
        textWrapper.appendChild(citation)
        block.appendChild(textWrapper)
      })
    },
    /* 
    addNewsletterSignup() {
      const html = `
      <div class="h2b__newsletter">
        <div class="h2b__newsletter-header meta">Curious for more?</div>
        <div class="h2b__newsletter-subheader"><em>How to buy</em> is an ongoing series. Get an email when the next story is published.</div>
        <form class="h2b__newsletter-form newsletter-form form form--short form--bright form--flex" data-newsletter-id="how-to-buy" data-action="H2B Email alert signup" method="post" data-location="H2B Article">
          <div class="h2b__newsletter-form__field form__field form__field--email">
            <label for="email">Email</label>
            <input id="email" name="email" type="text" required onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--white, white)'">
		        <span class="form__field__error"></span>
          </div>
          <div class="h2b__newsletter-form__submit newsletter-form__submit form__submit">
            <input class="form__submit__btn" type="submit" value="Sign Up">
            <input name="b_c76200c89df50977d8e39d720_0480e6c86f" tabindex="-1" value="" aria-hidden="true" type="hidden">
            <div class="h2b__newsletter-form__feedback form__submit__success"></div>
          </div>
        </form>
        <div class="h2b__newsletter-ps">Your e-mail will only be used for this purpose. We will not subscribe you to any other newsletter.</div>
      </div>
      `
      const firstArticle = document.querySelector('.post')
      const grafs = firstArticle.querySelectorAll('p')
      grafs[grafs.length - 2].insertAdjacentHTML('beforebegin', html)

      this.endOfPage.insertAdjacentHTML('beforebegin', html)
      const endcap = document.querySelector('article + .h2b__newsletter')
      endcap.classList.add('h2b__newsletter--endcap')
      this.endOfPage = endcap

      this.initNewsletterSignup()
    },

    initNewsletterSignup() {
      const newsletterForms = document.querySelectorAll('.h2b__newsletter-form')
      if (window.NewsletterSignup) {
        newsletterForms.forEach(f => new NewsletterSignup(f))
      } else {
        window.addEventListener('newslettersReady', newsletterForms.forEach(f => new NewsletterSignup(f)))
      }
    },
    */

    /*******************
     * EVENT LISTENERS *
     *******************/

    addEventListeners() {

      window.addEventListener('throttledscroll', () => this.onScroll())

      window.addEventListener('popstate', (e) => this.manageHistory(e))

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
import ajax from '../../shared/utils/ajax'

(function() {

	const H2B = {
		articles: [],
    loading: false,
    allLoaded: false,
    main: document.querySelector('main#content'),
    recirc: document.getElementById('bottom-article-recirc'),

		fetchFeed() {
      const feedPath = '/feed/collection/how-to-buy/json'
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
			this.saveArticlesData(articles)
      this.setInitialIdx()
      this.setInitialArticleData()

      window.addEventListener('throttledscroll', () => this.onScroll())
      window.addEventListener('popstate', () => this.manageHistory())

      document.body.classList.add('h2b')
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
            break
          }
        }
      }
    },

    updateCurrentArticle(article) {
      let path = article.path
      let pageTitle = `${article.hed} - Rest of World`

      if (!window.dataLayer) {
        window.dataLayer = {}
      }

      document.title = window.dataLayer.title = pageTitle
      history.pushState({}, pageTitle, path)

      window.dataLayer.location = location.href
      window.dataLayer.page = location.pathname
      window.ga('send', 'pageview', window.dataLayer)
    },

    manageHistory() {
      const path = location.pathname
      const article = this.articles.filter(a => a.path === path)

      if (article) {
        article[0].el.scrollIntoView()
        this.manageReadingState(article[0])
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
    }
  }

	H2B.fetchFeed()

}())
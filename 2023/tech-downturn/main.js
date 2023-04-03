// https://restofworld.org/2023/techs-bad-year-global-layoffs-data/

import ajax from '../../shared/utils/ajax'
import loadScript from '../../shared/utils/load-script'

(function() {

  const TechDownturns = {
		projectTitle: 'Global tech’s very bad year',
    navHeds: {
			'/techs-bad-year-global-layoffs-data/': false,
			'/techs-bad-year-h1b-visa-layoffs/': false,
			'/techs-bad-year-nigeria-layoffs/': 'Laid-off Nigerian tech workers face a brutal job search',
			'/techs-bad-year-global-companies/': false,
		},
		articles: [],
		loadedIdx: -1,	// to track the articles we've lazy-loaded
		currentIdx: -1,	// to track the article the reader is currently on
		enableNavs: false,
    loading: false,
    allLoaded: false,
    main: document.querySelector('main#content'),
		mastHed: document.querySelector('.masthead-eyebrow .story-headline'),
		topHeader: document.querySelector('.post-header'),
    endOfPage: document.getElementById('bottom-article-recirc'),
    embeds: document.getElementsByClassName('embed--restofworld'),
		isMobile: r.isMobile(),
		useParallax: true,

		fetchFeed() {
      const feedPath = '/feed/series/global-tech-bad-year/json'
      ajax(feedPath, (r) => this.getPublishedArticles(r), () => {
				console.warn('Unable to fetch series feed')
				this.init()
			})
    },

    getPublishedArticles(responseText) {
      let response
      try {
        response = JSON.parse(responseText)
      } catch(e) {
				console.warn('Unable to load series feed')
      }

			if (response && response.items) {
				this.articles = response.items.reverse()	// JSON feed is reverse-chron but we want chron
			}

			this.init()
    },

    init() {
			document.body.classList.add('downturns')

      this.saveArticlesData()
			this.setInitialArticle()
			this.initHeader()
      this.initHistory()
      this.initNavs()
			this.setEmbedFallbackImgs()
      this.addEventListeners()

      if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
      }
    },

    /****************
     * LAZY-LOADING *
     ****************/

    saveArticlesData() {
      this.articles = this.articles.map(article => {
				const domain = location.href.match('.([a-z]+)\/')[1]
				const path = article.link.replace(new RegExp(`(https?:\/\/)?restofworld\.${domain}`), '')

				const articleSlug = article.link.match(/\/2023\/([\w\-]+)/)
				let navHed = false
				if (articleSlug && articleSlug[1]) {
					navHed = this.navHeds[`/${articleSlug[1]}/`]
				}

				return {
					path,
					id: article.id,
					hed: article.title,
					navHed,
					socialHed: '',
					headerImg: false,
					el: false,
					loaded: false,
				}
      })

			if (this.articles.length > 1) {
				this.enableNavs = true

				const main = document.querySelector('main#content')
				if (main) {
					main.classList.add('infinite-scroll')
				}

				const readingHeader = document.querySelector('.reading-header')
				if (readingHeader) {
					readingHeader.classList.add('nav-enabled')
				}
			}
    },

    setInitialArticle() {
      this.setInitialIdx()

			if (this.currentIdx >= 0) {
				this.setInitialData()
				this.reorderArticles()
			} else {
				console.warn('Unable to find current article in published series')
				this.seriesFailFallback()
			}
    },

    setInitialIdx() {
			if (location.pathname.length > 1) {
				for (let i = 0, l = this.articles.length; i < l; i++) {
					if (this.articles[i].path.indexOf(location.pathname) > -1) {
						this.loadedIdx = i
						this.currentIdx = i
						break
					}
				}
			}
    },

		seriesFailFallback() {
			let hed = document.querySelector('.post-header__text__title')
			hed = hed ? hed.innerHTML : document.title

			this.articles = [{
				hed,
				navHed: false,
				path: location.pathname,
			}]
			this.currentIdx = 0
			this.loadedIdx = 0

			this.setInitialData()
		},

    setInitialData() {
      this.articles[this.currentIdx].loaded = true
      this.articles[this.currentIdx].id = _row.id
      this.articles[this.currentIdx].socialHed = document.title
      this.articles[this.currentIdx].headerImg = document.querySelector('.post-header__image')
      this.articles[this.currentIdx].el = document.querySelector('main > article')
      this.articles[this.currentIdx].height = this.articles[this.currentIdx].el.clientHeight
      this.articles[this.currentIdx].el.classList.add('post--active')
    },

		reorderArticles() {
      const rearr = this.articles.slice(this.currentIdx).concat(this.articles.slice(0, this.currentIdx))
      this.articles = rearr
      this.loadedIdx = 0
      this.currentIdx = 0
    },

    loadNextArticle() {
			const nextIdx = this.articles[this.currentIdx + 1] ? this.currentIdx + 1 : 0
			if (!this.articles[nextIdx].loaded) {
				this.articles[this.currentIdx].el.classList.add('loading-next')

				this.loadedIdx = nextIdx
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

			const customStyles = div.querySelectorAll('style')
			customStyles.forEach(style => {
				if (style.innerHTML.indexOf('--bg') > -1) {
					document.head.appendChild(style)
				}
			})

      const content = div.querySelector('article.post')
			const prevIdx = this.loadedIdx > 0 ? this.loadedIdx - 1 : this.articles.length - 1
			this.articles[prevIdx].el.classList.remove('loading-next')
      this.endOfPage.insertAdjacentElement('beforebegin', content)

      this.articles[this.loadedIdx].id = parseInt(content.id.replace('post-', ''))
      this.articles[this.loadedIdx].socialHed = div.querySelector('title').innerText
      this.articles[this.loadedIdx].el = content
      this.articles[this.loadedIdx].height = content.clientHeight
      this.articles[this.loadedIdx].headerImg = content.querySelector('.post-header__image')
      this.articles[this.loadedIdx].loaded = true

			this.customHeader()
			this.setEmbedFallbackImgs()

			new Article(content)
      LazyLoad.observe(content)
      Sharing.customize(content)

      this.loading = false
    },

    findCurrentArticle() {
      for (let i = 0, l = this.articles.length; i < l; i++) {
        const article = this.articles[i]
        if (article.el && location.pathname.indexOf(this.articles[i].path) < 0) {
          const rect = article.el.getBoundingClientRect()
          if (rect.top <= innerHeight && rect.bottom > innerHeight) {
						this.currentIdx = i
            this.updateCurrentArticle(article)
						this.manageReadingState(article)
						this.updateNavs()
            break
          }
        }
      }
    },

    updateCurrentArticle(article) {
      const pageTitle = article.socialHed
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

    /**************
     * NAVIGATION *
     **************/

		initNavs() {
			if (!this.enableNavs) {
				return
			}

      this.createNavs()

      this.mobileNav = document.querySelector('.downturns__nav--mobile')
      this.mobileNavItems = document.querySelectorAll('.downturns__nav--mobile li')
      this.mobileNavLinks = document.querySelectorAll('.downturns__nav--mobile a')
      this.desktopNavItems = document.querySelectorAll('.downturns__nav--desktop li')
      this.mobileNavHeader = document.querySelector('.downturns__nav__header span span')

      this.updateNavs()
    },

		createNavs() {
      let markup = '<ul>'
      this.articles.forEach(article => {
        markup += `<a href="${article.path}"><li><span>${article.navHed ? article.navHed : article.hed}</span></li></a>`
      })
      markup += '</ul>'

      const postContainer = document.querySelector('.post-container')
      if (postContainer) {
        const mobileNav = `
          <div class="downturns__nav downturns__nav--mobile">
            <button class="downturns__nav__header" aria-label="Toggle package table of contents">
              <span><span></span></span>
              <svg class="chevron"><use xlink:href='#chevron'></use></svg>
              <svg class="x"><use xlink:href='#X'></use></svg>
            </button>
            ${markup}
          </div>
        `
        postContainer.insertAdjacentHTML('afterbegin', mobileNav)
      }

      const readingHeader = document.querySelector('.reading-header')
      if (readingHeader) {
        const desktopNav = `
					<h2 class="reading-header__headline">${this.projectTitle}</h2>
          <div class="downturns__nav downturns__nav--desktop">
            ${markup}
          </div>
        `
        readingHeader.insertAdjacentHTML('afterbegin', desktopNav)
      }
    },

		updateNavs() {
      this.articles.forEach((article, idx) => {
        if (this.currentIdx === idx) {
          this.setNavItem(idx, true)
					this.moveDesktopNav(article.el)
        } else {
          this.setNavItem(idx, false)
        }
      })
    },

    setNavItem(idx, active) {
      if (active) {
        this.mobileNavItems[idx].classList.add('active')
        this.desktopNavItems[idx].classList.add('active')
        this.mobileNavHeader.innerText = this.mobileNavItems[idx].innerText
      } else {
        this.mobileNavItems[idx].classList.remove('active')
        this.desktopNavItems[idx].classList.remove('active')
      }
    },

    updateNavProgressBar() {
      this.articles.forEach((article, i) => {
        if (i === this.currentIdx) {
          if (article.el) {
            let portionRead = Math.abs(article.el.getBoundingClientRect().top) / article.height
            if (portionRead > 1) portionRead = 1
            this.mobileNavItems[i].style = `--complete: ${portionRead}`
            this.desktopNavItems[i].style = `--complete: ${portionRead}`
          }
        } else {
          this.mobileNavItems[i].style = '--complete: 0'
          this.desktopNavItems[i].style = '--complete: 0'
        }
      })
    },

		toggleMobileNav() {
			this.mobileNav.classList.toggle('open')
			if (this.mobileNav.classList.contains('open')) {
				document.body.classList.add('downturns--nav-open')
			} else {
				document.body.classList.remove('downturns--nav-open')
			}
		},

		moveDesktopNav(articleEl) {
			const readingHeader = articleEl.querySelector('.reading-header')
			const desktopNav = document.querySelector('.downturns__nav--desktop')
			if (readingHeader && desktopNav) {
				readingHeader.innerHTML = `<h2 class="reading-header__headline">${this.projectTitle}</h2>`
				readingHeader.insertAdjacentElement('beforeend', desktopNav)
			}
		},

		updateArticleHeights() {
			this.articles.forEach(article => {
				if (article.el) {
					article.height = article.el.clientHeight
				}
			})
		},

    /********************
     * PARALLAX HEADERS *
     ********************/

		initHeader() {
			const connection = navigator.connection || false;
      const slowNetwork = connection && (connection.effectiveType.indexOf('3g') > -1 || connection.effectiveType.indexOf('2g') > -1)
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

			// if the connection is slow or the user has selected that they prefer reduced motion, skip parallax
			if (slowNetwork || reducedMotion) {
				this.useParallax = false
				this.customHeader()
      } else {
				const min = location.host.split('.')[1] === 'org' ? '.min' : ''
				loadScript(`rellax/rellax.row${min}.js`, () => { this.customHeader() })

				this.setHeaderObserver()
			}
		},

		setHeaderObserver() {
			const options = { root: null, rootMargin: '34%', threshold: 0.01 }
			this.headerObserver = new IntersectionObserver(entries => {
				// when transitioning from one article to another, the intersection observer isn't perfectly in sync with
				// the update to this.currentIdx. so we use entries[0].target to determine which header we're working with here.
				const headerImg = entries[0].target
				const inView = entries[0].intersectionRatio > 0.01
				if (inView) {
					this.justRellax(headerImg)
				} else {
					const currentArticle = this.articles.find(a => a.headerImg === headerImg)
					if (currentArticle.rellax && currentArticle.rellax.elems) {
						currentArticle.rellax.destroy()
						currentArticle.rellax = false
					}
				}
			}, options)
		},

		customHeader() {
			const currentArticle = this.articles[this.loadedIdx]
			const headerImg = currentArticle.headerImg

			if (!headerImg) {
				return
			}

			this.modifyHeaderImg(headerImg)

			const img = headerImg.querySelector('img')
			if (img.complete) {
				this.addImgPanels(img, headerImg)
				if (this.useParallax) {
					this.headerObserver.observe(headerImg)
				}
			} else {
				img.addEventListener('load', () => {
					this.addImgPanels(img, headerImg)
					if (this.useParallax) {
						this.headerObserver.observe(headerImg)
					}
				}, { once: true })
			}
		},

		modifyHeaderImg(headerImg) {
			// we expect these articles to have two featured images set: a landscape crop and a portrait crop
			// normally, we use the portrait crop on mobile and the landscape on desktop, but in this header, we actually want to reverse that
			const headerImgSrcs = headerImg.querySelectorAll('source')
			if (headerImgSrcs && headerImgSrcs.length === 2) {
				const placeholder = headerImgSrcs[0].srcset
				headerImgSrcs[0].srcset = headerImgSrcs[1].srcset
				headerImgSrcs[1].srcset = placeholder
				headerImgSrcs.forEach(src => {
					if (src.media === '(orientation: portrait) and (max-height: 900px)') {
						src.sizes = '80vw'
					} else {
						src.sizes = '50vw'
					}
				})
			}

			const imgWrapper = headerImg.querySelector('.image__wrapper.parallax')
			if (imgWrapper) {
				imgWrapper.classList.remove('parallax')
			}

			const img = headerImg.querySelector('img')
			if (img) {
				img.classList.add('rellax-mobile')
				img.dataset.idx = this.loadedIdx
				img.dataset.rellaxSpeed = 8
				img.dataset.rellaxMin = -1000
				img.dataset.rellaxMax = 0
			}

			headerImg.classList.add('show')
		},

		addImgPanels(img, container) {
			const src = img.currentSrc

			const speeds = [-12, 15, -7, 8, -11, 9]
			let imgPanelsHTML = ''
			for (let i = 0, n = speeds.length; i < n; i++) {
				const s = speeds[i]
				const rellaxAttrs = `data-rellax-speed="${s}" data-rellax-min="${s < 0 ? 0 : -1000}" data-rellax-max="${s < 0 ? 1000 : 0}"`
				imgPanelsHTML += `<div class="downturns__img-panel rellax-desktop" data-idx="${this.loadedIdx}" ${rellaxAttrs}><span></span></div>`
			}

			container.setAttribute('style', `--bg: url(${src})`)
			img.parentElement.insertAdjacentHTML('afterend', imgPanelsHTML)
		},

		justRellax(headerImg) {
			if (this.useParallax) {
				const breakpoint = r.isMobile() ? 'mobile' : 'desktop'
				const rellaxLayer = headerImg.querySelector(`.rellax-${breakpoint}`)
				const idx = rellaxLayer.dataset.idx
				const rellaxSelector = `.rellax-${breakpoint}[data-idx="${idx}"]`
				const wrapperID = this.articles[idx].el.id

				this.articles[idx].rellax = new Rellax(rellaxSelector, { wrapper: `#${wrapperID}`, relativeToWrapper: true })
			}
		},

		checkHeaderImg() {
			if (this.isMobile !== r.isMobile()) {
				this.isMobile = r.isMobile()

				const headerImg = this.articles[this.currentIdx].headerImg
				const img = headerImg.querySelector('img')
				const src = img.currentSrc
				headerImg.setAttribute('style', `--bg: url(${src})`)

				this.justRellax(headerImg)
			}
		},

    /**********
     * EMBEDS *
     **********/

		setEmbedFallbackImgs() {
			const articleEl = this.articles[this.currentIdx].el
			const embeds = articleEl.querySelectorAll('.embed--restofworld.embed--fallback')

			embeds.forEach(embed => {
				this.setEmbedFallbackImg(embed)
			})
		},

    setEmbedFallbackImg(embed) {
      const image = embed.querySelector('.image')
      if (image) {
        const imageWrapper = image.querySelector('.image__wrapper')
        const embedWrapper = embed.querySelector('.embed__wrapper')
        const embedId = embedWrapper.id.replace('-index', '')
        const img = imageWrapper.querySelector('img')
        const loaded = !image.classList.contains('unloaded')
        const imgDir = `/wp-content/projects/2023/tech-downturn/embeds/${embedId}/fallbacks`

        let src, srcset
        if (!loaded) {
          src = 'data-src'
          srcset = 'data-srcset'
        } else {
          src = 'src'
          srcset = 'srcset'
        }

        imageWrapper.innerHTML = `
          <picture>
            <source ${srcset}="${imgDir}/desktop.jpg" media="(min-width: 768px)">
            <source ${srcset}="${imgDir}/mobile.jpg" media="(max-width: 768px)">
            <img sizes="${img.sizes}" ${src}="${imgDir}/mobile.jpg">
          </picture>
        `
      }
    },

    /*******************
     * EVENT LISTENERS *
     *******************/

    addEventListeners() {

      window.addEventListener('throttledscroll', () => this.onScroll())

      window.addEventListener('popstate', (e) => this.manageHistory(e))

			window.addEventListener('debouncedresize', () => this.onResize())

			if (this.enableNavs) {
				const navBG = document.querySelector('.nav__background')
				if (navBG) {
					navBG.addEventListener('click', () => this.toggleMobileNav())
				}

				const navBtn = document.querySelector('.downturns__nav__header')
				if (navBtn) {
					navBtn.addEventListener('click', () => this.toggleMobileNav())
				}
			}

      window.addEventListener('message', e => {
        if (e.origin === location.origin) {
          [...this.embeds].forEach(embed => {
            const iframe = embed.querySelector('iframe')
            if (iframe && iframe.contentWindow === e.source) {
              if (typeof e.data === 'number') {
								iframe.height = `${e.data}px`
							}
            }
          })
        }
      })
    },

    onScroll() {
      if (!this.loading && !this.allLoaded && this.endOfPage.getBoundingClientRect().top < innerHeight * 3) {
        this.loadNextArticle()
      }
      this.findCurrentArticle()
			if (this.enableNavs) {
				this.updateNavProgressBar()
			}
    },

		onResize() {
			this.checkHeaderImg()
			this.updateArticleHeights()
		}
  }

  TechDownturns.fetchFeed()

}())
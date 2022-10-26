import scenes from './data'

(function() {
  const Ambaniverse = {
    init() {
      this.container = document.getElementById('blue-sky')
      this.postContent = document.querySelector('.post-content')
      this.siteFooter = document.querySelector('.footer')

      if (this.container && this.postContent) {
        document.body.classList.add('ambaniverse')
        document.getElementsByTagName('meta')['viewport'].content += ', user-scalable=no' // ensure users can't zoom in
        this.windowHeight = window.innerHeight
        this.activeThreshold = innerWidth >= innerHeight ? .5 : .9

        this.insertHTMLFramework()
        this.handleIntroScene(this.intro)
        this.imagesContainer = this.mainContent.querySelector('.ambaniverse__images-wrapper')
        this.textContainer = this.mainContent.querySelector('.ambaniverse__text')

        this.findScenes()
        this.completeScenes()

        this.images = this.container.querySelectorAll('.ambaniverse__images-image')
        this.scenes = this.container.querySelectorAll('.ambaniverse__text-scene')
        this.frames = Array.from(this.scenes).map(scene => scene.querySelectorAll('.ambaniverse__text-scene__frame'))

        this.initLazyLoad()
        this.setScrollState()
        this.addEventListeners()
      }
    },

    insertHTMLFramework() {
      this.mainContent = document.createElement('div')
      this.mainContent.className = 'ambaniverse__content'
      this.intro = document.createElement('div')
      this.intro.className = 'ambaniverse__intro' 
      this.intro.innerHTML = `
      <div class="ambaniverse__intro-image unloaded preload">
      <div class="image__container">
        <div class="image__wrapper">
          <img alt="${scenes[0].img.alt}" src="${scenes[0].img.preload}" data-src="${scenes[0].img.src}" data-srcset="${scenes[0].img.srcset}" sizes="(orientation: landscape) 80vh, 100vw">
        </div>
      </div>
    </div>
  `
      this.container.appendChild(this.intro)
      this.container.appendChild(this.mainContent)

      this.mainContent.innerHTML = `
        <div class="ambaniverse__images">
          <div class="ambaniverse__images-container">
            <div class="ambaniverse__images-wrapper"></div>
          </div>
        </div>
        <div class="ambaniverse__text"></div>
      `
    },

    findScenes() {
      // create initial container
      let div = document.createElement('div')
      div.className = 'ambaniverse__text-scene'

      let el = this.postContent.firstElementChild
      while (el) {
        // save the next sibling before we move the element into its new container
        const nextEl = el.nextElementSibling

        // chapter break = new scene delimiter
        if (el.tagName.toLowerCase() !== 'hr' && !el.classList.contains('chapter_break')) {
          div.appendChild(el)
        } else {
          this.textContainer.appendChild(div)
          div = document.createElement('div')
          div.className = 'ambaniverse__text-scene'
        }

        el = nextEl
      }

      this.textContainer.appendChild(div)
    },

    completeScenes() {
      Array.from(this.textContainer.children).forEach((child, idx) => {
        if (idx > 0) {
          this.handleListScene(child, idx)
          if (idx === this.textContainer.childElementCount - 1) {
            this.appendFooter(child)
          }
        }

        if (scenes[idx]) {
          const imgHTML = this.getImgHTML(idx)
          this.imagesContainer.insertAdjacentHTML('beforeend', imgHTML)
        }
      })
    },

    handleIntroScene(el) {
      const postHeader = document.querySelector('.post-header')
      if (postHeader) {
        el.append(postHeader)
      }

      const postSubheader = document.querySelector('.post-subheader')
      if (postSubheader) {
        el.append(postSubheader)
      }

      let content = this.postContent.firstElementChild
      while (content.tagName.toLowerCase() !== 'hr' && !content.classList.contains('chapter_break')) {
        // save the next sibling before we move the element into its new container
        const nextEl = content.nextElementSibling
        // chapter break = new scene delimiter
          el.appendChild(content)
          content = nextEl
      }

      el.classList.add('ambaniverse__text-scene--intro')
    },

    handleListScene(el, sceneIdx) {
      const frames = el.querySelectorAll('ul')

      frames.forEach(frame => {
        const items = frame.querySelectorAll('li')
        items.forEach((item, itemIdx) => {
          const parts = item.innerText.split(/ [-|–|—|–] /)
          const company = parts[0]
          const desc = parts[1]
          item.innerHTML = `<span class="company">${company}</span><span class="desc">${desc}</span>`

          if (itemIdx === 0) {
            const key = company.replaceAll(/[^\w\s-]/g, '').trim().replaceAll(' ', '-').replaceAll(/[-]+/g, '-').toLowerCase()
            if (scenes[sceneIdx].items[key]) {
              frame.classList.add('ambaniverse__text-scene__frame')
              frame.dataset.clipX = scenes[sceneIdx].items[key][0]
              frame.dataset.clipY = scenes[sceneIdx].items[key][1]
              frame.dataset.clipR = scenes[sceneIdx].items[key][2]
              frame.dataset.magnify = scenes[sceneIdx].items[key][3] || '1'
            } else {
              frame.parentElement.removeChild(frame)
            }
          }
        })
      })

      el.classList.add('ambaniverse__text-scene--list')
    },

    appendFooter(el) {
      const postFooter = document.querySelector('.post-footer')
      if (postFooter) {
        el.appendChild(postFooter)
        postFooter.style = ''

        const backToTopBtn = `
          <button class="post-footer__btt" href="#" aria-label="Back to top">
            <div class="post-footer__btt-icon"><svg><use xlink:href="#chevron"></use></svg></div>
            <span class="post-footer__btt-text">Back to top</span>
          </button>
        `

        postFooter.insertAdjacentHTML('afterbegin', backToTopBtn)
      }
    },

    getImgHTML(idx) {
      const slideType = idx === 0 ? 'intro' : 'list'

      let overlay, sizes
      if (slideType === 'list') { 
        sizes = idx === 1 ? '(orientation: landscape) 80vh, 100vw' : '(orientation: landscape) 250vh, 250vw'
        overlay = `
          <div class="image__overlay" aria-hidden="true">
            <img data-src="${scenes[idx].img.src}" data-srcset="${scenes[idx].img.srcset}" sizes="${sizes}">
          </div>
        `
      } else {
        sizes = '(orientation: landscape) 80vh, 100vw'
        overlay = ''
      }

      // the sizes attributes are based on the largest zoom level
      return `
        <div class="ambaniverse__images-image ambaniverse__images-image--${slideType} image unloaded preload">
          <div class="image__container">
            <div class="image__wrapper">
              <img alt="${scenes[idx].img.alt}" src="${scenes[idx].img.preload}" data-src="${scenes[idx].img.src}" data-srcset="${scenes[idx].img.srcset}" sizes="${sizes}">
            </div>
            ${overlay}
          </div>
        </div>
      `
    },

    initLazyLoad() {
      if (window.LazyLoad) {
        LazyLoad.observe(this.mainContent)
        LazyLoad.observe(this.intro)
      } else {
        window.addEventListener('lazyloadReady', () => {
          LazyLoad.observe(this.mainContent)
          LazyLoad.observe(this.intro)
        })
      }
    },

    addEventListeners() {
      window.addEventListener('scroll', () => this.setScrollState())
      window.addEventListener('debouncedresize', () => this.handleResize())

      const backToTopBtn = document.querySelector('.post-footer__btt')
      if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
          document.body.classList.add('scroll-up')
          window.scrollTo(0, 0)
          setTimeout(() => document.body.classList.remove('scroll-up'), 500)
        })
      }
    },

    setScrollState() {
      const orientation = window.matchMedia('(orientation: landscape)').matches ? 'landscape' : 'portrait'
      if (orientation === 'portrait') {
        const rect = document.querySelector('.ambaniverse__intro').getBoundingClientRect().bottom
        if (rect <= -20) { // scroll past image
          const rect2 = this.siteFooter.getBoundingClientRect()
          if (rect2.top > this.windowHeight * .7) {
            this.mainContent.classList.add('fixed')
            this.mainContent.classList.remove('end-of-article')
            this.setSceneState()
          } else {
            this.mainContent.classList.remove('fixed')
            this.mainContent.classList.add('end-of-article')
          }
        } else {
          this.mainContent.classList.remove('fixed')
        }
      } else {
        const rect = this.siteFooter.getBoundingClientRect()
        if (rect.top > this.windowHeight) {
          this.mainContent.classList.add('fixed')
          this.setSceneState()
        } else {
          this.mainContent.classList.remove('fixed')
        }
      }
    },

    setSceneState() {
      this.scenes.forEach((scene, idx) => {
        const rect = scene.getBoundingClientRect()
        let top = rect.top
        if ( idx === 0 && innerWidth >= innerHeight ) {
          // on desktop, include intro text when getting index = 0
          top = this.intro.getBoundingClientRect().top
        }
        if (top <= (this.windowHeight * this.activeThreshold) && rect.bottom > (this.windowHeight * this.activeThreshold)) {
          this.imagesContainer.setAttribute('style', `--idx: ${idx}`)

          let foundActive = false
          for (let i = 0, l = this.frames[idx].length; i < l; i++) {
            const frame = this.frames[idx][i]
            const rect2 = frame.getBoundingClientRect()
            if (!foundActive && rect2.top <= (this.windowHeight * this.activeThreshold) && rect2.bottom > (this.windowHeight * this.activeThreshold)) {
              foundActive = true
              frame.classList.add('active')
              this.images[idx].classList.add('active')
              this.images[idx].setAttribute('style', `--clip-x: ${frame.dataset.clipX}%; --clip-y: ${frame.dataset.clipY}%; --clip-r: ${frame.dataset.clipR}; --magnify: ${frame.dataset.magnify};`)
            } else {
              if (frame.classList.contains('active')) {
                frame.classList.add('visited')
              }
              frame.classList.remove('active')
            }
          }
          if (!foundActive) {
            this.images[idx].setAttribute('style', '')
            this.images[idx].classList.remove('active')
            scene.classList.remove('active')
          }
        } else {
          scene.classList.remove('active')
          this.images[idx].classList.remove('active')
        }
      })
    },

    handleResize() {
      this.windowHeight = window.innerHeight
      this.activeThreshold = innerWidth >= innerHeight ? .5 : .9
      if (innerWidth >= innerHeight) {
        this.mainContent.classList.add('fixed') // for when resizing from mobile to desktop
        this.setSceneState()
      } else if (document.querySelector('.ambaniverse__intro').getBoundingClientRect().bottom > 0) {
        this.mainContent.classList.remove('fixed') // for when resizing from mobile to desktop
        this.imagesContainer.setAttribute('style', '--idx: 1') // make sure first frame doesn't show
        // remove fixed if still on intro text when resizing to mobile
      }
    }
  }

  Ambaniverse.init()
}())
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
        this.activeThreshold = innerWidth >= innerHeight ? .5 : (innerWidth / innerHeight >  15 / 25 ? .6 : .9)
        this.orientation = window.matchMedia('(orientation: landscape)').matches ? 'landscape' : 'portrait'
        this.imageHeight = this.getImageHeight()

        this.insertHTMLFramework()

        this.imagesContainer = this.mainContent.querySelector('.ambaniverse__images-wrapper')
        this.textContainer = this.mainContent.querySelector('.ambaniverse__text')

        this.findScenes()
        this.completeScenes()
        this.duplicateIntroForMobile()

        this.images = this.imagesContainer.querySelectorAll('.ambaniverse__images-image')
        this.scenes = this.textContainer.querySelectorAll('.ambaniverse__text-scene')
        this.frames = Array.from(this.scenes).map(scene => scene.querySelectorAll('.ambaniverse__text-scene__frame'))

        this.initLazyLoad()
        this.setScrollState()
        this.addEventListeners()
      }
    },

    insertHTMLFramework() {
      this.mainContent = document.createElement('div')
      this.mainContent.className = 'ambaniverse__content'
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
        if (idx === 0) {
          this.handleIntroScene(child)
        } else {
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
      const postSubheader = document.querySelector('.post-subheader')
      if (postSubheader) {
        el.prepend(postSubheader)
      }

      const postHeader = document.querySelector('.post-header')
      if (postHeader) {
        const byline = document.querySelector('.post-subheader__byline')
        if (byline) {
          const illustratorAttribution = '<br>Illustrations by <a href="https://restofworld.org/author/glenn-harvey/" title="Posts by Glenn Harvey" class="author url fn" rel="author">Glenn Harvey</a>'
          byline.insertAdjacentHTML('beforeend', illustratorAttribution)
        }
        el.prepend(postHeader)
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
        this.addBackToTopBtn(postFooter)
        el.appendChild(postFooter)
        postFooter.style = ''
      }
    },

    addBackToTopBtn(postFooter) {
      const backToTopBtn = `
        <button class="post-footer__btt" href="#" aria-label="Back to top">
          <div class="post-footer__btt-icon"><svg><use xlink:href="#chevron"></use></svg></div>
          <span class="post-footer__btt-text">Back to top</span>
        </button>
      `
      postFooter.insertAdjacentHTML('afterbegin', backToTopBtn)
    },

    duplicateIntroForMobile() {
      const introText = document.querySelector('.ambaniverse__text-scene--intro')
      const introImg = document.querySelector('.ambaniverse__images-image--intro')
      if (introText && introImg) {
        const dupeIntroHTML = `
          <div class="ambaniverse__intro">
            <div class="ambaniverse__intro-image ambaniverse__images-image image unloaded">${introImg.innerHTML}</div>
            <div class="ambaniverse__intro-text">${introText.innerHTML}</div>
          </div>
        `
        this.mainContent.insertAdjacentHTML('beforebegin', dupeIntroHTML)
        this.intro = document.querySelector('.ambaniverse__intro')
      }
    },

    getImgHTML(idx) {
      const slideType = idx === 0 ? 'intro' : 'list'

      let overlay, sizes
      if (slideType === 'list') {
        const maxMag = scenes[idx].img.magnification
        sizes = `(orientation: landscape) ${80 * maxMag}vh, ${100 * maxMag}vw`
        if (navigator.userAgent.match(/(iPod|iPhone)/) && navigator.userAgent.match(/AppleWebKit/) &&  2 < idx < 6) {
          sizes = `(orientation: landscape) ${320 * maxMag}vh, ${400 * maxMag}vw`
        }
        overlay = `
          <div class="image__overlay" aria-hidden="true">
            <img data-src="${scenes[idx].img.src}" data-srcset="${scenes[idx].img.srcset}" sizes="${sizes}">
          </div>
        `
      } else {
        sizes = '(orientation: landscape) 80vh, 100vw'
        overlay = ''
      }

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
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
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
      if (this.orientation === 'portrait') {
        const rect = document.querySelector('.ambaniverse__intro').getBoundingClientRect().bottom
        if (rect <= -20) { // scroll past image
          const rect2 = this.siteFooter.getBoundingClientRect()
          if (rect2.top > this.imageHeight) {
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
        if (rect.top > this.imageHeight) {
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
        if (rect.top <= (this.windowHeight * this.activeThreshold) && rect.bottom > (this.windowHeight * this.activeThreshold)) {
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

    getImageHeight() {
      let imageHeight
      if (this.orientation === 'portrait') {
        if (window.matchMedia('(min-aspect-ratio: 15/25)').matches) {
          if (window.matchMedia('(min-width: 640px) and (max-width: 1024px)').matches) {
            imageHeight = this.windowHeight * .5
          } else {
            imageHeight = this.windowHeight * .7
          } 
        } else {
          imageHeight = innerWidth * 1.25
        }
      } else {
        imageHeight = this.windowHeight
      }

      return imageHeight
    },

    handleResize() {
      this.windowHeight = window.innerHeight
      this.activeThreshold = innerWidth >= innerHeight ? .5 : (innerWidth / innerHeight >  15 / 25 ? .6 : .9)
      this.orientation = window.matchMedia('(orientation: landscape)').matches ? 'landscape' : 'portrait'
      this.imageHeight = this.getImageHeight()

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
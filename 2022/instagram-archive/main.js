import config from './config'

(function () {

  const IGArchive = {
    sections: [],

    init() {
      document.body.classList.add('instagram-archive')
      this.initFadeinHeader()
      this.createBreakoutSections()
    },

    /* HEADER */

    initFadeinHeader() {
      this.articleHeader = document.querySelector('header.post-header')
      if (this.articleHeader) {
        this.loadHeaderImages()
        window.addEventListener('throttledscroll', () => this.unblurImages())
      }
    },

    loadHeaderImages() {
      let html = '<div id="instagram-header">'
      config.instagramPosts.header.forEach(post => {
        const path = post.path
        const src = `${config.base}/${path}`

        html += `
        <div class='image__container' data-order=${post.order}>
          <div class='image__wrapper'>
            <img src='${src}'/>
          </div>
        </div>`
      })
      html += '</div>'

      this.articleHeader.insertAdjacentHTML('beforeend', html)

      this.images = this.articleHeader.querySelectorAll('#instagram-header .image__container')
    },

    unblurImages() {
      const size = Math.abs(this.articleHeader.getBoundingClientRect().bottom)
      const increment = size / 240
      this.images.forEach(image => {
        const order = image.getAttribute('data-order') || (Math.random() * 10)
        if (Math.abs(this.articleHeader.getBoundingClientRect().top) > (increment * order)) {
          image.style.opacity = 1
          image.style.filter = 'blur(0)'
        } else {
          image.style.opacity = 0
          image.style.filter = 'blur(1.5rem)'
        }
      })
    },

    /* BREAKOUT SECTIONS */

    createBreakoutSections() {
      this.findSectionItems()
      this.groupContent()
      this.setSectionSizes()
      this.addHorizontalScrollListener()

      window.addEventListener('debouncedresize', () => this.setSectionSizes())
    },

    findSectionItems() {
      let sectionIdx = -1
      const sectionItems = document.querySelectorAll('.breakout-section__item')
      sectionItems.forEach(item => {
        if (!item.previousElementSibling || !item.previousElementSibling.classList.contains('breakout-section__item')) {
          this.sections.push({ items: [] })
          sectionIdx++
        }
        this.sections[sectionIdx].items.push(item)
      })
    },

    groupContent() {
      this.sections.forEach(section => {
        this.createSectionContainer(section)
        this.moveItemsIntoContainer(section)
      })
    },

    createSectionContainer(section) {
      const container = document.createElement('div')
      const wrapper = document.createElement('div')
      const innerWrapper = document.createElement('div')
      
      container.className = 'breakout-section'
      wrapper.className = 'breakout-section__wrapper'

      section.items[0].insertAdjacentElement('beforebegin', container)
      container.appendChild(wrapper)
      wrapper.appendChild(innerWrapper)

      section.container = container
      section.wrapper = innerWrapper
    },

    moveItemsIntoContainer(section) {
      section.items.forEach(item => {
        this.addTypeClass(item)
        section.wrapper.appendChild(item)

        if (item.classList.contains('image')) {
          const instaHandleClass = item.className.match(/credit--([\w_]+)/)
          if (instaHandleClass) {
            const instaHandle = instaHandleClass[1]
            const handleHTML = `<span class="breakout-section__image-handle">@${instaHandle}</span>`
            item.insertAdjacentHTML('afterbegin', handleHTML)
          }
          if (item.querySelector('.figcaption__caption')) {
            this.prependTextBlock(item)
          }
        }
      })
    },

    addTypeClass(item) {
      if (item.classList.contains('image')) {
        item.classList.add('breakout-section__item--image')
        if (item.clientHeight / item.clientWidth > 1.66) {
          item.classList.add('breakout-section__item--image--tall')
        }
      } else if (item.tagName.toLowerCase() === 'p') {
        item.classList.add('breakout-section__item--text')
      } else if (item.classList.contains('pullquote')) {
        item.classList.add('breakout-section__item--pullquote')
      } else {
        item.classList.add('breakout-section__item--unknown')
      }
    },

    prependTextBlock(item) {
      const caption = item.querySelector('.figcaption__caption')
      const p = document.createElement('p')
      p.innerHTML = caption.innerHTML
      p.className = 'breakout-section__item breakout-section__item--text'
      item.insertAdjacentElement('beforebegin', p)
      caption.parentElement.removeChild(caption)
    },

    setSectionSizes() {
      this.sections.forEach(section => {
        const scrollWidth = section.wrapper.scrollWidth - section.wrapper.clientWidth + window.innerHeight
        section.container.style.height = `${scrollWidth}px`
      })
    },

    addHorizontalScrollListener() {
      this.currentY = false
      this.deltaY = false

      // https://alvarotrigo.com/blog/scroll-horizontally-with-mouse-wheel-vanilla-java/
      const scrollCB = (e) => this.horizontalScroll(e)

      // only use the scroll callback when a section is actually in view
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.addEventListener('scroll', scrollCB, {passive: true})
          } else {
            window.removeEventListener('scroll', scrollCB, {passive: true})
            if (entry.target.getBoundingClientRect().top < 0) { // scroll below section 
              this.resetPosition(entry.target, false)
            } else { // scroll above section
              this.resetPosition(entry.target, true)
            }
          }
        })
      }, { rootMargin: '-50%' })

      this.sections.forEach(section => observer.observe(section.container))
    },

    horizontalScroll(e) {
      this.sections.forEach(section => {
        const container = section.container
        if (this.inFullView(container)) {
          const isPlaceHolderAboveTop = this.offsetTop(container) < document.documentElement.scrollTop
          const isPlaceHolderBelowBottom = this.offsetTop(container) + container.offsetHeight > document.documentElement.scrollTop + innerHeight
          const scrollHorizontally = isPlaceHolderAboveTop && isPlaceHolderBelowBottom

          if (scrollHorizontally) {
            let deltaY = false
            if (e.deltaY) {
              deltaY = e.deltaY
            } else {
              section.scrollTop = section.scrollTop || document.documentElement.scrollTop
              deltaY = document.documentElement.scrollTop - section.scrollTop
              section.scrollTop = document.documentElement.scrollTop
            }

            if (deltaY) {
              section.scrollLeft = section.scrollLeft || 0
              section.scrollLeft += deltaY
              section.wrapper.style.transform = `translate3d(-${section.scrollLeft}px, 0, 0)`
            }
          }
        } else {
          section.scrollTop = false
        }
      })
    },

    resetPosition(breakoutSection, isAbove) {
      this.sections.forEach(section => {
        if (section.container.isEqualNode(breakoutSection)) {
          const container = section.container.querySelector('.breakout-section__wrapper div')
          if (isAbove) {
            section.scrollLeft = 0
            container.style.transform = 'translate3d(0, 0, 0)'
          } else {
            let scrollRightTransform = parseInt(breakoutSection.style.height) - innerHeight;
            container.style.transform = `translate3d(-${scrollRightTransform}, 0, 0)`
            section.scrollLeft = scrollRightTransform
          }
        }
      })
    },

    inFullView(el) {
      const rect = el.getBoundingClientRect()
      return rect.top <= 0 && rect.bottom > document.documentElement.clientHeight
    },

    offsetTop(el) {
      const rect = el.getBoundingClientRect()
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      return Math.round(rect.top + scrollTop)
    }
  }

  IGArchive.init()
}())
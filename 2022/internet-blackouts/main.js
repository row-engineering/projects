import data from './data'

(function () {
  window.Blackouts = {
    // TO DO
    //  - clicking on nav or loading on a hash feels a little glitchy sometimes? like sometimes it doesn't work?
    init() {
      document.body.classList.add('blackouts')

      this.headings = [...document.querySelectorAll('.post-content h5 + h2')]
      this.sections = []

      this.initHeader()
      this.initNavs()
      this.initContent()
      this.scrollToSection()
      this.updateSectionState()
      this.setEmbedFallbackImgs()
      this.addEventListeners()
      this.recircObserver()
      this.manageGlitchImages()
    },

    /* HEADER */
    initHeader() {
      const header = document.querySelector('.post-header')
      const headerText = header.querySelector('.post-header__text')

      // add <span>s for black text background
      const hed = headerText.querySelector('.post-header__text__title')
      const dek = headerText.querySelector('.post-header__text__dek')
      hed.innerHTML = `<span class="black-bar">${hed.innerHTML}</span>`
      dek.innerHTML = `<span class="black-bar">${dek.innerHTML}</span>`

      // insert header TOC
      let headerTOC = '<div class="blackouts__toc"><ul>'
      this.headings.forEach(heading => {
        const chapter = heading.previousElementSibling
        const headingWithSpans = '<span>' + heading.innerText.split(' ').join('</span> <span>') + '</span>'
        headerTOC += `
          <a href="#${heading.id}">
            <li>
              <span><span class="black-bar">${chapter.innerText}:</span></span>
              <span><span class="black-bar black-bar__spacing">${headingWithSpans}</span></span>
            </li>
          </a>
        `
      })
      headerTOC += '</ul></div>'
      headerText.insertAdjacentHTML('beforeend', headerTOC)

      // init header video
      this.header = {
        background: header.querySelector('.post-header__image') || false,
        text: headerText,
        inFullView: null
      }

      this.setActiveHeader()
    },

    setActiveHeader() {
      const rect = this.header.text.getBoundingClientRect()
      const inFullView = rect.top <= 0 && rect.bottom > window.innerHeight

      if (inFullView !== this.header.inFullView) {
        inFullView ? this.header.background.classList.add('active') : this.header.background.classList.remove('active')
        this.header.inFullView = inFullView
      }
    },

    /* NAVIGATION */
    initNavs() {
      this.createNavs()

      this.mobileNav = document.querySelector('.blackouts__nav--mobile')
      this.mobileNavItems = document.querySelectorAll('.blackouts__nav--mobile li')
      this.mobileNavLinks = document.querySelectorAll('.blackouts__nav--mobile a')
      this.desktopNavItems = document.querySelectorAll('.blackouts__nav--desktop li')
      this.mobileNavHeader = document.querySelector('.blackouts__nav__header span')

      this.updateNavs()
    },

    createNavs() {
      let markup = '<ul>'
      this.headings.forEach(heading => {
        markup += `<a href="#${heading.id}"><li>${heading.innerText}</li></a>`
      })
      markup += '</ul>'

      const postContainer = document.querySelector('.post-container')
      if (postContainer) {
        const mobileNav = `
          <div class="blackouts__nav blackouts__nav--mobile">
            <button class="blackouts__nav__header" aria-label="Toggle section menu">
              <span></span>
              <svg class="chevron"><use xlink:href='#chevron'></use></svg>
              <svg class="x"><use xlink:href='#X'></use></svg>
            </button>
            ${markup}
          </div>
        `
        postContainer.insertAdjacentHTML('afterbegin', mobileNav)
      }

      const readingHeadline = document.querySelector('.reading-header__headline')
      if (readingHeadline) {
        const desktopNav = `
          <div class="blackouts__nav blackouts__nav--desktop">
            ${markup}
          </div>
        `
        readingHeadline.insertAdjacentHTML('afterend', desktopNav)
      }
    },

    updateNavs(activeIdx = false) {
      this.headings.forEach((heading, idx) => {
        if (idx === activeIdx || activeIdx === false && location.hash.indexOf(heading.id) > 0) {
          this.setNavItem(idx, true)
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

    updateNavProgressBar(idx) {
      this.headings.forEach((h, i) => {
        if (i === idx) {
          const section = this.sections[i]
          if (section) {
            let portionRead = Math.abs(section.el.getBoundingClientRect().top) / section.height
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

    /* CHAPTERS */
    initContent() {
      // wait for endmark to load, since it only targets direct children of .post-content
      if (document.querySelector('.endmark')) {
        this.groupContent()
      } else {
        const interval = setInterval(() => {
          if (document.querySelector('.endmark')) {
            this.groupContent()
            clearInterval(interval)
          }
        }, 100)
      }
    },

    groupContent() {
      const postContent = document.querySelector('.post-content')
      this.headings.forEach(heading => {
        this.headingMarkup(heading)
        this.sectionMarkup(heading, postContent)
      })
      this.createAsides()
    },

    headingMarkup(heading) {
      heading.innerHTML = `<span>${heading.innerText}</span>`
      const span = heading.querySelector('span')
      span.dataset.content = span.innerText
    },

    sectionMarkup(heading, postContent) {
      const section = document.createElement('section')
      section.className = 'blackouts__section'
      section.dataset.section = heading.id

      section.appendChild(heading.previousElementSibling)  // start with the pre-header (e.g. Part 1, Part 2, etc)

      let el = heading
      while (el && !this.headings.includes(el.nextElementSibling)) {
        const next = el.nextElementSibling
        section.appendChild(el)
        el = next
      }

      if (el && el.nextElementSibling) {
        postContent.insertBefore(section, el)
      } else {
        postContent.appendChild(section)
      }

      this.sections.push({
        el: section,
        height: section.clientHeight
      })
    },

    scrollToSection() {
      const hash = location.hash.replace('#/', '')
      const sectionHeader = document.getElementById(hash)
      if (sectionHeader) {
        const top = sectionHeader.getBoundingClientRect().top
        scrollTo(0, scrollY + top)
      }
    },

    findActiveSection() {
      let active = false
      for (let i = this.headings.length - 1; i >= 0; i--) {
        const heading = this.headings[i]
        const rect = heading.getBoundingClientRect()
        if (rect.top <= innerHeight * .333) {
          active = i
          break
        }
      }
      return active
    },

    updateActiveSection(idx) {
      if (idx !== false) {
        const slug = this.headings[idx].id
        if (location.hash.indexOf(slug) < 0) {  // only update when the in-view section is not the current one
          location.hash = `#/${slug}`
          this.updateNavs(idx)
        }
      } else {
        history.pushState('', document.title, location.pathname + location.search)
      }
    },

    /* ASIDES */
    createAsides() {
      this.createGlossary()
      this.createStepThrough()
    },

    createGlossary() {
      let cardHTML = '<div class="blackouts__aside blackouts__aside--glossary"><div class="aside__wrapper">'
      data.glossary.forEach(card => {
        cardHTML += `
          <div class="card_container aside__item">
            <div class="card">
              <div class="front">
                <div class="curl"></div>
                <h3>${card.term}</h3>
                <p>${card.definition}</p>
              </div>
              <div class="back">
                <p>${card.cardBack}</p>
              </div>
            </div>
          </div>
        `
      })
      cardHTML += '</div></div>'

      const insertionPt = document.querySelector('.blackouts__section:nth-child(3) p:nth-last-of-type(8)')
      if (insertionPt) {
        insertionPt.insertAdjacentHTML('afterend', cardHTML)
        const cards = document.querySelectorAll('.card')
        cards.forEach((card) => card.addEventListener('click', () => {
          card.classList.toggle('flipCard')
        })
        )
      }
    },

    createStepThrough() {
      let instructionsHTML = document.createElement('div')
      instructionsHTML.classList.add('blackouts__aside', 'blackouts__aside--stepthrough');
      const list = document.querySelector('h3 + p + ol')
      if (list) {
        const listItems = list.querySelectorAll('li')
        const description = list.previousElementSibling
        const title = description.previousElementSibling
        list.parentElement.removeChild(title)
        list.parentElement.removeChild(description)

        let innerHTML = `
          <div class="aside__wrapper">
            <div class="step_container aside__item title_box">
              <h3>${title.innerText}</h3>
              <p>${description.innerText}</p>
            </div>
        `
        for (let i = 0; i < listItems.length; i++) {
          innerHTML += `
              <div class="step_container aside__item">
                <span>${i + 1}</span>
                <p>${listItems[i].innerText}</p>
              </div>
            `
        }
        innerHTML += '</div>'

        instructionsHTML.innerHTML = innerHTML
        list.parentElement.replaceChild(instructionsHTML, list)
      }
    },

    /* EMBEDS */
    setEmbedFallbackImgs() {
      this.embeds = document.querySelectorAll('.embed--restofworld')
      this.embeds.forEach(embed => {
        if (embed.classList.contains('embed--fallback')) {
          this.setEmbedFallbackImg(embed)
        }
      })
    },

    setEmbedFallbackImg(embed) {
      const image = embed.querySelector('.image')
      const imageWrapper = image.querySelector('.image__wrapper')
      const embedWrapper = embed.querySelector('.embed__wrapper')
      const embedId = embedWrapper.id.replace('-index', '')
      const img = imageWrapper.querySelector('img')
      const loaded = !image.classList.contains('unloaded')
      const imgDir = `/wp-content/projects/2022/internet-blackouts/embeds/${embedId}/fallbacks`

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
          <source ${srcset}="${imgDir}/desktop.png" media="(min-width: 768px)">
          <source ${srcset}="${imgDir}/mobile.png" media="(max-width: 768px)">
          <img sizes="${img.sizes}" ${src}="${imgDir}/mobile.png">
        </picture>
      `

      if (!loaded) {
        if (window.LazyLoad) {
          LazyLoad.observe()
        } else {
          const interval = setInterval(() => {
            if (window.LazyLoad) {
              LazyLoad.observe()
              clearInterval(interval)
            }
          }, 300)
        }
      }
    },

    /* EVENTS */
    addEventListeners() {
      // on scroll
      window.addEventListener('throttledscroll', () => {
        this.updateSectionState()
        this.setActiveHeader()
        this.mobileNav.classList.remove('open')
      })

      // toggling mobile nav
      this.mobileNavHeader.addEventListener('click', () => {
        this.mobileNav.classList.toggle('open')
      })

      const postContent = document.querySelector('.post-content')
      postContent.addEventListener('click', () => {
        if (this.mobileNav.classList.contains('open')) {
          this.mobileNav.classList.remove('open')
        }
      })

      // clicking on nav items
      this.desktopNavItems.forEach((item, idx) => item.addEventListener('click', () => {
        this.updateNavs(idx)
      }))

      this.mobileNavLinks.forEach((item, idx) => item.addEventListener('click', () => {
        this.mobileNav.classList.remove('open')
        this.updateNavs(idx)
      }))

      document.querySelectorAll('.blackouts__toc ul a').forEach((item, idx) => item.addEventListener('click', () => {
        this.mobileNav.classList.remove('open')
        this.updateNavs(idx)
      }))

      // setting iframe sizes
      window.addEventListener('message', e => {
        if (e.origin === location.origin) {
          this.embeds.forEach(embed => {
            const iframe = embed.querySelector('iframe')
            if (iframe.contentWindow === e.source) {
              const message = JSON.parse(e.data)
              iframe.height = `${message.content}px`
            }
          })
        }
      })
    },

    recircObserver() {
      // TO DO: If/when this is formalized within the CMS, incorporate this within reading header logic
      if (r.isDesktop()) {
        const recirc = document.querySelector('.footer-recirc')
        if (recirc) {
          const self = this
          // hide the desktop sharing icons when recirc comes into view
          const setRecircClass = function () {
            const recircInView = recirc.getBoundingClientRect().top <= window.innerHeight
            if (recircInView) {
              document.body.classList.add('recirc-in-view')
              window.setTimeout(self.onPause.bind(self), 150)
            } else {
              document.body.classList.remove('recirc-in-view')
            }
          }
          window.addEventListener('throttledscroll', setRecircClass)
        }
      }
    },

    updateSectionState() {
      const activeIdx = this.findActiveSection()
      this.updateActiveSection(activeIdx)
      this.updateNavProgressBar(activeIdx)
    },

    manageGlitchImages() {
      // glitch-this
      if (r.isDesktop()) {

        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        if (mediaQuery.matches) {
          console.log('prefers-reduced-motion')
          return
        }

        const self = this
        let observer = new MutationObserver(function(mutations) {
          mutations.forEach(function(mutationRecord) {
            console.log('mutation record')
            const figureEl = mutationRecord.target
            const isGlitched = figureEl.getAttribute('data-glitched') || false
            const isLoaded = (figureEl.className.indexOf(' loaded') > -1)
            if (!isGlitched && isLoaded) {
              figureEl.setAttribute('data-glitched', true )
              self.renderGlitchedImage( figureEl, mutationRecord )
            } else {
              console.log('Glicthing has already run or image not loaded')
            }
          })
        })

        const glitchImageEls = document.querySelectorAll('.glitch-this')
        if (glitchImageEls.length) {
          const l = glitchImageEls.length
          for (var i=0; i<l; i++) {
            let figureEl = glitchImageEls[i]
            console.log('figureEl', figureEl)
            observer.observe(figureEl, { attributes : true, attributeFilter : ['style', 'class', 'className'] });
          }
        }
      }
    },

    renderGlitchedImage( figureEl, mutationRecord ) {

      console.log('renderGlitchedImage ', figureEl, mutationRecord);

      const wrapperEl = figureEl.querySelector('.image__wrapper')
			const img = wrapperEl.querySelector('img')
			const currentSrc = img.currentSrc;
      if (currentSrc) {
        const w = img.width
        const h = img.height
        wrapperEl.style.width = w + 'px'
        wrapperEl.style.height = h + 'px'

        img.parentElement.removeChild(img);
        const itemHTML = '<div class="glitch__item" style="background-image: url(' + currentSrc + ');"></div>'
        wrapperEl.innerHTML = [
          itemHTML, itemHTML, itemHTML, itemHTML, itemHTML
        ].join('')
      } else {
        console.log('currentSrc is not supported')
      }

    }
  }

  Blackouts.init()
}())
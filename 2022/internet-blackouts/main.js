(function() {
	window.Blackouts = {
		init() {
      document.body.classList.add('blackouts')

      this.headings = document.querySelectorAll('.post-content h3')

      this.initNavs()
      this.scrollToSection()
      this.updateActiveSection()
      this.addEventListeners()
		},

    initNavs() {
      this.createNavs()

      this.mobileNav = document.querySelector('.blackouts__nav--mobile')
      this.mobileNavItems = document.querySelectorAll('.blackouts__nav--mobile li')
      this.desktopNavItems = document.querySelectorAll('.blackouts__nav--desktop li')
      this.mobileNavHeader = document.querySelector('.blackouts__nav__header span')

      this.updateNavs()
    },

    createNavs() {
      let markup = '<ul>'
      this.headings.forEach(heading => {
        markup += `<li><a href="#${heading.id}">${heading.innerText}</a></li>`
      })
      markup += '</ul>'

      const postContainer = document.querySelector('.post-container')
      if (postContainer) {
        const mobileNav = `
          <div class="blackouts__nav blackouts__nav--mobile">
            <button class="blackouts__nav__header" aria-label="Toggle section menu">
              <span></span>
              <svg><use xlink:href='#X'></use></svg>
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

    scrollToSection() {
      const hash = location.hash.replace('#/', '')
			const section = document.getElementById(hash)
			if (section) {
				const top = section.getBoundingClientRect().top
				scrollTo(0, scrollY + top)
			}
    },

		updateActiveSection() {
      let active = false
      for (let i = this.headings.length - 1; i >= 0; i--) {
				const heading = this.headings[i]
				const rect = heading.getBoundingClientRect()
				if (rect.top <= innerHeight * .333) {
          active = heading.id
					if (location.hash.indexOf(heading.id) < 0) {  // only update when the in-view section is not the current one
            location.hash = `#/${heading.id}`
            this.updateNavs(i)
					}
					break
				}
			}
      if (!active) {
        history.pushState('', document.title, location.pathname + location.search)
      }
		},

    updateNavs(activeIdx = false) {
      this.headings.forEach((heading, idx) => {
        if (idx === activeIdx || location.hash.indexOf(heading.id) > 0) {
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

    addEventListeners() {
      window.addEventListener('throttledscroll', () => this.updateActiveSection())
      this.mobileNavHeader.addEventListener('click', () => { this.mobileNav.classList.toggle('open') })
      this.mobileNavItems.forEach(item => item.addEventListener('click', () => { this.mobileNav.classList.remove('open') }))
    }
	}

	Blackouts.init()
}())
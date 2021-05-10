import data from './data'

import Templates from './templates'
import '../../shared/utils/template'

import ElastiStack from '../../vendor/elastistack/elastistack.row';
import throttle from  '../../shared/utils/throttle'

(function() {
	const LandingPage = {
		init() {
			this.sections = []
			this.sectionCount = 0
			this.headerHeight = innerHeight


			this.container = document.querySelector('.page-content')
			this.navigation = false
			// this.backToTop = false

			this.insertNewElements()
			this.insertContent()
			this.loadScripts()
			this.addNavigation()
			this.scrollToSection()
			this.initBTSGallery()
			this.initNewsletterSignup()
			this.addListeners()
		},

		insertNewElements() {
			const heading = document.querySelector('.page-heading')
			if (heading) {
				// subtitle
				const subtitle = 'Last May, we set out to explore technology and its impact outside the Western bubble. Here’s what happened.'
				heading.insertAdjacentHTML('beforeend', `<h3 class="page-heading__subtitle">${subtitle}</h3>`)

				// sizzle video
				const prefetchLinks = '<link rel="preconnect" href="https://player.vimeo.com"/><link rel="dns-prefetch" href="https://player.vimeo.com"/>'
				const sizzleVideo = `
					<figure class="unloaded page-heading__video">
						<iframe frameborder="0" data-src="https://player.vimeo.com/video/546707175?controls=1"></iframe>
					</figure>
				`
				document.head.insertAdjacentHTML('beforeend', prefetchLinks)
				heading.insertAdjacentHTML('beforeend', sizzleVideo)
			}

			const articleEl = document.querySelector('main > article')
			if (articleEl) {
				// sign-off
				const signOff = `
					<div class="anniversary-signoff palette-10">
						<div class="anniversary-signoff__text meta">
							If you made it this far, you’re the kind of reader who made this year possible. Thank you!
						</div>
					</div>
				`
				articleEl.insertAdjacentHTML('beforeend', signOff)

				// back-to-top btn
				const backToTop = `
					<a href="#" class="anniversary-zoomup" aria-label="back to top"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="14" viewBox="0 0 30 14" fill="none"><path d="M29 0.999997L15.2154 13L0.999999 1"></path></svg></a>
				`
				articleEl.insertAdjacentHTML('beforeend', backToTop)
				// this.backToTop = document.querySelector('.anniversary-zoomup')
			}
		},

		insertContent() {
			this.container.innerHTML = '';

			for (const section in data) {
				if (Templates[section]) {
					this.container.innerHTML += template(Templates[section], data[section])
				}
			}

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

			this.sections = document.querySelectorAll('.anniversary-section')
			this.sectionCount = this.sections.length
		},

		loadScripts() {
      ['draggabilly/draggabilly.pkgd.min.js', 'modernizr/modernizr.custom.js'].forEach(s => {
        const script = document.createElement('script')
        script.src = `/wp-content/projects/vendor/${s}`
        script.onerror = () => console.log('A required script failed to load')
        script.onload = () => {
					LandingPage.initStacks()
				}
        document.body.insertAdjacentElement('beforeend', script)
      })
    },

    initStacks() {
      if (typeof Draggabilly !== 'undefined' && typeof Modernizr !== 'undefined') {
        const opts = {
          stackSize: 2,
          itemsClassName: 'lp-quote'
        }
				const stacks = document.querySelectorAll('.elasticstack')
				stacks.forEach(stack => new ElastiStack(stack, opts))
      }
    },

		addNavigation() {
			let navHTML = '<nav class="anniversary-navigation meta">'
			for (const section in data) {
				const navInfo = data[section].navigation
				if (navInfo) {
					navHTML += `<li data-section="${navInfo.hash}"><a href="#${navInfo.hash}">${navInfo.text}</a></li>`
				}
			}
			navHTML += '</nav>'

			this.container.insertAdjacentHTML('beforebegin', navHTML)

			this.navigation = document.querySelector('.anniversary-navigation')
		},

		scrollToSection() {
			const hash = location.hash.replace('#/', '')
			const section = document.getElementById(hash)
			if (section) {
				if (section.classList.contains('collapsed')) {
					const toggleBtn = section.querySelector('.anniversary-section__btn--toggle')
					if (toggleBtn) {
						this.toggleSection(toggleBtn)
					}
				}

				const navHeight = window.matchMedia('(min-width: 768px').matches ? 70 : 50
				const top = section.getBoundingClientRect().top
				scrollTo(0, pageYOffset + top - navHeight)

				this.updateNav(section)
			}
		},

		initBTSGallery() {
			const gallery = document.querySelector('.bts-gallery__wrapper')
			const prevBtn = document.querySelector('.bts-gallery__arrow--prev')
			const nextBtn = document.querySelector('.bts-gallery__arrow--next')

			let btsGalleryIdx = 0
			let btsGalleryTotal = gallery.children.length

			prevBtn.addEventListener('click', () => {
				btsGalleryIdx--
				this.transformGallery(gallery, btsGalleryIdx)
				if (btsGalleryIdx === 0) prevBtn.classList.add('hidden')
				nextBtn.classList.remove('hidden')
			})

			nextBtn.addEventListener('click', () => {
				btsGalleryIdx++
				this.transformGallery(gallery, btsGalleryIdx)
				if (btsGalleryIdx === btsGalleryTotal - 1) nextBtn.classList.add('hidden')
				prevBtn.classList.remove('hidden')
			})
		},

		transformGallery(gallery, idx) {
			const padding = window.matchMedia('(min-width: 768px').matches ? 25 : 20
			gallery.style.transform = `translateX(calc(-${idx * 100}% - ${idx * padding}px)`
		},

		initNewsletterSignup() {
			const signup = this.container.querySelector('.newsletter-form')
			if (signup) {
				if (NewsletterSignup) {
					new NewsletterSignup(signup)
				} else {
					const interval = setInterval(() => {
						if (NewsletterSignup) {
							new NewsletterSignup(signup)
							clearInterval(interval)
						}
					}, 300)
				}
			}
		},

		addListeners() {
			// update hash on scroll
			window.addEventListener('scroll', () => throttle(this.updateSection, 100))

			// expand/collapse sections
			const toggleBtns = this.container.querySelectorAll('.anniversary-section__btn--toggle')
			toggleBtns.forEach(btn => btn.addEventListener('click', (e) => this.toggleSection(e.currentTarget)))
		},

		updateSection() {
			let hash = ''
			let currentSection = false
			// if we've scrolled past half the header...
			if (pageYOffset > LandingPage.headerHeight/2) {
				// find the section in view
				for (let i = 0; i < LandingPage.sectionCount; i++) {
					const section = LandingPage.sections[i]
					const bounds = section.getBoundingClientRect()
					if (bounds.top <= 200 && bounds.bottom > 100) {
						currentSection = section
						hash = section.id
						break
					}
				}
			}
			// update the hash & color palette
			const lastHash = window.location.hash.replace( '#/', '' )
			if (lastHash !== hash) {
				if (hash.length) {
					window.location.hash = `/${hash}`
				} else {
					history.replaceState(null, null, ' ')
				}
				LandingPage.updateNav(currentSection)
			}
		},

		updateNav(section) {
			const activeItem = this.navigation.querySelector('.active')
			if (activeItem) activeItem.classList.remove('active')

			if (section) {
				const currentNavItem = this.navigation.querySelector(`li[data-section="${section.id}"]`)

				if (data[section.dataset.key]) {
					const palette = data[section.dataset.key].palette
					this.navigation.className = `anniversary-navigation meta ${palette}`
					// this.backToTop.className = `anniversary-zoomup ${palette}`
				}

				if (currentNavItem) {
					currentNavItem.classList.add('active')
				}
			} else {
				this.navigation.className = 'anniversary-navigation meta'
				// this.backToTop.className = 'anniversary-zoomup'
			}
		},

		toggleSection(toggleBtn) {
			const section = toggleBtn.closest('.anniversary-section')
			if (section) {
				if (section.classList.contains('collapsed')) {
					section.classList.remove('collapsed')
					const span = toggleBtn.querySelector('span')
					if (span) {
						span.innerText = 'Collapse'
					}
				} else {
					section.classList.add('collapsed')
					const span = toggleBtn.querySelector('span')
					if (span) {
						span.innerText = 'Expand'
					}
				}
			}
		}
	}

	LandingPage.init()
}())
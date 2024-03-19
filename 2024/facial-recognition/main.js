import loadScript from '../../shared/utils/load-script'

(function() {
	const FacialRecognition = {
		targetLayers: {
			landscape: [
				false,
				false,
				false,
				false,
				[
					{ b: 7, l: 12.5, s: 11 },
					{ b: 28, l: 40, s: 9 },
					{ b: 11, l: 56, s: 12 },
				],
				[
					{ b: 73, l: 12.5, s: 13 },
					{ b: 37, l: 9, s: 17 },
					{ b: 7, l: 42, s: 18 },
					{ b: 13, l: 83, s: 15 },
					{ b: 52, l: 79, s: 13 },
				],
			],
			portrait: [
				false,
				false,
				false,
				false,
				false,
				[
					{ b: 78, l: 1, s: 14 },
					{ b: 82, l: 58, s: 14 },
					{ b: 55, l: 3, s: 14 },
					{ b: 29, l: -2, s: 18 },
					{ b: 7, l: 42, s: 20 },
					{ b: 13, l: 83, s: 15 },
				],
			]
		},

		init() {
			document.body.classList.add('facial-recognition')

			this.headings = [...document.querySelectorAll('.post-content h5 + h2')]
			this.sections = []

			this.initHeader()
			this.initNavs()
			this.initContent()
			this.scrollToSection()
			this.updateSectionState()
			this.addNavEventListeners()
			this.addEmbedHeightListener()
		},

		/**********
		 * HEADER *
		 **********/
		initHeader() {
			const conveyorHeader = document.querySelector('.post-header--conveyor')
			if (conveyorHeader) {
				this.conveyor = conveyorHeader.querySelector('.conveyor')

				this.hideUnusedThings()

				const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
				if (!reducedMotion) {
					loadScript('scroll-timeline/scroll-timeline.min.js', () => this.animateEye())
					// this.animateEye()
					this.setScreenVars()
					this.animateTargets()
					this.animateElsInView()

					window.addEventListener('debouncedresize', () => {
						this.setScreenVars()
						this.animateTargets()
					})
				}
			}
		},

		hideUnusedThings() {
			const screens = this.conveyor.querySelectorAll('.conveyor-screen')
			screens.forEach(screen => {
				// some conveyors don't have text, hide the text box
				const text = screen.querySelector('.conveyor-screen__text-container')
				if (text.innerText.trim() === '') {
					text.classList.add('hidden')
				}
				// the long illustration requires more screens on desktop than on mobile
				// if the screen doesn't have a responsive image, then it should be hidden on mobile
				if (!screen.querySelector('picture')) {
					screen.classList.add('desktop-only')
				}
			})
		},

		setScreenVars() {
			this.isPortrait = window.matchMedia('(orientation: portrait) and (max-height: 899px)').matches
			this.screenHeight = this.isPortrait ? innerWidth : innerWidth / 16 * 9
		},

		animateElsInView() {
			const observer = new IntersectionObserver((entries) => {
				const entry = entries[0]
				const el = entry.target
				if (entry.isIntersecting) {
					el.classList.add('animating')
				} else {
					el.classList.remove('animating')
				}
			}, { threshold: .01, rootMargin: '34%' })

			const firstInteractionCB = () => {
				const animatableImgs = this.conveyor.querySelectorAll('.conveyor-screen__asset .js-animate')
				animatableImgs.forEach(el => {
					if (r.inView(el)) {
						el.classList.add('animating')
					}
					observer.observe(el)
				})
				window.removeEventListener('scroll', firstInteractionCB)
			}

			window.addEventListener('scroll', firstInteractionCB)
		},

		animateEye() {
			this.firstScreen = this.conveyor.querySelector('.conveyor-screen')
			this.firstScreen.classList.add('eye-screen')
			const img = this.firstScreen.querySelector('img')

			if (img.height) {
				img.classList.add('js-animate')
				// if (r.inView(img)) {
				// 	img.classList.add('animating')
				// }
				this.animateEyeOnScroll()
			} else {
				let count = 1
				const interval = setInterval(() => {
					if (img.height) {
						img.classList.add('js-animate')
						// if (r.inView(img)) {
						// 	img.classList.add('animating')
						// }
						this.animateEyeOnScroll()
						clearInterval(interval)
					} else if (count > 10) {
						clearInterval(interval)
					} else {
						count++
					}
				}, 100)
			}
		},

		animateEyeOnScroll() {
			const eyeImg = this.firstScreen.querySelector('img')

			eyeImg.animate(
				{
					filter: ['drop-shadow(0px 0px 0px var(--dmb))', 'drop-shadow(0px 0px 200px var(--dmb))'],
					transform: ['scale(1) translateY(0%)', 'scale(1.5) translateY(-50%)'],
				},
				{
					fill: 'forwards',
					timeline: new ViewTimeline({
						subject: this.firstScreen
					}),
					rangeStart: 'exit',
					rangeEnd: 'exit',
				}
			)

			// remove eye's fixed positioning at a certain point
			const unstickTheEye = () => {
				let bottom = this.firstScreen.getBoundingClientRect().bottom
				if (bottom < innerHeight * .2 && !eyeImg.classList.contains('unstick')) {
					const top = this.firstScreen.getBoundingClientRect().top * -1
					eyeImg.classList.add('unstick')
					eyeImg.setAttribute('style', `--top: ${top}px;`)
				} else if (bottom >= innerHeight * .2 && eyeImg.classList.contains('unstick')) {
					eyeImg.classList.remove('unstick')
					eyeImg.setAttribute('style', '--top: 0px;')
				}
			}

			// window.addEventListener('scroll', unstickTheEye)
		},

		animateTargets() {
			const headerImgs = this.conveyor.querySelectorAll('.conveyor-screen .image__wrapper')
			headerImgs.forEach((img, idx) => {
				// if triggering this function after a resize, delete old layers
				const existingLayers = img.querySelectorAll('.target-layer')
				if (existingLayers) {
					existingLayers.forEach(l => l.parentElement.removeChild(l))
				}
	
				const key = this.isPortrait ? 'portrait' : 'landscape'
				if (this.targetLayers[key][idx]) {
					for (let i = 0, l = this.targetLayers[key][idx].length; i < l; i++) {
						const pos = this.targetLayers[key][idx][i]
						const style = `--bottom: ${pos.b}%; --left: ${pos.l}%; --size: ${pos.s}vw;`
						const layerHTML = `<div class="target-layer" style="${style}"></div>`
						img.insertAdjacentHTML('beforeend', layerHTML)
					}
					img.classList.add('js-animate')
				}
			})
		},

		/********
		 * NAVS *
		 ********/
		initNavs() {
			this.createNavs()

			this.mobileNav = document.querySelector('.facial-recognition__nav--mobile')
			this.mobileNavItems = document.querySelectorAll('.facial-recognition__nav--mobile li')
			this.mobileNavLinks = document.querySelectorAll('.facial-recognition__nav--mobile a')
			this.desktopNavItems = document.querySelectorAll('.facial-recognition__nav--desktop li')
			this.mobileNavHeader = document.querySelector('.facial-recognition__nav__header span')

			this.updateNavs()
		},

		createNavs() {
			let markup = '<ul>'
			this.headings.forEach(heading => {
				markup += `
				<li>
					<a href="#${heading.id}">
							<span class="chapter-prefix">${heading.previousElementSibling.innerText}:</span>
							<span class="chapter-title">${heading.innerText}</span>
						</a>
					</li>
				`
			})
			markup += '</ul>'

			const headerText = document.querySelector('.post-header__text')
			if (headerText) {
				const headerNav = `<div class="facial-recognition__toc">${markup}</div>`
				headerText.insertAdjacentHTML('beforeend', headerNav)
			}

			const postContainer = document.querySelector('.post-container')
			if (postContainer) {
				const mobileNav = `
					<div class="facial-recognition__nav facial-recognition__nav--mobile">
						<button class="facial-recognition__nav__header" aria-label="Toggle section menu">
							<span></span>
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
					<h2 class="reading-header__headline">Facial Recognition</h2>
					<div class="facial-recognition__nav facial-recognition__nav--desktop">
						${markup}
					</div>
				`
				readingHeader.insertAdjacentHTML('afterbegin', desktopNav)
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
				this.mobileNavHeader.innerText = this.mobileNavItems[idx].querySelector('.chapter-title').innerText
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

		/***********
		 * CONTENT *
		 ***********/
		initContent() {
			const endmark = document.getElementsByClassName('endmark')
			const chapterBreaks = document.getElementsByClassName('chapter_break')
			let contentGrouped = false
			let chapterBreaksSwitched = false
			
			// endmark only targets direct children of .post-content, so wait for it before grouping content
			if (endmark.length) {
				this.groupContent()
				contentGrouped = true
			}

			// wait for JS to insert our chapter breaks before switching them out
			if (chapterBreaks.length) {
				this.replaceChapterBreaks(chapterBreaks)
				chapterBreaksSwitched = true
			}

			if (!contentGrouped || !chapterBreaksSwitched) {
				const interval = setInterval(() => {
					if (endmark.length && !contentGrouped) {
						this.groupContent()
						contentGrouped = true
					}
					if (chapterBreaks.length && !chapterBreaksSwitched) {
						this.replaceChapterBreaks(chapterBreaks)
						chapterBreaksSwitched = true
					}
					if (contentGrouped && chapterBreaksSwitched) {
						clearInterval(interval)
					}
				}, 100)
			}
		},

		/************
		 * CHAPTERS *
		 ************/
		groupContent() {
			const postContent = document.querySelector('.post-content')
			this.headings.forEach(heading => this.sectionMarkup(heading, postContent))
		},

		sectionMarkup(heading, postContent) {
			const section = document.createElement('section')
			section.className = 'facial-recognition__section'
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

		/************
		 * ENDMARKS *
		 ************/
    replaceChapterBreaks(chapterBreaks) {
      Array.from(chapterBreaks).forEach((cb, i) => {
				cb.innerHTML = ''
				for (let i = 0, t = 3; i < t; i++) {
					cb.innerHTML += '<img src="/wp-content/projects/2024/facial-recognition/layers/bullet-active.png">'
				}
      })
    },

		/**********
		 * EVENTS *
		 **********/
		addNavEventListeners() {
			// on scroll
			window.addEventListener('throttledscroll', () => {
				this.updateSectionState()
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

			document.querySelectorAll('.facial-recognition__toc ul a').forEach((item, idx) => item.addEventListener('click', () => {
				this.mobileNav.classList.remove('open')
				this.updateNavs(idx)
			}))
		},

		updateSectionState() {
			const activeIdx = this.findActiveSection()
			this.updateActiveSection(activeIdx)
			this.updateNavProgressBar(activeIdx)
		},

		addEmbedHeightListener() {
			const embeds = document.querySelectorAll('.embed--restofworld iframe')
      window.addEventListener('message', e => {
        if (e.origin === location.origin) {
          embeds.forEach(embed => {
            if (embed.contentWindow === e.source) {
              if (typeof e.data === 'number') {
								embed.height = `${e.data}px`
							}
            }
          })
        }
      })
		}
	}

	FacialRecognition.init()
}())
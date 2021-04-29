import data from './content'

import Templates from './templates'
import '../../shared/utils/template'

import throttle from  '../../shared/utils/throttle'

(function() {
	const LandingPage = {
		init() {
			this.content = data.content
			this.palettes = data.palettes
			this.navItems = data.navigation

			this.sections = []
			this.sectionCount = 0
			this.headerHeight = innerHeight

			this.container = document.querySelector('.page-content')
			this.navigation = false

			// TO DO:
			// add subtitle to header

			this.insertContent()
			this.addNavigation()
			this.addListeners()
		},

		insertContent() {
			this.container.innerHTML = '';

			for (const section in this.content) {
				if (Templates[section]) {
					this.container.innerHTML += template(Templates[section], this.content)
				}
			}

			this.sections = document.querySelectorAll('.anniversary-section')
			this.sectionCount = this.sections.length
		},

		addNavigation() {
			let navHTML = '<nav class="anniversary-navigation meta">'
			this.navItems.forEach(item => {
				navHTML += `<li data-section="${item.hash}"><a href="#${item.hash}">${item.text}</a></li>`
			})
			navHTML += '</nav>'

			this.container.insertAdjacentHTML('beforebegin', navHTML)

			this.navigation = document.querySelector('.anniversary-navigation')
		},

		addListeners() {
			// update hash on scroll
			window.addEventListener('scroll', () => throttle(this.updateSection, 100))

			// expand/collapse sections
			const toggleBtns = this.container.querySelectorAll('.anniversary-section__toggle')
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
					if (bounds.top <= 200 && bounds.bottom > 0) {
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
				const palette = this.palettes[section.dataset.key]
				this.navigation.className = `anniversary-navigation meta ${palette}`
				this.navigation.querySelector(`li[data-section="${section.id}"]`).classList.add('active')
			} else {
				this.navigation.className = 'anniversary-navigation meta'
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

const Row = {
	init() {
		document.body.classList.add('row')
		this.addNavigation()
		this.addEvents()
	},

	addNavigation(){
		const sections = this.getNavigationItems(false)
		this.renderNavigation(sections)
	},

	getNavigationItems(ignore) {
		let sections = []
		const ignoreFirst = (ignore) ? ignore : false
		const startPos = (ignoreFirst) ? 1 : 0
		const headerEls = document.querySelectorAll('h1')

		for (let i = startPos; i < headerEls.length; i++) {
			const el = headerEls[i]
			const label = el.innerText
			if (label) {
				const ancestor = el.closest('section')
				if (ancestor) {
					//  Add ID so anchor links will work
					const id = 'section-' + label.toLowerCase().replaceAll(' ', '-')
					if (id === 'section-impact-report') {
						continue
					}
					ancestor.id = id
					const menuItem = `<li class="section-link"><a href="#${id}">${label}</a></li>`
					sections.push(menuItem)
				}
			}
		}
		return sections
	},

	renderNavigation(sections) {
		if (sections.length > 0) {
			const menuElDesktop = document.querySelector('.header-display-desktop .header-actions-action')
			if (menuElDesktop) {
				const elDesktop = document.querySelector('.header-actions-action')
				if (elDesktop) {
					elDesktop.innerHTML = `<ul id="row-nav-desktop">${sections.join('')}</ul>`
				}
			}
			const menuElMobile = document.querySelector('.header-menu-nav')
			if (menuElMobile) {
				const elMobile = document.querySelector('.header-menu-nav-wrapper')
				if (elMobile) {
					elMobile.innerHTML = `<ul id="row-nav-mobile">${sections.join('')}</ul>`
				}
			}
		}
	},

	addEvents() {
		window.addEventListener('scroll', this.manageNavigation)
	},

	manageNavigation() {
		const body = document.querySelector('body')
		const scrollPercentage = (window.scrollY / window.innerHeight) * 100;
		if (scrollPercentage >= 70) {
			body.classList.add('row-scrolled-down')
		}
		if (scrollPercentage === 0) {
			body.classList.remove('row-scrolled-down')
		}
	},
}

document.addEventListener('DOMContentLoaded', function(){
	console.log('Row init')
	Row.init()
})

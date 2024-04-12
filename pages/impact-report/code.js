
const Row = {
	init() {
		document.body.classList.add('row')
		this.addNavigation()
		this.addEvents()
	},

	manageNavigation() {
		var body = document.querySelector('body')
		var scrollPercentage = (window.scrollY / window.innerHeight) * 100;
		if (scrollPercentage >= 70) {
			body.classList.add('row-scrolled-down')
		}
		if (scrollPercentage === 0) {
			body.classList.remove('row-scrolled-down')
		}
	},

	addNavigation(){
		const sections = this.getNavigationItems(true)
		this.renderNavigation(sections)
	},

	renderNavigation(sections) {
		if (sections.length > 0) {
			const menuElDesktop = document.querySelector('.header-display-desktop .header-actions-action') || false
			if (menuElDesktop) {
				const elDesktop = document.querySelector('.header-actions-action') || false
				if (elDesktop) {
					elDesktop.innerHTML = [
						'<ul id="row-nav-desktop">',
							sections.join(''),
						'</ul>'
					].join('')
				}
			}
			const menuElMobile = document.querySelector('.header-menu-nav') || false
			if (menuElMobile) {
				const elMobile = document.querySelector('.header-menu-nav-wrapper') || false
				if (elMobile) {
					elMobile.innerHTML = [
						'<ul id="row-nav-mobile">',
							sections.join(''),
						'</ul>'
					].join('')
				}
			}
		}
	},

	getNavigationItems(ignore) {
		let sections = []
		const ignoreFirst = (ignore) ? ignore : false
		const headerEls = document.querySelectorAll('h1')
		const startPos = (ignoreFirst) ? 1 : 0

		for (var i=startPos; i<headerEls.length; i++) {
			let el = headerEls[i]
			let label = el.innerText
			if (label) {
				let id = 'section-' + label.toLowerCase().replaceAll(' ', '-')
				sections.push([
					'<li class="section-link"><a href="#' + id + '">' + label + '</a></li>'
				].join(''))

			//  Add ID so anchor links will work
				const ancestor = el.closest("section") // el.closest(".content")
				if (ancestor) {
					ancestor.id = id
				}
			}
		}
		return sections
	},

	addEvents() {
		window.addEventListener('scroll', this.manageNavigation)
	}
}


document.addEventListener('DOMContentLoaded', function(){
	console.log('Row init')
	Row.init()
})

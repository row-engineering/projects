(function () {
	const Hiring = {
		init() {
			this.heading = document.querySelector('.page-heading')
			this.createNav()
		},

		createNav() {
			if (this.heading) {
				this.heading.insertAdjacentHTML('afterend', '<nav class="about-nav"></nav>')
				const menu = document.querySelector('#menu-about-pages')
				const nav = document.querySelector('.about-nav')
				const headingText = document.querySelector('h1').innerText
				nav && nav.insertAdjacentHTML(
					'afterbegin',
					`<h3 class="visible-hed" aria-hidden="true">${headingText}</h3>`
				)
				nav && menu && nav.insertAdjacentElement('beforeend', menu)
			}
		}
	}

	Hiring.init()
}())
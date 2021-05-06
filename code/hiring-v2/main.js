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
					`<h3 class="visible-hed" aria-hidden="true">${headingText}</h3>
					<button class="menu-button" type="button" aria-label="toggle menu">
						<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
							<path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
						</svg>
					</button>
				 `
				)
				nav && menu && nav.insertAdjacentElement('beforeend', menu)

				const button = document.querySelector('.about-nav .menu-button')

				if (button) {
					button.addEventListener('click', (e) => {
						if (window.matchMedia('(max-width: 768px)').matches) {
							e.currentTarget.nextElementSibling.classList.toggle('expanded')
							if (e.currentTarget.nextElementSibling.classList.contains('expanded')) {
								e.currentTarget.children[0].style.transform = 'rotate(180deg)'
							} else {
								e.currentTarget.children[0].style.transform = 'rotate(0deg)'
							}
						}
					})
				}
			}
		}
	}

	Hiring.init()
}())
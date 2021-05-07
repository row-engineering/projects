(function () {
	const AboutUs = {
		init() {
			this.content = document.querySelector('.page-content')
			this.insertTeam()
			this.addSocialListeners()
			this.createNav()
			this.createTeamContainer()
		},

		insertTeam() {
			const containers = document.querySelectorAll('.team')
			containers.forEach(c => {
				const people = c.querySelectorAll('ul')
				const div = document.createElement('div')

				people.forEach(list => {
					const markup = this.getMarkup(list, 'person')
					div.insertAdjacentElement('beforeend', markup)
				})

				div.className = 'team'
				c.parentElement.replaceChild(div, c)
			})
		},

		getMarkup(list, personClass) {
			const info = this.extractInfo(list)
			let div = false
			if (info.name) {
				div = document.createElement('div')
				div.className = personClass
				div.dataset.name = info.name.replace(' ', '-')
				div.innerHTML = this.personMarkup(info)
			}
			return div
		},

		extractInfo(list) {
			const info = {}
			const lis = list.children
			for (let i = 0, l = lis.length; i < l; i++) {
				const li = lis[i]
				const kv = li.innerText.split(':')				// title: Founder & CEO
				if (kv.length === 2) {
					const key = kv[0].trim().toLowerCase()	// title
					const value = kv[1].trim()							// Founder & CEO
					info[key] = value
				}
			}
			return info
		},

		personMarkup(person) {
			const name = person.name ? `<h3 class="name">${person.name}</h3>` : ''
			const title = person.title ? `<p class="title">${person.title}</p>` : ''
			const city = person.city ? `<span class="city meta">${person.city}</span>` : ''
			const email = person.email ? this.getContactLink('email', person.email) : ''
			const twitter = person.twitter ? this.getContactLink('twitter', person.twitter) : ''

			return `
				${name}
				${title}
				${city}
				<span class="contact">
					${email}
					${twitter}
				</span>
			`
		},

		getContactLink(platform, handle) {
			return `
				<span class="${platform} contact-btn social-icon" role="link" tabindex="0" data-platform="${platform}" data-handle="${handle}">
					<svg><use xlink:href="#${platform}"></use></svg>
				</span>
			`
		},

		addSocialListeners() {
			const contactBtns = document.querySelectorAll('.contact-btn')
			contactBtns.forEach(btn => {
				btn.addEventListener('click', (e) => this.contact(e))
			})
		},

		contact(e) {
			const btn = e.currentTarget
			const platform = btn.dataset.platform
			const handle = btn.dataset.handle
			if (platform && handle) {
				let url = false
				switch (platform) {
					case 'email':
						url = `mailto:${handle}restofworld.org`
						break
					case 'twitter':
						url = `https://www.twitter.com/${handle}`
				}
				if (url) {
					window.open(url, '_blank')
				}
			}
		},

		createNav() {
			if (this.content) {
				this.content.insertAdjacentHTML('afterbegin', '<nav class="about-nav"></nav>')

				const headingText = document.querySelector('h1').innerText
				const menu = document.querySelector('#menu-about-pages')
				const nav = document.querySelector('.about-nav')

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
		},

		createTeamContainer() {
			if (this.content) {
				const divider = document.querySelector('hr')
				divider.insertAdjacentHTML('afterend', '<div class="team-container"></div>')
				const container = document.querySelector('.team-container')
				while (container.nextElementSibling && container.nextElementSibling.tagName !== 'DIV') {
					container.insertAdjacentElement('beforeend', container.nextElementSibling)
				}
			}
		}
	}

	AboutUs.init()
}())
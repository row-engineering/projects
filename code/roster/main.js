(function () {
	const AboutUs = {
		init() {
			this.content = document.querySelector('.page-content')
			this.insertTeam()
			this.addSocialListeners()
		},

		insertTeam() {
			let container = document.createElement('div')
			container.className = 'people'

			const people = document.querySelectorAll('.person')
			people.forEach(person => {
				if ( !container ) {
					container = document.createElement('div')
					container.className = 'people'
				}

				const markup = this.getMarkup(person, 'person')
				container.insertAdjacentElement('beforeend', markup)

				if ( !person.nextElementSibling || person.nextElementSibling.className.indexOf('person') < 0 ) {
					person.insertAdjacentElement('beforebegin', container)
					container = false
				}

				person.parentElement.removeChild(person)
			})
		},

		getMarkup(table, personClass) {
			const info = this.extractInfo(table)
			let div = false
			if (info.name) {
				div = document.createElement('div')
				div.className = personClass
				div.dataset.name = info.name.replace(' ', '-')
				div.innerHTML = this.personMarkup(info)
			}
			return div
		},

		extractInfo(table) {
			const info = {}
			const rows = table.querySelectorAll('tr')
			rows.forEach(row => {
				const cells = row.querySelectorAll('td')
				if (cells.length === 2) {
					const key = cells[0].innerHTML.toLowerCase()
					const value = cells[1].innerHTML
					info[key] = value
				}
			})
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
	}

	AboutUs.init()
}())
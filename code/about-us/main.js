(function() {
	const AboutUs = {
		init() {
			this.people = window.people || this.peopleDefs
			this.insertMarkup()
			this.addSocialListeners()
		},

		insertMarkup() {
			this.insertHeads()

			this.container = document.querySelector('.roster')
			if (this.container) {
				this.insertTeam()
				this.insertFellows()
			}
		},

		addSocialListeners() {
			const contactBtns = document.querySelectorAll('.contact-btn')
			contactBtns.forEach(btn => {
				btn.addEventListener('click', (e) => this.contact(e))
			})
		},

		insertHeads() {
			const people = Object.keys(this.people.heads)
			people.forEach(p => {
				const container = document.querySelector(`.person-${p}`)
				if (container) {
					container.innerHTML = this.personMarkup(this.people.heads[p])
					container.className += ' person person-headshot'
				}
			})
		},

		insertTeam() {
			let peopleHTML = ''
			const people = this.people.team
			people.forEach(p => {
				peopleHTML += `<div class="person">${this.personMarkup(p)}</div>`
			})
			
			this.container.innerHTML += `
				<div class="team">
					${peopleHTML}
				</div>
			`
		},

		insertFellows() {
			const fellows = this.people.fellows || false
			if (fellows) {
				let peopleHTML = ''
				fellows.forEach(p => {
					peopleHTML += `<div class="person">${this.personMarkup(p)}</div>`
				})
				this.container.innerHTML += `
					<h3 class="team-header">2020-21 Reporting Fellows</h3>
					<div class="team">
						${peopleHTML}
					</div>
				`
			}
		},

		personMarkup(person) {
			const name = person.name ? `<h3 class="name">${person.name}</h3>` : ''
			const title = person.title ? `<span class="title">${person.title}</span>` : ''
			const city = person.city ? `<span class="city meta">${person.city}</span>` : ''
			let email = ''
			let twitter = ''
			if (person.contact) {
				if (person.contact.email) email = this.getContactLink('email', person.contact.email)
				if (person.contact.twitter) twitter = this.getContactLink('twitter', person.contact.twitter)
			}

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

		peopleDefs: {
			'heads': {
				'sophie': {
					'name': 'Sophie Schmidt',
					'title': 'Founder & CEO',
					'contact': {
						'email': 'sophie@'
					}
				},
				'anup': {
					'name': 'Anup Kaphle',
					'title': 'Editor in Chief',
					'contact': {
						'email': 'anup@',
						'twitter': ''
					}
				},
				'michael': {
					'name': 'Michael Donohoe',
					'title': 'Head of Product',
					'contact': {
						'email': 'donohoe@',
						'twitter': ''
					}
				}
			},
			'team': [
				{
					'name': 'Siddhartha Mahanta',
					'title': 'Managing Editor',
					'city': 'New York City, USA',
					'contact': {
						'email': 'mahanta@'
					}
				},
				{
					'name': 'Jessica Loudis',
					'title': 'Features Editor',
					'city': 'Berlin, Germany',
					'contact': {
						'email': 'jess@'
					}
				},
				{
					'name': 'Tamerra Griffin',
					'title': 'Africa Editor',
					'city': 'Nairobi, Kenya',
					'contact': {
						'email': 'tamerra@'
					}
				},
				{
					'name': 'Tekendra Parmar',
					'title': 'Reporter & Fact-Checking Lead',
					'city': 'New York City, USA',
					'contact': {
						'email': 'tekendra@'
					}
				},
				{
					'name': 'Andrew Deck',
					'title': 'Reporter-researcher',
					'city': 'New York City, USA',
					'contact': {
						'email': 'andrew@'
					}
				},
				{
					'name': 'Tori Elliott',
					'title': 'Reporter-Researcher',
					'city': 'New York City, USA',
					'contact': {
						'email': 'elliotv@'
					}
				},
				{
					'name': 'Meaghan Tobin',
					'title': 'Reporter-Researcher',
					'city': 'New York City, USA',
					'contact': {
						'email': 'meaghan@'
					}
				},
				{
					'name': 'Devi Lockwood',
					'title': 'Reporter-Researcher',
					'city': 'New York City, USA',
					'contact': {
						'email': 'devi@'
					}
				},
				{
					'name': 'Eli Berger',
					'title': 'Chief of Staff',
					'city': 'New York City, USA',
					'contact': {
						'email': 'eli@'
					}
				},
				{
					'name': 'Gabriel Boylan',
					'title': 'Audience Development Lead',
					'city': 'New York City, USA',
					'contact': {
						'email': 'gabriel.boylan@'
					}
				},
				{
					'name': 'Anna Rasshivkina',
					'title': 'Senior Developer',
					'city': 'New York City, USA',
					'contact': {
						'email': 'anna@'
					}
				},
				{
					'name': 'Jody Mak',
					'title': 'Product & Design Lead',
					'city': 'New York City, USA',
					'contact': {
						'email': 'jody@'
					}
				},
			],
			'fellows': [
				{
					'name': 'Lorem Ipsum',
					'city': 'Krakow, Poland',
					'contact': {
						'email': 'lorem@'
					}
				},
				{
					'name': 'Dolor Sit',
					'city': 'Dubai, UAE',
					'contact': {
						'email': 'dolor@'
					}
				},
				{
					'name': 'Amet Consecteteur',
					'city': 'Caracas, Venezuela',
					'contact': {
						'email': 'amet@'
					}
				}
			]
		}
	}

	AboutUs.init()
}())
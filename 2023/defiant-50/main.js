import boomSVG from './assets/boomSVG'

(function() {

const Defiant50 = {
	currentSector: '',

	init() {
		document.body.classList.add('defiant-50')

		this.getCategories()
		this.addCustomHeader()
		this.formatContent()
		this.addCustomNav()
		this.addEventListeners()
	},

	getCategories() {
		this.categories = Array.from(document.querySelectorAll('.post-content > h2')).map(h => {
			return {
				id: h.id,
				label: h.innerText,
			}
		})
	},

	/**********
	 * HEADER *
	 **********/

	addCustomHeader() {
		this.headerMarkup()
		this.initHeader()
	},

	headerMarkup() {
		const header = document.querySelector('.post-header')
		const hedEl = document.querySelector('h1')

		if (header) {
			const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
			const path = `${base}/wp-content/projects/2023/defiant-50/assets`
			const imgHTML = `
				${boomSVG}
				<div class="defiant-50__art">
					<div class="defiant-50__art-glove left" style="background-image: url(${path}/west-glove.png)"></div>
					<div class="defiant-50__art-boom"><svg><use xlink:href='#boom'></use></svg></div>
					<div class="defiant-50__art-glove right" style="background-image: url(${path}/rest-glove.png)"></div>
				</div>
			`
			header.insertAdjacentHTML('beforeend', imgHTML)

			this.header 	 = header
			this.headerArt = header.querySelector('.defiant-50__art')
			this.leftFist  = header.querySelector('.defiant-50__art-glove.left')
			this.rightFist = header.querySelector('.defiant-50__art-glove.right')
			this.boom 		 = header.querySelector('.defiant-50__art-boom')
		}

		if (hedEl) {
			hedEl.innerHTML = `
				<span class="hed">
					<span>The</span> <span>defiant</span>
					<strong>50</strong>
				</span>
				<span class="subhed left">
					<span>Tech companies that are</span>
				</span>
				<span class="subhed right">
					<span>beating the West</span>
				</span>
			`
		}
	},

	initHeader() {
		if (this.headerArt) {
			// if (window.r.interaction) {
			// 	this.punch()
			// } else {
			// 	window.addEventListener('firstinteraction', () => this.punch())
			// }

			setTimeout(() => this.headerArt.classList.add('punch'), 500)
			window.addEventListener('scroll', () => this.box())
		}
	},

	// punch() {
	// 	this.headerArt.classList.add('punch')
	// 	setTimeout(() => this.headerArt.classList.remove('punch'), 300)
	// },

	box() {
		if (r.inView(this.headerArt)) {
			const bottom = this.headerArt.getBoundingClientRect().bottom

			const pctDown = (innerHeight - bottom)/bottom
			const pctSideways = Math.round(pctDown * 100)
			const pctOpacity = (100 - pctSideways) / 100

			this.leftFist.style.transform = `translate3d(-${pctSideways}%, 0, 0)`
			this.rightFist.style.transform = `translate3d(${pctSideways}%, 0, 0)`
			this.boom.style.opacity = pctOpacity
		}
	},

	/****************
	 * MAIN CONTENT *
	 ****************/

	formatContent() {
		this.groupSectors()
		this.groupCompanies()
		this.groupIntro()
		this.formatCompanies()
	},

	groupSectors() {
		this.sectorHeadings = document.querySelectorAll('.post-content > h2')
		this.currentSector = this.sectorHeadings[0].id

		this.sectorHeadings.forEach(h => {
			// create sector container
			const sector = document.createElement('div')
			sector.className = 'defiant-50__sector'

			// create companies container
			const companies = document.createElement('div')
			companies.className = 'defiant-50__sector-companies'

			h.classList.add('defiant-50__sector-name')
			h.insertAdjacentElement('beforebegin', sector)
			sector.insertAdjacentElement('beforeend', h)
			sector.insertAdjacentElement('beforeend', companies)

			let nextEl = sector.nextElementSibling
			while (nextEl && nextEl.tagName !== 'H2') {
				const next = nextEl.nextElementSibling
				companies.insertAdjacentElement('beforeend', nextEl)
				nextEl = next
			}
		})
	},

	groupCompanies() {
		const companyHeadings = document.querySelectorAll('.defiant-50__sector-companies > h3')
		companyHeadings.forEach(h => {
			const container = document.createElement('div')
			container.className = 'defiant-50__company'
			container.id = h.innerText.replace(/[^\w]/g, '-').toLowerCase()

			h.insertAdjacentElement('beforebegin', container)

			let nextEl = h
			while (nextEl) {
				// move next element into container
				const next = nextEl.nextElementSibling

				if (nextEl.tagName === 'FIGURE') {
					container.classList.add('defiant-50__company--ft')
					container.insertAdjacentElement('afterbegin', nextEl)
				} else {
					container.insertAdjacentElement('beforeend', nextEl)
				}

				if (nextEl.classList.contains('article-factbox')) {
					break;
				} else {
					nextEl = next
				}
			}
		})
	},

	groupIntro() {
		const postContent = document.querySelector('.post-content')

		const container = document.createElement('div')
		container.className = 'defiant-50__intro'
		this.intro = container

		let el = postContent.children[0]
		while (el && !el.classList.contains('defiant-50__sector')) {
			const next = el.nextElementSibling
			container.insertAdjacentElement('beforeend', el)
			el = next
		}

		postContent.insertAdjacentElement('afterbegin', container)
	},

	formatCompanies() {
		const companies = document.querySelectorAll('.defiant-50__company')
		companies.forEach(c => {
			this.formatCompanyHeader(c)
			this.formatCompanyFactbox(c)
			this.formatCompanyCallout(c)
		})
	},

	formatCompanyHeader(company) {
		const name = company.querySelector('h3')
		const country = company.querySelector('h5')
		if (name && country) {
			const container = document.createElement('div')
			container.classList.add('defiant-50__company-header')
			name.insertAdjacentElement('beforebegin', container)
			country.classList.add('meta')
			container.insertAdjacentElement('beforeend', name)
			container.insertAdjacentElement('beforeend', country)
		}
	},

	formatCompanyFactbox(company) {
		const factbox = company.querySelector('.article-factbox')
		if (factbox) {
			let factboxHTML = '<ul>'
			const rows = factbox.querySelectorAll('tr')
			rows.forEach(row => {
				const key = row.querySelector('.key')
				const value = row.querySelector('.value')
				if (key && value) {
					const factHTML = `
						<li class="defiant-50__company-factbox__fact">
							<span>${key.innerHTML}</span>
							<span>${value.innerHTML}</span>
						</li>
					`
					factboxHTML += factHTML
				}
			})
			factboxHTML += '</ul>'

			factbox.className = 'defiant-50__company-factbox'
			factbox.innerHTML = factboxHTML
		}
	},

	formatCompanyCallout(company) {
		const callout = company.querySelector('.blockquote')
		if (callout) {
			const img = document.createElement('img')
			img.src = `${_row.cdn}/wp-content/projects/2023/defiant-50/assets/rest-glove.png`
			callout.insertAdjacentElement('afterbegin', img)
			callout.classList.add('defiant-50__company-callout')
		}
	},

	/**************
	 * NAVIGATION *
	 **************/

	addCustomNav() {
		const siteMenu = document.getElementById('hamburger-menu')
		if (siteMenu) {
			const nav = `
				<div class="defiant-50__nav">
					<div class="defiant-50__nav-header">
						<div>
							<div class="defiant-50__nav-current">
								${this.categories[0].label}
							</div>
							<div class="defiant-50__nav-lineup meta">
								<span class="defiant-50__nav-label">Round</span>
								<ul class="defiant-50__nav-rounds">
									${this.getRounds()}
								</ul>
								<button class="defiant-50__nav-open" aria-label="Open companies navigation">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 27" stroke="var(--black, black)" fill="var(--body)">
										<rect x="8.5" y="8.5" width="17" height="18"/>
										<rect x="4.5" y="4.5" width="17" height="18"/>
										<rect x="0.5" y="0.5" width="17" height="18"/>
									</svg>
								</button>
							</div>
						</div>
					</div>
					<div class="defiant-50__nav-menu">
						<div class="defiant-50__nav-menu__header">
							<h6>The 40 Companies</h6>
							<button class="defiant-50__nav-close" aria-label="Close companies navigation">
								<svg><use xlink:href="#X"></use></svg>
							</button>
						</div>
						<ul>
							${this.getCompanies()}
						</ul>
					</div>
				</div>
			`
			siteMenu.insertAdjacentHTML('afterend', nav)

			this.navHeading = document.querySelector('.defiant-50__nav-current')
			this.navRounds = document.querySelectorAll('.defiant-50__nav-rounds li')
		}
	},

	getRounds() {
		let roundsHTML = ''
		this.categories.forEach((cat, idx) => {
			const selectedClass = idx === 0 ? 'selected' : ''
			roundsHTML += `<li class="${selectedClass}"><a href="#${cat.id}" aria-label="${cat.label}">${idx + 1}</a></li>`
		})
		return roundsHTML
	},

	getCompanies() {
		const companies = [...document.querySelectorAll('.defiant-50__company h3')].sort((a,b) => {
			return a.innerText < b.innerText ? -1 : 1
		})

		let companyLinks = ''
		companies.forEach(c => {
			const id = c.closest('.defiant-50__company').id
			const name = c.innerHTML
			const country = c.nextElementSibling.innerHTML.replace(/[\uD83C][\uDDE6-\uDDFF][\uD83C][\uDDE6-\uDDFF]/, '').trim()

			companyLinks += `
				<li>
					<a href="#${id}">
						<span class="company">${name}</span>
						<span class="country meta">${country}</span>
					</a>
				</li>`
		})
		return companyLinks
	},

	navInView() {
		if ( !r.inView(this.header) && !r.inView(this.intro) ) {
			document.body.classList.add('show-nav')
		} else {
			document.body.classList.remove('show-nav')
		}
	},

	navCurrentItems() {
		for (let i = this.sectorHeadings.length - 1; i >= 0; i--) {
			const sector = this.sectorHeadings[i]
			const rect = sector.getBoundingClientRect()
			if (rect.top <= innerHeight * .33) {
				if (sector.id !== this.currentSector) {
					this.currentSector = sector.id
					this.navHeading.innerHTML = sector.innerHTML
					this.navRounds.forEach((r, idx) => idx === i ? r.classList.add('selected') : r.classList.remove('selected'))
				}
				break
			}
		}
	},

	updateCurrentNavItem(sector) {
		console.log(sector)
	},

	/*******************
	 * EVENT LISTENERS *
	 *******************/

	addEventListeners() {

		window.addEventListener('throttledscroll', () => {
			this.navInView()
			this.navCurrentItems()
		})

		const navOpen = document.querySelector('.defiant-50__nav-open')
		if (navOpen) {
			navOpen.addEventListener('click', () => document.body.classList.add('defiant-50--nav-open'))
		}

		const navClose = document.querySelector('.defiant-50__nav-close')
		if (navClose) {
			navClose.addEventListener('click', () => document.body.classList.remove('defiant-50--nav-open'))
		}

		const navBG = document.querySelector('.nav__background')
		if (navBG) {
			navBG.addEventListener('click', () => document.body.classList.remove('defiant-50--nav-open'))
		}

		const companyLinks = document.querySelectorAll('.defiant-50__nav-menu a')
		companyLinks.forEach(l => {
			l.addEventListener('click', () => document.body.classList.remove('defiant-50--nav-open'))
		})
	}
}

Defiant50.init()

}())
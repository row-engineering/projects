import social from '../../shared/social'

(function() {

const Defiant50 = {
	headerContainer: document.querySelector('.post-header'),

	init() {
		document.body.classList.add('defiant-50')

		this.getCategories()
		this.addCustomHeader()
		this.addCustomNav()
		this.formatContent()
		this.addEventListeners()
	},

	getCategories() {
		this.categories = Array.from(document.querySelectorAll('.post-content h2')).map(h => {
			return {
				id: h.id,
				label: h.innerText,
			}
		});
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
				<div class="defiant-50__art">
					<div class="defiant-50__art-glove left" style="background-image: url(${path}/west-glove.png)"></div>
					<div class="defiant-50__art-boom" style="background-image: url(${path}/boom.png)"></div>
					<div class="defiant-50__art-glove right" style="background-image: url(${path}/rest-glove.png)"></div>
				</div>
			`
			header.insertAdjacentHTML('beforeend', imgHTML)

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

	/**************
	 * NAVIGATION *
	 **************/

	addCustomNav() {
		const siteMenu = document.getElementById('hamburger-menu')
		if (siteMenu) {
			const nav = `
				<div class="defiant-50__nav">
					<div class="defiant-50__nav-header">
						<div class="defiant-50__nav-header__wrapper">
							<button class="defiant-50__nav-toggle" aria-label="Toggle Table of Contents">
								<span class="sector">${this.categories[0].label}</span>
								<svg><use xlink:href='#chevron'></use></svg>
							</button>
							<div class="defiant-50__nav-social">
								<span>Share</span>
								<div>
									${this.getShareTools()}
								</div>
							</div>
						</div>
					</div>
					<div class="defiant-50__nav-menu">
						<div class="defiant-50__toc">
							<ul>
							${this.getNavigation()}
							</ul>
						</div>
					</div>
				</div>
			`
			siteMenu.insertAdjacentHTML('afterend', nav)

			if (window.Sharing) {
				Sharing.customize()
			} else {
				window.addEventListener('sharingReady', () => Sharing.customize())
			}

			this.tocHeading = document.querySelector('.defiant-50__nav .sector')
			this.tocItems = document.querySelectorAll('.defiant-50__toc li')
			this.shareBtnsContainer = document.querySelector('.defiant-50__nav-social div')
		}
	},

	getNavigation() {
		let articleLinks = ''
		this.categories.forEach((c, idx) => {
			const text = c.label
			const selectedClass = idx === 0 ? 'selected' : ''
			articleLinks += `<li class="defiant-50__toc-item ${selectedClass}"><a class="market" href="#${c.id}">${text}</a></li>`
		})
		return articleLinks
	},

	getShareTools() {
		const link = location.href + '?utm-source=sharing'
		const linkEncoded = encodeURIComponent(link)

		let socialLinks = ''
		social.forEach(platform => {
			let link = platform.link
			link = link.replace(/_LINK_/g, link)
			link = link.replace(/_ENCODEDLINK_/g, linkEncoded)
			link = link.replace(/_HEAD_/g, document.title)
			socialLinks += `
				<a href="${link}" title="Share on ${platform.medium}" data-platform="${platform.medium}" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--${platform.medium}">
					<svg><use xlink:href="#${platform.medium}"></use></svg>
				</a>
			`
		})
		return socialLinks
	},

	navState() {
		!r.inView(this.headerContainer) ? document.body.classList.add('show-nav') : document.body.classList.remove('show-nav')
	},

	/****************
	 * MAIN CONTENT *
	 ****************/

	formatContent() {
		this.groupSectors()
		this.groupCompanies()
		this.formatCompanies()
	},

	groupSectors() {
		const sectorHeadings = document.querySelectorAll('.post-content > h2')
		sectorHeadings.forEach(h => {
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

	/*******************
	 * EVENT LISTENERS *
	 *******************/

	addEventListeners() {

		window.addEventListener('throttledscroll', () => this.navState())

		const navToggle = document.querySelector('.defiant-50__nav-toggle')
		if (navToggle) {
			navToggle.addEventListener('click', () => document.body.classList.toggle('defiant-50--nav-open'))
		}

		const navClose = document.querySelector('.defiant-50__nav-close')
		if (navClose) {
			navClose.addEventListener('click', () => document.body.classList.remove('defiant-50--nav-open'))
		}

		const navBG = document.querySelector('.nav__background')
		if (navBG) {
			navBG.addEventListener('click', () => document.body.classList.remove('defiant-50--nav-open'))
		}
	}
}

Defiant50.init()

}())
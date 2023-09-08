import boomSVG from './assets/boomSVG'
import social from '../../shared/social'

(function() {

const Defiant50 = {
	currentSector: '',

	init() {
		document.body.classList.add('row-40')

		this.getCategories()
		this.addCustomHeader()
		this.formatContent()
		this.addCustomNav()
		this.addEventListeners()

		this.headerArt.classList.add('punch')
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
		const header = document.querySelector('.post-header')

		if (header) {
			const introHTML = `
				<div class="row-40__lineup">
					<div class="row-40__lineup-word">
						<span>W</span>
						<span>E</span>
						<span>S</span>
						<span>T</span>
					</div>
					<span class="row-40__lineup-vs">VS</span>
					<div class="row-40__lineup-word">
						<span>R</span>
						<span>E</span>
						<span>S</span>
						<span>T</span>
					</div>
				</div>
			`
			header.insertAdjacentHTML('afterbegin', introHTML)

			const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
			const path = `${base}/wp-content/projects/2023/row-40/assets`
			const imgHTML = `
				<div class="row-40__art">
					<div class="row-40__art-glove left"><img src="${path}/west-glove.png"></div>
					<div class="row-40__art-glove right"><img src="${path}/rest-glove.png"></div>
				</div>
			`
			header.insertAdjacentHTML('beforebegin', boomSVG)
			header.insertAdjacentHTML('afterbegin', imgHTML)
		}

		const hedEl = header.querySelector('h1')
		if (hedEl) {
			hedEl.innerHTML = `
				<div>
					<span><span>40</span></span>
					<span><span>companies</span></span>
					<span><span>that are</span></span>
					<span><span>beating</span></span>
					<span><span>the West</span></span>
				</div>
			`
		}

		const shareHTML = `
			<div class="row-40__share">
				${this.getShareTools()}
			</div>
		`
		header.insertAdjacentHTML('beforeend', shareHTML)
		header.classList.add('ready')

		this.header 	 = header
		this.headerArt = header.querySelector('.row-40__art')
		this.lineup 	 = header.querySelector('.row-40__lineup')
		this.intro 	 	 = document.querySelector('.row-40__intro')
		this.leftFist  = header.querySelector('.row-40__art-glove.left')
		this.rightFist = header.querySelector('.row-40__art-glove.right')

		this.lineupHeight = this.lineup.clientHeight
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

	initHeader() {
		if (this.headerArt) {
			let scrollListener = false

			const box = () => this.box()
			if (window.matchMedia('(min-width: 768px)').matches) {
				window.addEventListener('scroll', box)
				scrollListener = true
			}

			window.addEventListener('debouncedresize', () => {
				this.lineupHeight = this.lineup.clientHeight

				if (window.matchMedia('(min-width: 768px)').matches && !scrollListener) {
					window.addEventListener('scroll', box)
					scrollListener = true
				} else if (!window.matchMedia('(min-width: 768px)').matches && scrollListener) {
					window.removeEventListener('scroll', box)
					scrollListener = false
				}
			})

			// const masthead = document.querySelector('.masthead')
			const startContent = document.querySelector('.row-40__sector')
			const intersectionPt = document.querySelector('.row-40__art img').getBoundingClientRect().bottom
			// const intersectionPt = masthead.clientHeight + 50 + (innerWidth * .45 / 1.555) // 1.555 is boxing glove width ÷ height
			console.log(intersectionPt)
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const el = entry.target
					const top = el.getBoundingClientRect().top

					console.log('intersectionPt', intersectionPt, top, top - intersectionPt)

					if (!r.inView(this.lineup)) {
						this.headerArt.classList.toggle('withdraw')
						this.leftFist.style = ''
						this.rightFist.style = ''
					}

					// if (top <= intersectionPt) {
					// 	this.headerArt.classList.add('withdraw')
					// 	this.leftFist.style = ''
					// 	this.rightFist.style = ''
					// } else {
					// 	this.headerArt.classList.remove('withdraw')
					// }
        })
			}, { threshold: 0, rootMargin: `${intersectionPt}px 0px 0px 0px` })
			// observer.observe(startContent)
		}
	},

	box() {
		if (r.inView(this.lineup)) {
			const bottom = this.lineup.getBoundingClientRect().bottom
			const pctDown = Math.min(Math.max((this.lineupHeight - bottom)/bottom, 0), 1)

			this.leftFist.style.transform = `translate3d(calc((50vw - 250px) * -${pctDown}), 0, 0)`
			this.rightFist.style.transform = `translate3d(calc((50vw - 250px) * ${pctDown}), 0, 0)`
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
			sector.className = 'row-40__sector'

			// create companies container
			const companies = document.createElement('div')
			companies.className = 'row-40__sector-companies'

			h.classList.add('row-40__sector-name')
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
		const companyHeadings = document.querySelectorAll('.row-40__sector-companies > h3')
		companyHeadings.forEach(h => {
			const container = document.createElement('div')
			container.className = 'row-40__company'
			container.id = h.innerText.replace(/[^\w]/g, '-').toLowerCase()

			h.insertAdjacentElement('beforebegin', container)

			let nextEl = h
			while (nextEl) {
				// move next element into container
				const next = nextEl.nextElementSibling

				if (nextEl.tagName === 'FIGURE') {
					container.classList.add('row-40__company--ft')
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
		container.className = 'row-40__intro'
		this.intro = container

		let el = postContent.children[0]
		while (el && !el.classList.contains('row-40__sector')) {
			const next = el.nextElementSibling
			container.insertAdjacentElement('beforeend', el)
			el = next
		}

		postContent.insertAdjacentElement('afterbegin', container)
	},

	formatCompanies() {
		const companies = document.querySelectorAll('.row-40__company')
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
			container.classList.add('row-40__company-header')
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
						<li class="row-40__company-factbox__fact">
							<span>${key.innerHTML}</span>
							<span>${value.innerHTML}</span>
						</li>
					`
					factboxHTML += factHTML
				}
			})
			factboxHTML += '</ul>'

			factbox.className = 'row-40__company-factbox'
			factbox.innerHTML = factboxHTML
		}
	},

	formatCompanyCallout(company) {
		const callout = company.querySelector('.blockquote')
		if (callout) {
			const img = document.createElement('img')
			img.src = `${_row.cdn}/wp-content/projects/2023/row-40/assets/rest-glove.png`
			callout.insertAdjacentElement('afterbegin', img)
			callout.classList.add('row-40__company-callout')
		}
	},

	/**************
	 * NAVIGATION *
	 **************/

	addCustomNav() {
		const siteMenu = document.getElementById('hamburger-menu')
		if (siteMenu) {
			const nav = `
				<div class="row-40__nav">
					<div class="row-40__nav-header">
						<div>
							<div class="row-40__nav-current">
								${this.categories[0].label}
							</div>
							<div class="row-40__nav-lineup meta">
								<span class="row-40__nav-label">Round</span>
								<ul class="row-40__nav-rounds">
									${this.getRounds()}
								</ul>
								<button class="row-40__nav-open" aria-label="Open companies navigation">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 27" stroke="var(--black, black)" fill="var(--body)">
										<rect x="8.5" y="8.5" width="17" height="18"/>
										<rect x="4.5" y="4.5" width="17" height="18"/>
										<rect x="0.5" y="0.5" width="17" height="18"/>
									</svg>
								</button>
							</div>
						</div>
					</div>
					<div class="row-40__nav-menu">
						<div class="row-40__nav-menu__header">
							<h6>The 40 Companies</h6>
							<button class="row-40__nav-close" aria-label="Close companies navigation">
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

			this.navHeading = document.querySelector('.row-40__nav-current')
			this.navRounds = document.querySelectorAll('.row-40__nav-rounds li')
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
		const companies = [...document.querySelectorAll('.row-40__company h3')].sort((a,b) => {
			return a.innerText < b.innerText ? -1 : 1
		})

		let companyLinks = ''
		companies.forEach(c => {
			const id = c.closest('.row-40__company').id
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
		this.initHeader()

		window.addEventListener('throttledscroll', () => {
			this.navInView()
			this.navCurrentItems()
		})

		const navOpen = document.querySelector('.row-40__nav-open')
		if (navOpen) {
			navOpen.addEventListener('click', () => document.body.classList.add('row-40--nav-open'))
		}

		const navClose = document.querySelector('.row-40__nav-close')
		if (navClose) {
			navClose.addEventListener('click', () => document.body.classList.remove('row-40--nav-open'))
		}

		const navBG = document.querySelector('.nav__background')
		if (navBG) {
			navBG.addEventListener('click', () => document.body.classList.remove('row-40--nav-open'))
		}

		const companyLinks = document.querySelectorAll('.row-40__nav-menu a')
		companyLinks.forEach(l => {
			l.addEventListener('click', () => document.body.classList.remove('row-40--nav-open'))
		})
	}
}

Defiant50.init()

}())
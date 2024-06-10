// https://restofworld.org/2023/rest-vs-west

import boomSVG from './assets/boomSVG'
import social from '../../shared/social'

(function() {

const RoW40 = {
	currentSector: '',

	init() {
		document.body.classList.add('row-40')

		this.getCategories()
		this.addCustomHeader()
		this.formatContent()
		this.insertNavMarkup()
		this.initShareTools()
		this.initHeaderListeners()
		this.initNavListeners()
	},

	getCategories() {
		this.categories = Array.from(document.querySelectorAll('.post-content > h2')).map(h => {
			return {
				id: h.id,
				label: h.innerText,
			}
		})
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

	initShareTools() {
		if (window.Sharing) {
			Sharing.customize()
		} else {
			window.addEventListener('sharingReady', () => Sharing.customize())
		}
	},

	/**********
	 * HEADER *
	 **********/

	addCustomHeader() {
		this.insertHeaderMarkup()
		this.saveHeaderSelectors()
		this.punchWhenReady()
	},

	insertHeaderMarkup() {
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
					<div class="row-40__art-glove left">
						<img srcset="${path}/west-sm.gif 500w, ${path}/west.gif 1000w" src="${path}/west-sm.gif" sizes="(min-width: 1440px) 648px, 45vw">
					</div>
					<div class="row-40__art-glove right">
						<img srcset="${path}/rest-sm.gif 500w, ${path}/rest.gif 1000w" src="${path}/rest-sm.gif" sizes="(min-width: 1440px) 648px, 45vw">
					</div>
				</div>
			`
			header.insertAdjacentHTML('beforebegin', boomSVG)
			header.insertAdjacentHTML('afterbegin', imgHTML)
		}

		const hedEl = header.querySelector('h1')
		if (hedEl) {
			hedEl.innerHTML = `
				<div>
					<span>40</span>
					<span>companies</span>
					<span>that are</span>
					<span>beating</span>
					<span>the West</span>
				</div>
			`
		}

		const date = document.querySelector('.post-subheader__meta-dateline')
		if (date) {
			const metaHTML = `
				<div class="row-40__meta">
					<div class="row-40__date meta">
						${date.innerHTML}
					</div>
					<div class="row-40__share">
						${this.getShareTools()}
					</div>
				</div>
			`
			header.insertAdjacentHTML('beforeend', metaHTML)
		}

		header.classList.add('ready')
	},

	saveHeaderSelectors() {
		this.header 	 = document.querySelector('.post-header')
		this.leftFist  = this.header.querySelector('.row-40__art-glove.left')
		this.rightFist = this.header.querySelector('.row-40__art-glove.right')
		this.lineup 	 = this.header.querySelector('.row-40__lineup')
	},

	punchWhenReady() {
		let count = 0
		;[this.leftFist, this.rightFist].forEach(c => {
			const img = c.querySelector('img')

			// punch when loaded
			if (img.complete) {
				count++
				this.onGlovesLoaded(count)
			} else {
				img.addEventListener('load', () => {
					count++
					this.onGlovesLoaded(count)
				})
			}

			// also punch on click
			img.addEventListener('click', () => {
				if (r.isMobile()) {
					this.header.classList.add('punch-back')
					setTimeout(() => this.header.classList.remove('punch-back'), 500)
				}
			})
		})
	},

	onGlovesLoaded(count) {
		if (count === 2 && r.inView(this.lineup)) {
			this.header.classList.add('punch')
			setTimeout(() => this.header.classList.add('initialized'), 500)
		}
	},

	initHeaderListeners() {
		const boxIn = () => this.boxIn()

		this.initBoxIn(boxIn)
		this.initWithdraw()
		this.resizeListener(boxIn)
	},

	initBoxIn(boxIn) {
		this.boxInListener = false

		if ( r.isMobile() ) {
			return
		}

		const browser = navigator.userAgent.toLowerCase()
		const isDesktopSafari = browser.indexOf('safari') > -1 && browser.indexOf('chrome') < 0 && browser.indexOf('mobile') < 0
		if (isDesktopSafari) {
			this.header.classList.add('desktop-safari')
			return
		}

		this.addBoxInListener(boxIn)
	},

	addBoxInListener(boxIn) {
		window.addEventListener('scroll', boxIn)
		this.boxInListener = true
	},

	removeBoxInListener(boxIn) {
		window.removeEventListener('scroll', boxIn)
		this.boxInListener = false
	},

	boxIn() {
		if (r.inView(this.lineup) || r.inView(this.intro)) {
			let pctDown = 1

			if (r.inView(this.lineup)) {
				const rect = this.lineup.getBoundingClientRect()
				const bottom = rect.bottom
				const height = rect.height

				pctDown = Math.min(Math.max((height - bottom)/bottom, 0), 1)
				this.header.style = `--pctDown: ${pctDown}`
			}

			if (pctDown > 0) {
				this.header.classList.add('box-in')
			} else {
				this.header.classList.remove('box-in')
			}
		}
	},

	initWithdraw() {
		this.observeWithdraw = false

		if ( !r.isMobile() ) {
			this.addWithdrawObserver()
		}
	},

	addWithdrawObserver() {
		this.intersectionPt = this.getWithdrawPt()
		this.withdrawObserver = new IntersectionObserver(entries => {
			entries.forEach(entry => {
				if (entry.isIntersecting ) {
					this.header.classList.add('withdraw')
					this.header.classList.remove('box-in')
				} else {
					if (entry.target.getBoundingClientRect().top >= (innerHeight - this.intersectionPt)) {
						this.header.classList.remove('withdraw')
					} else {
						this.header.classList.add('withdraw')
					}
				}
			})
		}, { threshold: 0, rootMargin: `0px 0px -${this.intersectionPt}px 0px` })

		const startContent = document.querySelector('.row-40__sector')
		this.withdrawObserver.observe(startContent)

		this.observeWithdraw = true
	},

	removeWithdrawObserver() {
		this.withdrawObserver.disconnect()
		this.withdrawObserver = null
		this.observeWithdraw = false
	},

	getWithdrawPt() {
		const masthead = document.querySelector('.masthead')
		const article = document.querySelector('article.post')
		const gloveHeight = (article.clientWidth * .45 / 1.555)
		return ( innerHeight - (masthead.clientHeight + 50 + gloveHeight) - 100 )
	},

	resizeListener(boxIn) {
		window.addEventListener('debouncedresize', () => {
			// boxIn
			if ( !r.isMobile() && !this.boxInListener ) {
				this.addBoxInListener(boxIn)
			} else if ( r.isMobile() && this.boxInListener ) {
				this.removeBoxInListener(boxIn)
			}

			// withdraw
			if ( !r.isMobile() && !this.withdrawObserver ) {
				this.addWithdrawObserver()
			} else if ( r.isMobile() && this.withdrawObserver ) {
				this.removeWithdrawObserver()
			}
		})
	},

	/****************
	 * MAIN CONTENT *
	 ****************/

	formatContent() {
		this.groupSectors()
		this.groupCompanies()
		this.groupIntro()
		this.formatCompanies()
		this.formatFooter()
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
							<strong>${key.innerHTML}</strong>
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
			img.src = `${_row.cdn}/wp-content/projects/2023/row-40/assets/rest.png`
			callout.insertAdjacentElement('afterbegin', img)
			callout.classList.add('row-40__company-callout')
		}
	},

	formatFooter() {
		const notes = document.querySelector('.post-footer__corrections')
		const contribs = document.querySelector('.post-footer__contributors')

		notes.innerHTML = notes.innerHTML.replaceAll(':', '')
		contribs.innerHTML = contribs.innerHTML.replaceAll(':', '')

		const shareHTML = `
			<div class="row-40__share">
				${this.getShareTools()}
			</div>
		`
		notes.insertAdjacentHTML('beforebegin', shareHTML)
	},

	/**************
	 * NAVIGATION *
	 **************/

	insertNavMarkup() {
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
								<ul class="row-40__nav-rounds">
									${this.getRounds()}
								</ul>
								<button class="row-40__nav-open" aria-label="Open companies navigation">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 27 27" stroke="var(--black, black)" fill="var(--body)">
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
							<h6>The Contenders</h6>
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
			roundsHTML += `
				<li class="${selectedClass}">
					<svg class="boom"><use xlink:href='#boom'></use></svg>
					<a href="#${cat.id}" aria-label="${cat.label}">${idx + 1}</a>
				</li>
			`
		})
		return roundsHTML
	},

	getCompanies() {
		const companies = [...document.querySelectorAll('.row-40__company h3')].sort((a,b) => {
			return a.innerText.toLowerCase() < b.innerText.toLowerCase() ? -1 : 1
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

	initNavListeners() {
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
}

RoW40.init()

}())
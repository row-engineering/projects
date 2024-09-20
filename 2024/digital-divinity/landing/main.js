import ajax from '../../../shared/utils/ajax'

(function () {

	const RestOfReligion = {
		init() {
			this.description = document.querySelector('.archive-content__desc p')
			this.dek = this.description.textContent
			document.body.classList.add('shadow-ban')
			this.initHeader()
			this.fetchFeed()
			this.pageLeaves()
			this.contributorCredits()
		},

		fetchFeed() {
			let navPath = '/wp-content/projects/data/digital-divinity/navigation.json'
			ajax(navPath, (r) => this.updateContent(r), console.warn('Unable to fetch navigation json'))
		},

		/**********
		 * HEADER *
		 **********/

		initHeader() {
			const header = document.querySelector('.archive-header')
			if (header) {
				this.base = _row && _row.cdn ? _row.cdn : ''
				header.innerHTML = `
					<img src="${this.base}/wp-content/projects/2024/digital-divinity/landing/assets/digitaldivinity_landingpage_title.jpg">
					<div class="dek">
						<img src="${this.base}/wp-content/projects/2024/digital-divinity/landing/assets/digitaldivinity_landingpage_left.jpg" class="left" alt="Illustration of rabbit facing text">
						${this.dek}
						<img class="right" src="${this.base}/wp-content/projects/2024/digital-divinity/landing/assets/digitaldivinity_landingpage_right.jpg" alt="Illustration of rabbit facing text">
					</div>`

				const borderIllosHTML = `
					<div class="border-illos">
						<span></span>
						<span></span>
						<span></span>
						<span></span>
					</div>
				`
				header.insertAdjacentHTML('beforebegin', borderIllosHTML)

				let headerImg = document.querySelector('.archive-header img')
				if (headerImg) {
					if (headerImg.complete) {
						document.body.classList.add('ready')
					} else {
						headerImg.addEventListener('load', () => {
							document.body.classList.add('ready')
						})
					}
				}
			}
		},

		/***************
		 * DESCRIPTION *
		 ***************/

		collapseDescription() {
			const tooTall = this.description.clientHeight > 450
			if (tooTall) {
				const expandBtnHTML = '<div class="expand-container"><button>Read More <svg><use xlink:href="#chevron"></use></svg></button></div>'
				this.description.classList.add('tall')
				this.description.insertAdjacentHTML('beforeend', expandBtnHTML)
				const expandBtn = this.description.querySelector('.expand-container button')
				expandBtn.addEventListener('click', (e) => this.toggleExpandedItem(e))
			}
		},

		toggleExpandedItem(e) {
			const button = e.target
			if (this.description.classList.contains('expanded')) {
				this.description.classList.remove('expanded')
				button.innerHTML = 'Read More <svg><use xlink:href="#chevron"></use></svg>'
			} else {
				this.description.style.setProperty('--height', `${this.description.scrollHeight + 70}px`)
				this.description.classList.add('expanded')
				button.innerHTML = 'Read Less <svg><use xlink:href="#chevron"></use></svg>'
				gtag('event', 'click_read_more', {
					'link_id': location.href,
					'link_text': document.title,
				})
			}
		},

		/******************
		 * SERIES CONTENT *
		 ******************/
		updateContent(responseText) {
			let response
			try {
				response = JSON.parse(responseText)
			} catch (e) {
				console.warn('Unable to parse series feed')
			}
			this.addTableOfContents(response)
			this.updateDescription(response)
		},

		addTableOfContents(response) {
			if (response && response.chapters) {
				let markup = `<div class="sponsor unloaded">
						<a href="https://www.hluce.org/" target="_blank" aria-label="read more about the Henry Luce Foundation">Supported by <img data-src="${this.base}/wp-content/projects/2024/digital-divinity/assets/luce-logo.svg" alt="Henry Luce Foundation logo"></a>
					</div><div class="chapters">`;
				response.chapters.forEach((chapter, chapterIdx) => {
					markup += `<div class="chapter_section unloaded">
						<img data-src="${this.base}${chapter.image.srcs.small}" alt="Chapter cover for ${chapter.name}">
					<h3>${chapter.name}</h3>`

					chapter.items.forEach((item, idx) => {
						markup += `<a href="/2024/${item.slug}" class="article"><div class="title"><p>${chapterIdx + 1}:${idx + 1}</p><p><span>${item.title}</span></p></div><div class="religion">${item.religion}</div></a>`
					})
					markup += '</div>'
				})
				markup += '</div>'

				let archive = document.querySelector('.articles.block')
				archive.innerHTML = markup

				if (window.LazyLoad) {
					LazyLoad.observe()
				} else {
					window.addEventListener('lazyloadReady', () => LazyLoad.observe())
				}
			}
		},

		updateDescription(response) {
			if (response && response.description) {
				this.description.innerHTML = response.description;
				this.collapseDescription()
			}
		},

		pageLeaves() {
			let main = document.querySelector('main')
			main.insertAdjacentHTML('beforeend', '<div class="religion-leaf" data-idx="1"></div><div class="religion-leaf" data-idx="2"></div><div class="religion-leaf" data-idx="3"></div><div class="religion-leaf" data-idx="4"></div><div class="religion-leaf" data-idx="5"></div>')
		},

		contributorCredits() {
			const el = document.getElementById('additional-contributors') || false
			if (el) {
				return
			}
			fetch(`${_row.cdn}/wp-content/projects/2024/digital-divinity/assets/credits.html?20`)
				.then(response => {
					if (response.ok) {
						return response.text()
					}
					return false
				})
				.then(html => {
					if (html) {
						document.querySelector('footer').insertAdjacentHTML('beforebegin', [
							'<footer class="post-footer">',
								'<div class="post-footer__contributors">',
									html,
								'</div>',
							'</footer>'].join('')
						);
					}
				})
				.catch(error => {
					console.error('Error loading HTML credits:', error)
				}
			)
		}
	}

	RestOfReligion.init()

}())
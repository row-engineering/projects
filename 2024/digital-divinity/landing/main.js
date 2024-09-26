import ajax from '../../../shared/utils/ajax'

(function () {

	const RestOfReligion = {
		init() {
			document.body.classList.add('shadow-ban')
			this.initHeader()
			this.collapseDescription()
			this.fetchFeed()
			this.pageLeaves()
			this.contributorCredits()
		},

		fetchFeed() {
			let feedPath = '/wp-content/projects/data/digital-divinity/navigation.json'
			ajax(feedPath, (r) => this.addTableOfContents(r), () => console.warn('Unable to load articles in series'))
		},

		/**********
		 * HEADER *
		 **********/

		initHeader() {
			const header = document.querySelector('.archive-header')

			let dek = ''
			const description = document.querySelector('.archive-content__desc')
			if (description) {
				dek = description.textContent
				description.remove()
			}

			if (header) {
				this.base = _row && _row.cdn ? _row.cdn : ''
				header.innerHTML = `
					<picture>
					  <source media="(min-width: 640px)" srcset="${this.base}/wp-content/projects/2024/digital-divinity/landing/assets/digital-divinity.webp">
						<img src="${this.base}/wp-content/projects/2024/digital-divinity/landing/assets/digital-divinity-600.webp" alt="">
					</picture>
					<div class="dek">
						<img src="${this.base}/wp-content/projects/2024/digital-divinity/landing/assets/blue-devil.webp" class="left" alt="Illustration of blue devil looking at mobile phone">
						${dek}
						<img class="right" src="${this.base}/wp-content/projects/2024/digital-divinity/landing/assets/red-angel.webp" alt="Illustration of angel with hands togther in worship">
					</div>
					`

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
			this.content = document.querySelector('.archive-content__series-content')
			if (this.content) {
				const tooTall = this.content.clientHeight > 450
				if (tooTall) {
					const expandBtnHTML = '<div class="expand-container"><button>Read More <svg><use xlink:href="#chevron"></use></svg></button></div>'
					this.content.classList.add('tall')
					this.content.insertAdjacentHTML('beforeend', expandBtnHTML)
					const expandBtn = content.querySelector('.expand-container button')
					expandBtn.addEventListener('click', () => this.toggleExpandedItem())
				}	
			}
		},

		toggleExpandedItem() {
			this.content.style.setProperty('--height', `${this.content.scrollHeight + 70}px`)
			this.content.classList.add('expanded')
			gtag('event', 'click_read_more', {
				'link_id': location.href,
				'link_text': document.title,
			})
		},

		/******************
		 * SERIES CONTENT *
		 ******************/

		addTableOfContents(responseText) {
			let response
			try {
				response = JSON.parse(responseText)
			} catch (e) {
				console.warn('Unable to parse series feed')
			}

			if (response && response.chapters) {
				let markup = `
					<div class="sponsor unloaded">
						<a href="https://www.hluce.org/" target="_blank" aria-label="read more about the Henry Luce Foundation">
							Supported by <img data-src="${this.base}/wp-content/projects/2024/digital-divinity/assets/luce-logo.svg" alt="Henry Luce Foundation logo">
						</a>
					</div>
					<div class="chapters">
				`
				response.chapters.forEach((chapter, chapterIdx) => {
					markup += `
						<div class="chapter_section unloaded">
							<img data-src="${this.base}${chapter.image.srcs.tiny}" alt="Chapter cover for ${chapter.name}">
							<h3>${chapter.name}</h3>
					`

					chapter.items.reverse().forEach((item, idx) => {
						markup += `
							<a href="/2024/${item.slug}" class="article">
								<div class="title">
									<p class="title__index">${chapterIdx + 1}:${idx + 1}</p>
									<p class="title__text"><span>${item.title}</span></p>
								</div>
								<div class="religion">
									<span>${item.religion}</span>
								</div>
							</a>
						`
					})
					markup += '</div>'
				})
				markup += '</div>'

				let archive = document.querySelector('.articles.block, .archive-content__no-result')
				archive.innerHTML = markup

				if (window.LazyLoad) {
					LazyLoad.observe()
				} else {
					window.addEventListener('lazyloadReady', () => LazyLoad.observe())
				}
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
			fetch('/wp-content/projects/2024/digital-divinity/assets/credits.html?100')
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
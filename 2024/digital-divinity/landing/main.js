import ajax from '../../../shared/utils/ajax'

(function () {

	const RestOfReligion = {
		init() {
			this.description = document.querySelector('.archive-content__desc p')
			this.initHeader()
			this.fetchFeed()
			this.pageLeaves()
			this.addFooterCredits()
		},

		fetchFeed() {
			let navPath = '/wp-content/projects/2024/digital-divinity/navigation.json'
			ajax(navPath, (r) => this.addTableOfContents(r), console.warn('Unable to fetch navigation json'))
		},

		/*****************
		 * HEADER        *
		 *****************/

		initHeader() {
			const header = document.querySelector('.archive-header')
			if (header) {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : _row.cdn + '/'
				header.innerHTML = `<img src="${base}wp-content/projects/2024/digital-divinity/landing/assets/header.svg"><div class="dek"><img src="${base}wp-content/projects/2024/digital-divinity/assets/rabbit.webp" class="left" alt="Illustration of rabbit facing text">Short deck goes across here about religions around the world<img class="right" src="${base}wp-content/projects/2024/digital-divinity/assets/rabbit.webp" alt="Illustration of rabbit facing text"></div>`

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
			this.collapseDescription()
		},

		/***************
		 * DESCRIPTION *
		 ***************/

		collapseDescription() {
			const tooTall = this.description.clientHeight > 450
			if (tooTall) {
				const expandBtnHTML = '<div class="expand-container"><button>READ MORE <svg><use xlink:href="#chevron"></use></svg></button></div>'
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

		addTableOfContents(responseText) {
			let response
			try {
				response = JSON.parse(responseText)
			} catch (e) {
				console.warn('Unable to parse series feed')
			}

			if (response && response.chapters) {
				let markup = `<div class="sponsor unloaded">
						<a href="https://www.hluce.org/" target="_blank" aria-label="read more about the Henry Luce Foundation">Supported by <img data-src="/wp-content/projects/2024/digital-divinity/assets/luce-logo.svg" alt="Henry Luce Foundation logo"></a>
					</div><div class="chapters">`;
				response.chapters.forEach((chapter, chapterIdx) => {
					const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : _row.cdn

					markup += `<div class="chapter_section unloaded">
						<img data-src="${base}${chapter.image.small}" alt="Chapter cover for ${chapter.name}">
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

		pageLeaves() {
			let main = document.querySelector('main')
			main.insertAdjacentHTML('beforeend', '<div class="religion-leaf" data-idx="1"></div><div class="religion-leaf" data-idx="2"></div><div class="religion-leaf" data-idx="3"></div><div class="religion-leaf" data-idx="4"></div><div class="religion-leaf" data-idx="5"></div>')
		},

		addFooterCredits() {
			let footer = document.querySelector('footer')
			footer.insertAdjacentHTML('beforebegin', `<footer class="post-footer">
			<div class="post-footer__contributors">
				<p><strong>Illustration:</strong> <a href="https://glenn-harvey.com/" target="_blank">Glenn Harvey</a></p>
				<p><strong>Design:</strong> Joanne Lee</p>
				<p><strong>Reporters:</strong> Annie Banerji, Almaas Masood</p>
				<p><strong>Associate Producer:</strong> Juanita Ceballos</p>
				<p><strong>Editors:</strong> Amruta Byatnal, Durga M Sengupta, Itika Sharma Punit</p>
				<p><strong>Fact Checker:</strong> Darya Marchenkova</p>
				<p><strong>Copy Editor:</strong> Mithila Phadke</p>
				<p><strong>Development:</strong> Anna Rasshivkina, Lily Lou</p>
				<p><strong>Product:</strong> Jane O'Donoghue, <a href="https://donohoe.dev/" target="_blank">Michael Donohoe</a></p>
				<p>This project was supported by a grant from the <a href="https://www.hluce.org/" target="_blank">Henry Luce Foundation</a>.</p>
			</div></footer>`)
		}
	}

	RestOfReligion.init()

}())
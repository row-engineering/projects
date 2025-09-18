const AudioPromo = {
	init() {
		const cacheString = window._row && window._row.cacheKey && window._row.cacheKey.projects ? '?cache=' + _row.cacheKey.projects : ''
		fetch(_row.cdn + '/wp-content/projects/creatives/audio/longreads-article/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})

		if (r.interaction) {
			this.run()
		} else {
			window.addEventListener('firstinteraction', () => this.run())
		}
		window.addEventListener('inserted_article', (e) => this.run(e.detail.article))
	},

	run(article = document.body) {
		if (_row.flags && (_row.flags.indexOf('hide-audio-promo') > -1)) {
			return
		}
		this.insert(article)
	},

	insert(article) {
		let audioPromo = JSON.parse(localStorage.getItem('audioPromo'))
		if (audioPromo && audioPromo.hide_until && Date.now() <= audioPromo.hide_until) {
			return
		} else if (audioPromo) {
			localStorage.removeItem('audioPromo')
		}

		const container = article.querySelector('.audio-promo')

		if (container) {
			let darkMode = false
			if (document.body.classList.value.includes('dark-mode')) {
				darkMode = true
			}

			let palette = ''
			if (document.documentElement.className.includes('palette')) {
				palette = document.querySelector('html').classList[0]
			}

			let markup = `<div class="audio-promo unloaded"><div class="closeBtn"><svg aria-label="Close"><use xlink:href="#X"></use></svg></div><iframe data-src="${_row.cdn}/wp-content/projects/creatives/audio/longreads-iframe/index.html?location=article&placement=${container.id}&promo=audio-promo&dark=${darkMode}&palette=${palette}&cache=${_row.cacheKey.projects}" height="auto" scrolling="no" width="100%" title="Long Reads Audio Articles Promo"></iframe></div>`
			container.insertAdjacentHTML('beforeend', markup)
			container.style.display = 'block'
			this.trackViews(article)
		}

		let closeBtn = article.querySelector('.audio-promo .closeBtn')
		if (closeBtn) {
			closeBtn.addEventListener('click', () => {
				article.querySelector('.audio-promo').classList.add('hide')
				const milliseconds = 1000 * 60 * 60 * 24 * 30	// milliseconds * seconds * minutes * hours * days
				let audio_promo = { 'hide_until': Date.now() + milliseconds }
				localStorage.setItem('audioPromo', JSON.stringify(audio_promo))
			}, { once: true })
		}
	},

	trackViews(article) {
		const container = article.querySelector('.audio-promo.unloaded')
		if (container) {
			const observer = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.intersectionRatio === 0) {
						return false
					} else {
						const el = entry.target
						let iframe = el.querySelector('[data-src]')
						const srcset = iframe.dataset.src
						iframe.src = srcset
						iframe.removeAttribute('data-src')
						el.classList.add('loaded')
						el.classList.remove('unloaded')
		
						gtag('event', 'view_promo', {
							type: 'audio',
							non_interaction: true,
							position: 'article'
						})
						observer.unobserve(container)
					}
				})
			}, {
				rootMargin: '100%',
				threshold: 0
			})
			observer.observe(container)

			const links = container.querySelectorAll('a')
			links.forEach((link) => {
				link.addEventListener('click', () => {
					gtag('event', 'click_promo', {
						type: 'audio',
						link_url: link.href,
						link_text: link.innerText
					})
				})
			})
		}
	},
}
AudioPromo.init()
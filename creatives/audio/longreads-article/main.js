const AudioPromo = {
	init() {
		const cacheString = window._row && window._row.cache_key && window._row.cache_key.projects ? '?cache=' + _row.cache_key.projects : ''
		fetch('/wp-content/projects/creatives/audio/longreads-article/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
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
			let markup = '<div class="audio-promo unloaded"><div class="closeBtn"><svg aria-label="Close"><use xlink:href="#X"></use></svg></div><iframe data-src="/wp-content/projects/creatives/audio/longreads-iframe/index.html?placement=article" height="auto" scrolling="no" width="100%" title="Long Reads Audio Articles Promo"></iframe></div>'
			let palette = document.querySelector('html').classList
			let darkMode = document.body.classList.contains('dark-mode')
			let html = document.querySelector('html')
			const observer = new MutationObserver((mutations) => {
				mutations.forEach((mutation) => {
					if (mutation.attributeName === 'class') {
						if (mutation.target.classList.length > 0) {
							if (mutation.target.classList.value.includes('palette')) {
								palette = mutation.target.classList[0]
							}

							if (document.body.classList.value.includes('dark-mode')) {
								darkMode = true
							} else {
								darkMode = false
							}

							let promo = article.querySelector('.audio-promo iframe')
							if (promo) {
								if (promo.getAttribute('src')) {
									promo.setAttribute('src', `/wp-content/projects/creatives/audio/longreads-iframe/index.html?placement=article&palette=${palette}&dark=${darkMode}`)
								} else {
									promo.setAttribute('data-src', `/wp-content/projects/creatives/audio/longreads-iframe/index.html?placement=article&palette=${palette}&dark=${darkMode}`)
								}
							}
						}
					}
				});
			});
			const config = { attributes: true, childList: false, subtree: false };
			observer.observe(html, config)

			container.insertAdjacentHTML('beforeend', markup)
			container.style.display = 'block'
			const iframe = article.querySelector('.audio-promo iframe')

			window.addEventListener('message', e => {
				if (e.origin === location.origin) {
					let data
					try {
						data = JSON.parse(e.data);

					} catch (e) {
						return
					}
					if (data && data.height && data.placement) {
						if (iframe && data.placement === 'article') {
							iframe.height = `${data.height}px`
						}
					}
				}
			})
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
		
						gtag('event', 'view_audio_promo', {
							'non_interaction': true,
							'position': 'article'
						})
						observer.unobserve(container)
					}
				})
			}, {
				rootMargin: '100%',
				threshold: 0
			})
			observer.observe(container)
		}
	},
}
AudioPromo.init()
const GooglePreferredPromo = {
	init() {
		const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
		fetch(`${_row.cdn}/wp-content/projects/creatives/google-preferred/v1/style.css${cacheString}`)
			.then(response => response.text())
			.then(stylesheet => {
				var styleElement = document.createElement('style');
				styleElement.textContent = stylesheet;
				document.head.append(styleElement);
			})
			.then(() => {
				if (r.interaction) {
					this.run()
				} else {
					window.addEventListener('firstinteraction', () => this.run())
				}
				window.addEventListener('inserted_article', (e) => this.run(e.detail.article))
			})
	},

	run(article = document.body) {
		this.container = article.querySelector('div.placement.google-preferred-v1')
		if (this.container) {
			this.insert()
			this.trackViews(article)
		}
	},

	insert() {
		const markup = `
			<a class="gpf-container" href="https://www.google.com/preferences/source?q=restofworld.org" target="_blank">
				<div class="gpf-logo">
					<img src="https://fastly.restofworld.org/projects/creatives/google-preferred/logo.webp" alt="Google logo" loading="lazy">
				</div>
				<div class="gpf-content">
					<div class="gpf-header">Add us on Google</div>
					<p class="gpf-subheader">Add Rest of World as a <span class="nowrap">source — see</span> more of the world when you search.</p>
				</div>
			</a>
		`
		this.container.insertAdjacentHTML('beforeend', markup)
		this.container.style.display = 'block'
	},

	trackViews() {
		const fireGAViewEvent = function (entries) {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					gtag('event', 'view_promo', {
						type: 'google-preferred-v1',
						non_interaction: true
					})
					observer.unobserve(entry.target)
				}
			})
		}
		const observer = new IntersectionObserver((entries) => fireGAViewEvent(entries))
		observer.observe(this.container)

		this.container.addEventListener('click', () => {
			gtag('event', 'click_promo', {
				type: 'google-preferred-v1',
				link_url: link.href,
				link_text: link.innerText
			})
		})
	}
}

GooglePreferredPromo.init()
/*
Inline Sticky Newsletter Signup for Article
*/

export const InlineNewsletter = {
	init() {
		const cacheString = window._row && window._row.cache_key && window._row.cache_key.projects ? '?cache=' + _row.cache_key.projects : ''
		fetch('/wp-content/projects/creatives/newsletter/inline-newsletter/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})

		if (r.interaction && window.nlConfig) {
			this.run()
		} else {
			if (!r.interaction) {
				window.addEventListener('firstinteraction', () => { if (window.nlConfig) this.run() })
			}
			if (!window.nlConfig) {
				window.addEventListener('loadedNLConfig', () => { if (r.interaction) this.run() })
			}
			//window.addEventListener('inserted_article', (e) => this.run(e.detail.article))
		}
	},

	run(article = document.body) {
		this.userNLStatus = this.getUserNLStatus()
		this.nlConfig = this.getNLConfig()

		const show = this.checkConditions(article)
		if (show) {
			this.insert(article)
			this.element = article.querySelector('.inline-newsletter')

			if (this.element) {
				this.container = this.element.parentElement
				this.initNewsletterForm()
				this.stickyInit()
				this.closeListener()
			}
		}
	},

	getNLConfig() {
		let nl = false

		if (!this.userNLStatus.subscribedDigitalDivinity) { 
			if (!this.userNLStatus.subscribedGlobal) {
				nl = Math.random() <= 0.8 ? 'digital-divinity': 'global'
			}	
		} else if (!this.userNLStatus.subscribedGlobal) {
			nl = 'global'
		}
		
		return nl && nlConfig[nl] ? nlConfig[nl] : false
	},

	checkConditions(article) {
		let hideForNow = false
		let isExporterCustomNewsletterForm = article.querySelector('.inline-newsletter--exporter-series')

		// has user dismissed the signup within the past 5 days, or seen this already today?
		if (this.userNLStatus.hide_until) {
			if (Date.now() <= this.userNLStatus.hide_until) {
				hideForNow = true
			} else {
				delete this.userNLStatus.hide_until
				localStorage.setItem('nl', JSON.stringify(this.userNLStatus))
			}
		}
		return this.nlConfig && !hideForNow && !isExporterCustomNewsletterForm
	},

	insert(article) {
		let container = article.querySelector('.inline-newsletter-container:not(.loaded)')
		if (container) {
			container.classList.add('loaded')
			const markup = `
				<div class="inline-newsletter inline-newsletter--${this.nlConfig.id}">
					<button class="inline-newsletter__close" aria-label="close newsletter signup">
						<svg><use xlink:href="#X"></use></svg>
					</button>
					<div class="inline-newsletter__content">
						<div class="inline-newsletter__copy">
							<span class="inline-newsletter__copy-header meta">
								${this.nlConfig.head}
							</span>
							<span class="inline-newsletter__copy-body">
								${this.nlConfig.subhead}
							</span>
						</div>
						<div class="inline-newsletter__form">
							<form data-newsletter-id="${this.nlConfig.id}" class="newsletter-form form form--short form--bright" action="https://gmail.us20.list-manage.com/subscribe/post?u=c76200c89df50977d8e39d720&amp;id=${this.nlConfig.listId}" method="post" data-location="Article Sticky Bar">
								<div class="newsletter-form__field form__field form__field--email">
									<label for="email-sticky">Email</label>
									<input id="email-sticky" name="email-sticky" type="email" autocomplete="email" required="" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='white'">
									<span class="form__field__error"></span>
								</div>
								<div class="newsletter-form__submit form__submit">
									<input class="form__submit__btn" type="submit" value="Subscribe">
									<input name="b_c76200c89df50977d8e39d720_b91e039431" tabindex="-1" value="" aria-hidden="true" type="hidden">
									<div class="newsletter-form__submit__success form__submit__success"></div>
								</div>
							</form>
						</div>
					</div>
					<div class="inline-newsletter__media">
						<figure>
							<img width="345" height="840" src="${this.nlConfig.image}" alt="Preview of newsletter on mobile device with protective case that looks like a bunny">
						</figure>
					</div>
				</div>
			`
			container.insertAdjacentHTML('beforeend', markup)
			container.style.display = 'block'
		}
	},

	initNewsletterForm() {
		const form = this.element.querySelector('.inline-newsletter-container .newsletter-form')
		new NewsletterSignup(form)
	},

	stickyInit() {
    this.watchForInView = () => this.inView()
		window.addEventListener('throttledscroll', this.watchForInView)
	},
	inView() {
		if (r.inView(this.element)) {
			this.startTimer()
			this.stickOnIntersect()
		}
	},

	startTimer() {
		if (!this.resetPromoPositionTimeout) {
			this.resetPromoPositionTimeout = setTimeout(() => this.stopTimer(), 5000)
		}
	},

	stickOnIntersect() {
		// make it sticky if/when it's about to scroll out of view before the timer is up
		const topPos = this.element.getBoundingClientRect().top
		if (topPos >= 40 && topPos <= 100) {
			this.isSticky = true
			this.container.classList.add('inline-newsletter__container--stick')
			window.removeEventListener('throttledscroll', this.watchForInView)
		}
	},

	stopTimer() {
		if (this.isSticky) {
			this.scrollItAway()
		} else {
			window.removeEventListener('throttledscroll', this.watchForInView)
		}
	},

	scrollItAway() {
		this.isSticky = false
		document.body.style = `--inl-top-pos: ${this.container.offsetTop}px; --inl-height: ${this.container.clientHeight}px`
		this.container.classList.remove('inline-newsletter__container--stick')
		this.container.classList.add('inline-newsletter__container--scroll')

		this.watchForOutOfView = () => this.onOOV()
		window.addEventListener('throttledscroll', this.watchForOutOfView)
	},

	onOOV() {
		const rect = this.element.getBoundingClientRect()
		const outOfView = (rect.top < 0 || rect.top > window.innerHeight) && (rect.bottom < 0 || rect.bottom > window.innerHeight)
		if (outOfView) {
			this.container.classList.remove('inline-newsletter__container--scroll')
			window.removeEventListener('throttledscroll', this.watchForOutOfView)
		}
	},

	closeListener() {
		const closeBtn = this.element.querySelector('.inline-newsletter__close')
		closeBtn.addEventListener('click', () => {
			this.isSticky = false
			this.container.classList.remove('inline-newsletter__container--stick')
			this.container.classList.remove('inline-newsletter__container--scroll')
			window.removeEventListener('scroll', this.watchForOutOfView)
			this.hideFor()
			clearTimeout(this.resetPromoPositionTimeout)
		})
	},

	hideFor(days = 5) {
		const milliseconds = 1000 * 60 * 60 * 24 * days	// milliseconds * seconds * minutes * hours * days

		this.userNLStatus.hide_until = Date.now() + milliseconds

		localStorage.setItem('nl', JSON.stringify(this.userNLStatus))
	},

	getUserNLStatus() {
		let nlData = {}
		if (localStorage.getItem('nl')) {
			nlData = JSON.parse(localStorage.getItem('nl'))
		}
		return nlData
	}
}
InlineNewsletter.init()

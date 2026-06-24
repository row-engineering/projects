/*
Inline Sticky Newsletter Signup for Article
*/

export const InlineNewsletter = {
	content: {
		head: {
			'default': 'Tech reporting from beyond Silicon Valley',
			'business-driven-insider': 'For leaders who can’t afford regional blind spots',
			'conscientious-consumer': 'Tech reporting that centers people, not just products',
			'global-watcher': 'A 360º view of tech’s most important stories',
			'skeptic': 'Tech reporting that shows its work'
		},
		subhead: {
			'default': 'See the full picture of how technology is shaping the world. Twice a week, straight to your inbox.',
			'business-driven-insider': 'Global intelligence on AI, supply chains, and regulatory shifts. In your inbox, twice a week.',
			'conscientious-consumer': 'Get the essential reads on technology’s real-world impact, in your inbox twice a week.',
			'global-watcher': 'Tech news from Bengaluru, Abu Dhabi, Lagos and more straight to your inbox, twice a week.',
			'skeptic': 'On-the-ground reporting from regions most outlets parachute into. In your inbox, twice a week.'
		},
		image: [
			`${_row.fastlyCDN}/themes/orbis/static-assets/media/phone-case-cat.png`,
			`${_row.fastlyCDN}/themes/orbis/static-assets/media/phone-case-beads.png`,
			`${_row.fastlyCDN}/themes/orbis/static-assets/media/phone-case-smiski.png`,
			`${_row.fastlyCDN}/themes/orbis/static-assets/media/phone-case-bunny-nl-article.png`
		]
	},

	init() {
		const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
		fetch(`${_row.cdn}/wp-content/projects/creatives/newsletter/inline-newsletter/global-archetypes/style.css${cacheString}`).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})

		if (r.interaction) {
			this.run()
		} else {
			window.addEventListener('firstinteraction', () => this.run())
		}

		window.addEventListener('inserted_article',
			(e) => {
				this.stopTimer(this.element)
				this.run(e.detail.article)
			})
		},

	run(article = document.body) {
		this.userNLStatus = this.getUserNLStatus()
		const show = this.checkConditions()
		if (show) {
			this.insert(article)
			this.element = article.querySelector('.inline-newsletter__container--global .inline-newsletter')

			if (this.element) {
				this.container = this.element.parentElement
				this.initNewsletterForm()
				this.stickyInit()
				this.closeListener()
			}
		}
	},

	checkConditions() {
		let hideForNow = false

		// has user dismissed the signup within the past 5 days, or seen this already today?
		if (this.userNLStatus.hide_until) {
			if (Date.now() <= this.userNLStatus.hide_until) {
				hideForNow = true
			} else {
				delete this.userNLStatus.hide_until
				localStorage.setItem('nl', JSON.stringify(this.userNLStatus))
			}
		}
		return !hideForNow
	},

	insert(article) {
		const archetype = _row.archetypes.length ? _row.archetypes[0][0] : 'default'
		const image = this.content.image[Math.floor(Math.random() * this.content.image.length)]

		const container = article.querySelector('.inline-newsletter__container--global:not(.loaded)')
		if (container) {
			container.classList.add('loaded')
			const markup = `
				<div class="inline-newsletter inline-newsletter--global">
					<button class="inline-newsletter__close" aria-label="close newsletter signup">
						<svg><use xlink:href="#X"></use></svg>
					</button>
					<div class="inline-newsletter__media">
						<figure>
							<img width="345" height="840" src="${image}" alt="Preview of newsletter on mobile device with protective case that looks like a bunny" loading="lazy">
						</figure>
					</div>
					<div class="inline-newsletter__content">
						<div class="inline-newsletter__copy">
							<span class="inline-newsletter__copy-header">
								${this.content.head[archetype]}
							</span>
							<span class="inline-newsletter__copy-body">
								${this.content.subhead[archetype]}
							</span>
						</div>
						<div class="inline-newsletter__form">
							<form data-newsletter-id="global" class="newsletter-form form form--short form--primary" action="https://gmail.us20.list-manage.com/subscribe/post?u=c76200c89df50977d8e39d720&amp;id=b91e039431" method="post" data-location="Article Sticky Bar">
								<div class="newsletter-form__submit__success form__submit__success"></div>
								<div class="newsletter-form__field form__field form__field--email">
									<label for="email-sticky">Email</label>
									<input id="email-sticky" name="email-sticky" type="email" autocomplete="email" required="" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='white'">
									<span class="form__field__error"></span>
								</div>
								<div class="newsletter-form__submit form__submit">
									<input class="form__submit__btn" type="submit" value="Subscribe">
									<input name="b_c76200c89df50977d8e39d720_b91e039431" tabindex="-1" value="" aria-hidden="true" type="hidden">
								</div>
							</form>
						</div>
					</div>
				</div>
			`
			container.insertAdjacentHTML('beforeend', markup)
			container.style.display = 'block'
		}
	},

	initNewsletterForm() {
		const form = this.element.querySelector('.inline-newsletter__container--global .newsletter-form')
		new NewsletterSignup(form)
	},

	stickyInit() {
		this.watchForInView = () => this.inView(this.element)
		window.addEventListener('throttledscroll', this.watchForInView)
	},

	inView(element) {
		if (r.inView(element)) {
			this.startTimer(element)
			this.stickOnIntersect(element)
			gtag('event', 'view_promo', {
				type: 'newsletter_global_archetypes',
				non_interaction: true
			})
		}
	},

	startTimer(element) {
		if (!this.resetPromoPositionTimeout) {
			this.resetPromoPositionTimeout = setTimeout(() => this.stopTimer(element), 5000)
		}
	},

	stickOnIntersect(element) {
		// make it sticky if/when it's about to scroll out of view before the timer is up
		const topPos = element.getBoundingClientRect().top
		if (topPos >= 40 && topPos <= 100) {
			this.isSticky = true
			element.parentElement.classList.add('inline-newsletter__container--stick')
			window.removeEventListener('throttledscroll', this.watchForInView)
		}
	},

	stopTimer(element) {
		clearTimeout(this.resetPromoPositionTimeout)
		this.resetPromoPositionTimeout = null;
		window.removeEventListener('throttledscroll', this.watchForInView)
		if (this.isSticky) {
			this.scrollItAway(element)
		}
	},

	scrollItAway(element = this.element) {
		this.isSticky = false
		const parentElement = element.parentElement
		document.body.style.setProperty('--inl-top-pos', `${parentElement.offsetTop}px`)
		document.body.style.setProperty('--inl-height', `${parentElement.clientHeight}px`)
		parentElement.classList.remove('inline-newsletter__container--stick')
		parentElement.classList.add('inline-newsletter__container--scroll')

		this.watchForOutOfView = () => this.onOOV(element)
		window.addEventListener('throttledscroll', this.watchForOutOfView)
	},

	onOOV(element = this.element) {
		const rect = element.getBoundingClientRect()
		const outOfView = (rect.top < 0 || rect.top > window.innerHeight) && (rect.bottom < 0 || rect.bottom > window.innerHeight)
		if (outOfView) {
			element.parentElement.classList.remove('inline-newsletter__container--scroll')
			window.removeEventListener('throttledscroll', this.watchForOutOfView)
		}
	},

	closeListener() {
		const closeBtn = this.element.querySelector('.inline-newsletter__close')
		const newsletterContainer = this.container
		closeBtn.addEventListener('click', () => {
			this.isSticky = false
			newsletterContainer.classList.remove('inline-newsletter__container--stick')
			newsletterContainer.classList.remove('inline-newsletter__container--scroll')
			window.removeEventListener('scroll', this.watchForOutOfView)
			this.hideFor()
			clearTimeout(this.resetPromoPositionTimeout)
			this.resetPromoPositionTimeout = null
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

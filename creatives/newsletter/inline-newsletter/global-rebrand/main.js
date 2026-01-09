/*
Inline Sticky Newsletter Signup for Article
*/

export const InlineNewsletter = {
	init() {
		const cacheString = window._row && _row.cacheKey && _row.cacheKey.projects ? `?cache=${_row.cacheKey.projects}` : ''
		fetch(`${_row.cdn}/wp-content/projects/creatives/newsletter/inline-newsletter/global-rebrand/style.css${cacheString}`).then(response => response.text()).then(stylesheet => {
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
		}
	
		window.addEventListener('inserted_article', 
			(e) => { 
				this.stopTimer(this.element)
				this.run(e.detail.article) 
			})
		},

	run(article = document.body) {
		this.userNLStatus = this.getUserNLStatus()
		if (!this.userNLStatus.subscribedGlobal) {
			this.nlConfig = nlConfig['global']
		}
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
		return this.nlConfig && !hideForNow
	},

	insert(article) {
		let container = article.querySelector('.inline-newsletter__container--global:not(.loaded)')
		if (container) {
			container.classList.add('loaded')
			let img = this.nlConfig.image
			if (Array.isArray(img)) {
				img = this.getGlobalPromoImg(img)
			}

			const markup = `
				<div class="inline-newsletter inline-newsletter--${this.nlConfig.id}">
					<button class="inline-newsletter__close" aria-label="close newsletter signup">
						<svg><use xlink:href="#X"></use></svg>
					</button>
					<div class="inline-newsletter__media">
						<figure>
							<img width="345" height="840" src="${img}" alt="Preview of newsletter on mobile device with a fun case" loading="lazy">
						</figure>
					</div>
					<div class="inline-newsletter__content">
						<div class="inline-newsletter__copy">
							<span class="inline-newsletter__copy-header">
								${this.nlConfig.head}
							</span>
							<span class="inline-newsletter__copy-body">
								${this.nlConfig.subhead}
							</span>
						</div>
						<div class="inline-newsletter__form">
							<form data-newsletter-id="${this.nlConfig.id}" class="newsletter-form form form--short form--primary" action="https://gmail.us20.list-manage.com/subscribe/post?u=c76200c89df50977d8e39d720&amp;id=${this.nlConfig.listId}" method="post" data-location="Article Sticky Bar">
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
				</div>
			`
			container.insertAdjacentHTML('beforeend', markup)
			container.style.display = 'block'
		}
	},

	// get randomized global promo image based on week
	getGlobalPromoImg(images) {
		const currentDate = new Date();
		const firstDayOfYear = new Date(currentDate.getFullYear(), 0, 1);
		const firstDayOfYearDay = firstDayOfYear.getDay(); 
		const firstDay = new Date(currentDate.getFullYear(), 0, 1 + ((11 - firstDayOfYearDay) % 7));
		const diff = currentDate - firstDay;
		const weekNumber = Math.floor(diff / (7 * 24 * 60 * 60 * 1000)) + 1;
		
		return images[weekNumber % images.length];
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
				type: `newsletter_${this.nlConfig.id}`,
				method: 'Article Sticky Bar',
				page_referrer: document.referrer,
				non_interaction: true,
				ignore_referrer: false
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

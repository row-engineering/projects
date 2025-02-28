/*
Personalized/Sustainer Donation Promo for Articles
*/

const PersonalizedPromo = {
	init() {
		if (_row.flags && (_row.flags.indexOf('has-custom-color-palette') > -1)) {
			return
		}

		const cacheString = window._row && window._row.cache_key && window._row.cache_key.projects ? '?cache=' + _row.cache_key.projects : ''
		fetch('/wp-content/projects/creatives/donation/sustainer/style.css' + cacheString).then(response => response.text()).then(stylesheet => {
			var styleElement = document.createElement('style');
			styleElement.textContent = stylesheet;
			document.head.append(styleElement);
		})

		if (r.interaction) {
			this.run()
		} else {
			window.addEventListener('firstinteraction', () => this.run())
		}
	},

	run(article = document.body) {
		this.header = 'Support our award-winning global journalism'
		this.isPersonalized = false
		this.count = 0 // count of number of articles read in period. 0 on non-personalized promo
		this.checkPersonalization()

		this.insert(article)
		this.trackViews(article)
	},

	checkPersonalization() {
		const history = JSON.parse(localStorage.getItem('row.article_history'))
		if (history && history.count >= 3) {
			let earliest = new Date();
			earliest.setDate(earliest.getDate() - 84); // set back 12 weeks
			earliest = earliest.getTime()
			let since = 0
			for (const week of history.weeks) {
				if (earliest <= week.week) { // check dates no earlier than 12 weeks
					this.count += week.count
					since = week.week
				} else {
					break
				}
			}
			if (this.count >= 3) {
				const timeDiff = new Date().getTime() - since;
				const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
				const weekDiff = Math.ceil(daysDiff / 7);
				const timeString = (weekDiff % 4 === 0) ? (`${weekDiff / 4 === 1 ? 'month' : weekDiff / 4 + ' months'}.`) : ((weekDiff === 1) ? 'week.' : weekDiff + ' weeks.')
				this.isPersonalized = true
				this.header = `You've read <span>${this.count} stories</span> from us in the last <span>${timeString}</span>`
			}
		}
	},

	insert(article) {
		const container = article.querySelector('.personalized-membership.promo')
		if (container) {
			const markup = `
			<div class="sustainer_campaign${this.isPersonalized ? ' personalized' : ''}">
				<a
				href="https://restofworld.org/donate/"
				target="_parent"
				class="sustainer_campaign-head">
					<h3 class="subhead">${this.header}</h3>
				</a>
				<a
					href="https://restofworld.org/donate/"
					target="_parent"
					class="sustainer_campaign-body">
					<p>
						We rely like readers like you to support our most impactful journalism, and to keep the show on the road. Become a member by making a small donation monthly and get membership benefits like exclusive behind the scenes access, regular impact reports and free access to member events.			
					</p>
				</a>
				<div class="bottom">
					<a
						target="_parent"
						class="sustainer_campaign-privacy-policy"
						href="https://restofworld.org/donate/">
						<span>Learn more about our privacy policy</span>
					</a>
					<a
						class="button"
						target="_parent"
						href="https://restofworld.org/donate/">
						<span>Donate</span>
					</a>
				</div>
			</div>
			`
			container.insertAdjacentHTML('beforeend', markup)
			const footerTextDonatePromo = article.querySelector('.post-footer__donate')
			if (footerTextDonatePromo) {
				footerTextDonatePromo.style.display = 'none'
			}
		}
	},

	trackViews(article) {
		const container = article.querySelector('.sustainer_campaign')
		if (container) {
			const fireGAViewEvent = function (entries) {
				entries.forEach((entry) => {
					gtag('event', 'view_donor_promo', {
						'count': this.count,
						'type': this.isPersonalized ? 'personalized' : 'default',
						'non_interaction': true
					})
					const el = entry.target
					observer.unobserve(el)
				})
			}
			const options = { root: null, rootMargin: '0px 0px 0px 0px', threshold: 0.5 }

			const observer = new IntersectionObserver((entries) => fireGAViewEvent(entries), options)
			observer.observe(container)

			const links = container.querySelectorAll('a')
			links.forEach((link) => {
				link.addEventListener('click', () => {
					gtag('event', 'click_donor_promo', {
						'count': this.count,
						'link_url': link.href,
						'link_text': link.innerText.split(/[\n|\t]+/)[0],
					})
				})
			})
		}
	}
}

PersonalizedPromo.init()
(function () {
	const PackageCounter = {
		init() {
			let index = document.currentScript.getAttribute('data-idx')
			this.article = index ? document.querySelector(`article:nth-child(${index})`) : document.querySelector('article')
			this.article.classList.add('counter-article')
			this.addCounter()
			this.addEventListeners()

		},

		addCounter() {
			this.startTime = Date.now()
			let clock = this.clock(this.startTime);
			this.article.querySelector('.post .post-container').appendChild(clock);
			this.svgAnimation = this.article.querySelector('.flip-clock__container svg')
			
			let that = this
			this.toggleCounterVisibility = function toggleCounterVisibility() {
				that.article.classList.add('show-clock')
			} 

			this.updateClock = function updateClock() {		
				let t = that.getTimeElapsedToPackages(that.startTime);
				for (const key in that.trackers) {
					that.updateCounter(that.trackers[key], t[key], key)
				}
			}
		},

		getTimeElapsedToPackages(starttime) {
			let t = Date.now() - starttime;
			t = Math.floor(t / 1000) * 67
			return {
				'HundredThousands': Math.floor((t % 1000000) / 100000),
				'TenThousands': Math.floor((t % 100000) / 10000),
				'Thousands': Math.floor((t % 10000) / 1000),
				'Hundreds': Math.floor((t % 1000) / 100),
				'Tens': Math.floor((t % 100) / 10),
				'Ones': Math.floor(t % 10)
			};
		},

		clock(startTime) {
			let container = document.createElement('div');
			container.className = 'flip-clock__container';

			let div = document.createElement('div');
			div.className = 'flip-clock__content';

			let el = document.createElement('div');
			el.className = 'flip-clock';
			this.trackers = {}
			let t = this.getTimeElapsedToPackages(startTime);

			for (const key in t) {
				this.trackers[key] = this.countdownTracker();
				el.appendChild(this.trackers[key].el);
				this.updateCounter(this.trackers[key], t[key], key)
			}

			container.appendChild(div)
			container.insertAdjacentHTML('afterbegin', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 83 81">
			<clipPath id="a"><path d="m0 0h83v81h-83z"/></clipPath>
			<g clip-path="url(#a)"><path d="m81.3 17.8v45.9l-39.8 15.6-39.8-15.6v-45.9" fill="#e45e00"/><path d="m81.3 17.8v45.9l-39.8 15.6-39.8-15.6v-45.9" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round"/><path d="m55.2 27.6-13.7 5.2-39.8-15 39.8-16.1 39.8 16.1-13.4 5.1" fill="#e45e00"/><g fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round"><path d="m55.2 27.6-13.7 5.2-39.8-15 39.8-16.1 39.8 16.1-13.4 5.1"/><path d="m41.5 32.8v46.5"/><path d="m67.4 22.4-39.8-15"/><path d="m67.4 22.4v16.1l-5.4-.3-6.2 4.8v-15.2l-40.2-15.2"/></g></g></svg>`)
			div.appendChild(el)
			div.insertAdjacentHTML('beforeEnd', '<h5>packages have been shipped</h5>')
			container.insertAdjacentHTML('beforeEnd', '<p>by AliExpress, Shein, TikTok Shop, and Temu since you started reading this article</p>')

			return container
		},

		countdownTracker() {
			let el = document.createElement('span');
			el.className = 'flip-clock__piece';
			el.innerHTML = '<b class="flip-clock__card card"><b class="card__top"></b><b class="card__bottom"></b><b class="card__back"><b class="card__bottom"></b></b></b>';

			return {
				'el': el,
				'top': el.querySelector('.card__top'),
				'bottom': el.querySelector('.card__bottom'),
				'back': el.querySelector('.card__back'),
				'backBottom': el.querySelector('.card__back .card__bottom')
			};
		},

		updateCounter(tracker, val, key) {
			if (!tracker.hasOwnProperty('currentValue') || val !== tracker.currentValue) {
				if (tracker.hasOwnProperty('currentValue')) {
					tracker.back.setAttribute('data-value', tracker.currentValue);
					tracker.bottom.setAttribute('data-value', tracker.currentValue);
				}

				tracker.currentValue = val;
				tracker.top.innerText = tracker.currentValue;
				tracker.backBottom.setAttribute('data-value', tracker.currentValue);
				tracker.el.classList.remove('flip');
				void tracker.el.offsetWidth;
				tracker.el.classList.add('flip');
				if (key === 'Thousands') {
					if (this.svgAnimation) {
						this.svgAnimation.classList.add('animate')
						let that = this
						setTimeout(function toggleAnimation() {
							that.svgAnimation.classList.remove('animate')
						}, 4000)
					}
				}
			}
		},

		addEventListeners() {
			const postContent = this.article.querySelector('.post-content')
			if (postContent) {
				const observer = new IntersectionObserver(entries => {
					entries.forEach(entry => {
						if (entry.isIntersecting) {
							this.interval = setInterval(this.updateClock, 1000)	
							this.addVisibility = setTimeout(this.toggleCounterVisibility, 1200)

						} else {
							clearInterval(this.interval)
							this.article.classList.remove('show-clock')
							clearTimeout(this.addVisibility)
						}
					})
				}, { threshold: [0, .1, 1], rootMargin: '-75% 0px 0px 0px' })
				observer.observe(postContent)
			}
		}
	}
	PackageCounter.init()
}())
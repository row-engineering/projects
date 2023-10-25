(function () {
	const PackageCounter = {
		init() {
			let index = document.currentScript.getAttribute('data-idx')
			this.article = index ? document.querySelector(`article:nth-child(${index})`) : document.querySelector('article')
			this.article.classList.add('counter-article')

			this.addCounter()
		},

		addCounter() {
			this.startTime = Date.now()
			let clock = this.clock(this.startTime);
			this.article.querySelector('.post .post-container').appendChild(clock);
			let that = this
			function updateClock() {
				requestAnimationFrame(updateClock);
				let t = that.getTimeElapsedToPackages(that.startTime);
				for (const key in that.trackers) {
					that.updateCounter(that.trackers[key], t[key])
				}
			}
			setTimeout(updateClock, 1000);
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

			let el = document.createElement('div');
			el.className = 'flip-clock';
			this.trackers = {}
			let t = this.getTimeElapsedToPackages(startTime);

			for (const key in t) {
				this.trackers[key] = this.countdownTracker();
				el.appendChild(this.trackers[key].el);
				this.updateCounter(this.trackers[key], t[key])
			}

			container.appendChild(el)
			container.insertAdjacentHTML('beforeEnd', '<h5>packages have been shipped</h5><p>by AliExpress, Shein, TikTok Shop, and Temu since you started reading this article</p>')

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

		updateCounter(tracker, val) {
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
			}
		}
	}
	PackageCounter.init()
}())
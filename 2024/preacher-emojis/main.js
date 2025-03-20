// https://restofworld.org/2024/kenya-virtual-churches-preachers/

import shuffle from '../../shared/utils/shuffle'

(function() {
	const PreacherEmojis = {
		emojis: shuffle(['church', 'cross', 'heart', 'hearts', 'kneel', 'palms', 'pray', 'worship']),
		combNos: {
			'heart': ['hearts'],
			'hearts': ['heart'],
			'palms': ['pray'],
			'pray': ['palms'],
			'cross': ['worship'],
			'worship': ['cross']
		},

		init() {
			this.getElements()
			this.emojify()
			this.addPopInObserver()
			// this.addFadeInObserver()
		},

		getElements() {
			this.dividers = document.querySelectorAll('hr, .chapter_break')
			this.pullQuotes = document.querySelectorAll('.pullquote')
			this.videoCandy = document.querySelectorAll('.video-candy .image__container')
			this.emojiFloats = document.querySelectorAll('.image--float')
		},

		emojify() {
			this.emojifyDividers()
			this.emojifyPullquotes()
			this.emojifyVideoCandy()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			}
		},

		emojifyDividers() {
			this.dividers.forEach(d => {
				// replace WP default HRs, in case the article JS hasn't yet
				const chapterBreak = document.createElement('span')
				chapterBreak.className = 'chapter_break'
				this.insertEmojis(chapterBreak, 4)
				d.parentNode.replaceChild(chapterBreak, d)
			})
		},

		emojifyPullquotes() {
			this.pullQuotes.forEach(pq => {
				this.insertEmojis(pq, 1)
			})
		},

		emojifyVideoCandy() {
			this.videoCandy.forEach(v => {
				this.insertEmojis(v, 2)
			})
		},

		insertEmojis(container, emojiCount) {
			const emojis = this.randomMix(emojiCount)
			emojis.forEach((emoji, idx) => {
				container.insertAdjacentHTML('beforeend', this.emojiImg(emoji, idx))
			})

			if (!container.closest('.unloaded')) {
				container.classList.add('unloaded')
			}
		},

		emojiImg(emoji, idx) {
			return `<img class="preacher-emojis" src="${_row.fastlyCDN}/projects/2024/preacher-emojis/assets/${emoji}.png" data-idx="${idx + 1}" loading="lazy">`
		},

		randomMix(count = 1) {
			if (count > 5) {
				count = 5
			}

			const emojis = []
			for (let i = 0; i < count; i++) {
				let randomEmoji = this.randomEmoji()
				while (emojis.includes(randomEmoji) || this.isBadCombo(emojis, randomEmoji)) {
					randomEmoji = this.randomEmoji()
				}
				emojis.push(randomEmoji)
			}

			return emojis
		},

		randomEmoji() {
			return this.emojis[Math.floor(Math.random() * this.emojis.length)]
		},

		isBadCombo(emojis, randomEmoji) {
			let combNo = false
			emojis.forEach(emoji => {
				if (this.combNos[emoji] && this.combNos[emoji].includes(randomEmoji)) {
					combNo = true
				}
			})
			return combNo
		},

		addPopInObserver() {
			const popin = function(entries) {
				entries.forEach((entry) => {
					if (entry.intersectionRatio === 0) {
						return false
					} else {
						const el = entry.target
						el.classList.add('popin')
						observer.unobserve(el)
					}
				})
			}
			const observer = new IntersectionObserver((entries) => popin(entries), { threshold: 1, rootMargin: '0px 50%' })
			
			this.emojiFloats.forEach((s) => observer.observe(s))
		},

		addFadeInObserver() {
			const fadein = function(entries) {
        entries.forEach((entry) => {
					const el = entry.target
          entry.isIntersecting ? el.classList.remove('invisible') : el.classList.add('invisible')
        })
      }
      const observer = new IntersectionObserver((entries) => fadein(entries), { threshold: .5, rootMargin: '0px 0px' })

			// this.images.forEach(img => {
			// 	if (img.classList.contains('svg-image-fade')) {
			// 		img.classList.add('invisible')
			// 		observer.observe(img)
			// 	}
			// })
		}
	}

	PreacherEmojis.init()
})()
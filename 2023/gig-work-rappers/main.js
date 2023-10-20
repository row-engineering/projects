import examples from './data'

(function() {
  const GigRaps = {
    init() {
			this.verses = []

			this.findVerses()
			this.insertTranslations()
			// this.setHeights()
			this.addEventListeners()
    },

		findVerses() {
			const verses = document.querySelectorAll('.blockquote')
			verses.forEach((v, i) => {
				let idx = i
				let verse

				const innerEl = v.querySelector('.verse')
				if (innerEl) {
					const idxClass = innerEl.className.match(/verse\-\-([\d]+)/)
					if (idxClass) {
						idx = parseInt(idxClass[1]) - 1
					}
				}

				if (examples[idx]) {
					verse = {
						container: v,
						data: examples[idx]
					}
				}
				
				this.verses.push(verse)
			})
		},

		insertTranslations() {
			this.verses.forEach(v => {
				v.container.className = 'verse'
				this.insertTranslation(v)
			})
		},

		insertTranslation(verse) {
			const data = verse.data

			let songHTML = `“${data.config.title}” by ${data.config.artist}`
			if (data.config.link) {
				songHTML = `<a href="${data.config.link}" target="_blank">${songHTML}</a>`
			}

			let verseHTML = `
				<div class="verse-header">
					<div class="verse-header__country">
						${data.config.country}
					</div>
					<div class="verse-header__song">
						${songHTML}
					</div>
				</div>
				<div class="verse-lyrics original">
					<div class="verse-lyrics__content verse-lyrics__content--original">
						${data.lyrics}
					</div>
					<div class="verse-lyrics__content verse-lyrics__content--translated">
						${data.translation}
					</div>
				</div>
			`
			verse.container.innerHTML = verseHTML
		},

		// setHeights() {
		// 	const chatExchanges = document.querySelectorAll('.chat-exchange')
		// 	chatExchanges.forEach(exchange => {
		// 		exchange.style = `--h: ${exchange.offsetHeight}px`

		// 		const chatMsgs = exchange.querySelectorAll('.chat-msg--translation .chat-msg__content-container')
		// 		chatMsgs.forEach(msg => {
		// 			const originalText = msg.querySelector('.chat-msg__content--original span')
		// 			const translatedText = msg.querySelector('.chat-msg__content--translated span')
		// 			msg.style = `--og-h: ${originalText.offsetHeight + 39}px; --tr-h: ${translatedText.offsetHeight + 39}px;`

		// 			if (originalText.offsetHeight > translatedText.offsetHeight) {
		// 				msg.classList.add('og-taller')
		// 			} else {
		// 				msg.classList.add('tr-taller')
		// 			}

		// 			if ( !msg.classList.contains('translated') ) {
		// 				msg.classList.add('original')
		// 			}
		// 		})
		// 	})
		// },

		addEventListeners() {
			// toggle translated lyrics when they cross the 60% viewport point
			const verses = document.querySelectorAll('.verse-lyrics')
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const verse = entry.target
					const top = verse.getBoundingClientRect().top
					const triggerPt = innerHeight * .4

					const enteringFromBelow = verse.classList.contains('original') && top <= triggerPt && entry.isIntersecting
					const exitingFromAbove = verse.classList.contains('translated') && top >= triggerPt && !entry.isIntersecting

					if (enteringFromBelow || exitingFromAbove) {
						this.toggleTranslation(verse)
					}
        })
			}, { threshold: 0, rootMargin: '0px 0px -60% 0px' })
      verses.forEach((s) => observer.observe(s))

			// toggle translated lyrics on click
			verses.forEach(verse => {
				verse.addEventListener('click', () => this.toggleTranslation(verse))
			})

			// adjust heights on window resize
			// window.addEventListener('debouncedresize', () => this.setHeights())
		},

		toggleTranslation(verse) {
			verse.classList.toggle('original')
			verse.classList.toggle('translated')
		}
  }

  GigRaps.init()
}())
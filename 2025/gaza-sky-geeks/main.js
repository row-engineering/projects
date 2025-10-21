import spotlights from './config'

(function () {
	const GSG = {
		init() {
			document.body.classList.add('gsg')

			this.initSpotlights()
			this.replaceChapterBreaks()
		},

		initSpotlights() {
			this.insertSpotlights()
			this.addSpotlightListeners()
		},

		insertSpotlights() {
			const placeholders = document.querySelectorAll('.gsg-spotlight-placeholder')

			spotlights.forEach((spotlight, idx) => {
				let insertionPt = document.querySelector(`.post-content p:nth-of-type(${spotlight.insertionGraf})`)
				if (placeholders[idx]) {
					insertionPt = placeholders[idx]
				}

				if (insertionPt) {
					let imagesHTML = '', biosHTML = '', quotesHTML = ''
					spotlight.people.forEach((person, idx) => {
						const selected = idx === 0 ? ' selected' : ''

						imagesHTML += `
							<div class="gsg-spotlight__images-item ${selected}">
								<button data-idx="${idx}" aria-label="View bio & quote from ${person.name}">
									<img src="/wp-content/projects/2025/gaza-sky-geeks/assets/${person.image}" alt="${person.name}">
								</button>
							</div>
						`

						const years = person.tenure.split('-')
						const current = years[1] === 'now'
						biosHTML += `
							<p class="gsg-spotlight__bios-item ${selected}">
								<strong>${person.name}</strong> ${current ? 'is' : 'was'} a ${person.role} between ${years[0]} and ${years[1]}. They currently live in ${person.location}.
							</p>
						`

						quotesHTML += `
							<p class="gsg-spotlight__quotes-item ${selected}">
								“${person.quote}”
							</p>
						`
					})

					const spotlightHTML = `
						<div class="gsg-spotlight">
							<div class="gsg-spotlight__images">
								${imagesHTML}
							</div>
							<div class="gsg-spotlight__bios">
								${biosHTML}
							</div>
							<div class="gsg-spotlight__quotes">
								${quotesHTML}
							</div>
						</div>
					`

					insertionPt.insertAdjacentHTML('afterend', spotlightHTML)
				}
			})
		},

		addSpotlightListeners() {
			const spotlights = document.querySelectorAll('.gsg-spotlight')
			spotlights.forEach(spotlight => {
				const buttons = spotlight.querySelectorAll('.gsg-spotlight__images-item button')
				const images  = spotlight.querySelectorAll('.gsg-spotlight__images-item')
				const bios    = spotlight.querySelectorAll('.gsg-spotlight__bios-item')
				const quotes  = spotlight.querySelectorAll('.gsg-spotlight__quotes-item')

				buttons.forEach(button => {
					button.addEventListener('click', () => {
						const idx = button.getAttribute('data-idx')

						images.forEach(item => item.classList.remove('selected'))
						bios.forEach(item => item.classList.remove('selected'))
						quotes.forEach(item => item.classList.remove('selected'))

						images[idx].classList.add('selected')
						bios[idx].classList.add('selected')
						quotes[idx].classList.add('selected')
					})
				})
			})
		},

		replaceChapterBreaks() {
			const dividers = document.querySelectorAll('hr, .chapter_break')
			dividers.forEach((d, idx) => {
				// replace WP default HRs, in case the article JS hasn't yet
				const chapterBreak = document.createElement('span')
				chapterBreak.className = 'chapter_break'

				// alternate bw 2 different divider images
				const imgIdx = (idx % 2) + 1
				chapterBreak.innerHTML = `<img src="${_row.fastlyCDN}/projects/2025/gaza-sky-geeks/assets/divider-${imgIdx}.webp"></span>`

				d.parentNode.replaceChild(chapterBreak, d)
			})
		},
	}

	if (document.readyState !== 'loading') {
		GSG.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => GSG.init())
	}
}())
// https://restofworld.org/2025/gaza-sky-geeks-bombing-rebuilding/

import spotlights from './config'

(function () {
	const GSG = {
		init() {
			window._skip_balance_text = true

			this.modifyHeader()
			this.initSpotlights()
			this.replaceChapterBreaks()
			this.textAppearListeners()
			this.passColorsToSubprops()

			document.body.classList.add('gsg')
		},

		modifyHeader() {
			this.updateHeaderImgSrc()
			this.updateHeaderText()
			this.checkTheDek()
		},

		updateHeaderImgSrc() {
			const headerImg = document.querySelector('.post-header img')
			if (headerImg) {
				const srcImg = headerImg.src.split('?')[0]

				const picture = headerImg.parentElement
				picture.innerHTML = `
					<source
						media="(orientation: portrait) and (max-width: 600px)"
						sizes="(min-width: 1900px) 1900px, 100vw"
						srcset="${srcImg}?width=1900&dpr=2&crop=1:1 3800w, ${srcImg}?width=1700&dpr=2&crop=1:1 3400w, ${srcImg}?width=1500&dpr=2&crop=1:1 3000w, ${srcImg}?width=1300&dpr=2&crop=1:1 2600w, ${srcImg}?width=1100&dpr=2&crop=1:1 2200w, ${srcImg}?width=900&dpr=2&crop=1:1 1800w, ${srcImg}?width=700&dpr=2&crop=1:1 1400w, ${srcImg}?width=500&dpr=2&crop=1:1 1000w, ${srcImg}?width=300&dpr=2&crop=1:1 600w, ${srcImg}?width=100&dpr=2&crop=1:1 200w"
					>
					<source
						media="(orientation: portrait), (min-width: 600px)"
						sizes="(min-width: 1900px) 1260px, 100vw"
						srcset="${srcImg}?width=1900&dpr=2 3800w, ${srcImg}?width=1700&dpr=2 3400w, ${srcImg}?width=1500&dpr=2 3000w, ${srcImg}?width=1300&dpr=2 2600w, ${srcImg}?width=1100&dpr=2 2200w, ${srcImg}?width=900&dpr=2 1800w, ${srcImg}?width=700&dpr=2 1400w, ${srcImg}?width=500&dpr=2 1000w, ${srcImg}?width=300&dpr=2 600w, ${srcImg}?width=100&dpr=2 200w"
					>
					<source
						media="(orientation: landscape)"
						sizes="(min-width: 1900px) 1900px, 66.67vw"
						srcset="${srcImg}?width=1900&dpr=2 3800w, ${srcImg}?width=1700&dpr=2 3400w, ${srcImg}?width=1500&dpr=2 3000w, ${srcImg}?width=1300&dpr=2 2600w, ${srcImg}?width=1100&dpr=2 2200w, ${srcImg}?width=900&dpr=2 1800w, ${srcImg}?width=700&dpr=2 1400w, ${srcImg}?width=500&dpr=2 1000w, ${srcImg}?width=300&dpr=2 600w, ${srcImg}?width=100&dpr=2 200w"
					>
					<img src="${srcImg}?width=800&dpr=2" sizes="(min-width: 1900px) 1900px, 100vw" alt="${headerImg.alt}">
				`
			}
		},

		updateHeaderText() {
			const headerTitle = document.querySelector('.post-header__text__title')
			if (headerTitle) {
				headerTitle.innerHTML = headerTitle.innerHTML.replace('The bombing of ', '<span>The bombing of</span>')
				headerTitle.innerHTML = headerTitle.innerHTML.replace('Gaza Sky Geeks', '<strong>Gaza Sky Geeks</strong>')
			}
		},

		checkTheDek() {
			// on smaller mobile breakpoints, the dek may be just below the fold - in this case, remove the fade-in delay
			const hed = document.querySelector('.post-header__text__title')
			const dek = document.querySelector('.post-header__text__dek')
			window.addEventListener('firstinteraction', () => {
				if (!hed.classList.contains('invisible') && dek.classList.contains('invisible')) {
					dek.classList.add('not-atf')
				}
			})
		},

		initSpotlights() {
			this.insertSpotlights()
			this.addSpotlightListeners()
		},

		insertSpotlights() {
			const dividers = document.querySelectorAll('hr, .chapter_break')
			const placeholders = document.querySelectorAll('.gsg-spotlight-placeholder')

			spotlights.forEach((spotlight, idx) => {
				let insertionPt = dividers[spotlight.insertAt - 1]
				if (placeholders[idx]) {
					insertionPt = placeholders[idx]
				}

				if (insertionPt) {
					let imagesHTML = '', biosHTML = '', quotesHTML = ''
					spotlight.people.forEach((person, idx) => {
						const selected = idx === 0 ? 'selected' : ''
						const imgScan = person.image === 'fallback-headshot.webp' ? 'scan' : ''

						imagesHTML += `
							<div class="gsg-spotlight__images-item ${selected} ${imgScan}">
								<button data-idx="${idx}" aria-label="View bio & quote from ${person.name}">
									<img src="/wp-content/projects/2025/gaza-sky-geeks/assets/${person.image}?2" alt="${person.name}">
								</button>
							</div>
						`

						const bio = person.bio.replace(person.name, `<strong>${person.name}</strong>`)
						biosHTML += `<p class="gsg-spotlight__bios-item ${selected}">${bio}</p>`

						quotesHTML += `
							<p class="gsg-spotlight__quotes-item ${selected}">
								“${person.quote}”
							</p>
						`
					})

					let introGraf = ''
					if (idx === 0) {
						introGraf = `
							<p class="gsg-intro">
								<em>Over the past 15 years, the Gaza Sky Geeks community has evolved to include thousands of students, teachers, mentors, entrepreneurs, and investors. Ten of them shared their reflections about Gaza Sky Geeks and their experience of the war with Rest of World. Individuals currently in Gaza have been anonymized for safety reasons.</em>
							</p>
						`
					}

					const spotlightHTML = `
						<hr/>
						${introGraf}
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

					insertionPt.insertAdjacentHTML('beforebegin', spotlightHTML)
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
				chapterBreak.innerHTML = `<img src="${_row.fastlyCDN}/projects/2025/gaza-sky-geeks/assets/divider-${imgIdx}.webp" alt=""></span>`

				d.parentNode.replaceChild(chapterBreak, d)
			})
		},

		textAppearListeners() {
			const fadein = function(entries) {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const el = entry.target
						el.classList.add('slow-fade')
						el.classList.remove('invisible')
						setTimeout(() => el.classList.remove('slow-fade'), 3000)
						observer.unobserve(el)
					}
				})
			}
			const observer = new IntersectionObserver((entries) => fadein(entries), { threshold: .25, rootMargin: '0px 0px' })

			const textElements = document.querySelectorAll('.post-header__text__title > *, .post-header__text__dek, .gsg-spotlight__quotes .selected')
			textElements.forEach(el => {
				el.classList.add('invisible')
				observer.observe(el)
			})
		},

		passColorsToSubprops() {
			const data = {
				type: 'palette',
				colors: {
					primary: '#155715',
					body: 'transparent'
				}
			}

			window.addEventListener('inserted_subprops', (e) => {
				const el = e.detail && e.detail.el ? e.detail.el : document.body
				el.querySelectorAll('.placement iframe').forEach(iframe => {
					if (iframe.src && iframe.contentDocument.readyState === 'complete') {
						iframe.contentWindow.postMessage(data, location.origin)
					} else {
						iframe.addEventListener('load', () => {
							if (iframe.src) {
								iframe.contentWindow.postMessage(data, location.origin)
							}
						})
					}
				})
			})
		}
	}

	if (document.readyState !== 'loading') {
		GSG.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => GSG.init())
	}
}())
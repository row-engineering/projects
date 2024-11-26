(function () {
	const ChinaTariffs = {
		divider: document.querySelector('chapter_break, hr'),
		postContent: document.querySelector('.post-content'),

		init() {
			document.body.classList.add('china-tariffs')
			this.findSectionItems()
		},

		findSectionItems() {
			const sectionItems = this.postContent.querySelectorAll('h4')
			sectionItems.forEach(item => {
				this.sectionMarkup(item)
			})
		},

		sectionMarkup(item) {
			const section = document.createElement('section')
			section.className = 'country__container'
			let el = item
			const next = el.nextElementSibling
			section.appendChild(el)
			el = next			
			while (el && el.tagName.toLowerCase() !== 'figure' && el.tagName.toLowerCase() !== 'h4' && el.tagName.toLowerCase() !== 'h2') {
				if (el.tagName.toLowerCase() === 'h5') {
					const elementText = el.innerHTML.split('|')
					elementText.forEach((text, idx) => {
						if (idx === 0) {
							const className = text.toLowerCase().includes('china-specific tariffs') ? 'china-specific' : ''
							el.innerHTML = `<mark class="${className}">${text.trim()}</mark><span> | </span>`
						} else {
							el.innerHTML += text.trim()
						}
					})
				}
				const next = el.nextElementSibling
				section.appendChild(el)
				el = next
			}

			if (el) {
				this.postContent.insertBefore(section, el)
			} else {
				this.postContent.appendChild(section)
			}

		}
	}

	ChinaTariffs.init()
}())
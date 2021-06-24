(function() {
	const ReadingList = {
		init() {
			this.groupContent()
		},

		groupContent() {
			const itemHeaders = document.querySelectorAll('.post-content > ul')
			itemHeaders.forEach(h => this.groupItem(h))
		},

		groupItem(startEl) {
			// create the group container
			const container = document.createElement('div')
			container.classList.add('reading-list__item')
			startEl.insertAdjacentElement('beforebegin', container)

			// move content into group
			let nextEl = startEl.nextElementSibling
			while (nextEl && !nextEl.classList.contains('chapter_break')) {
				const next = nextEl.nextElementSibling
				container.insertAdjacentElement('beforeend', nextEl)
				nextEl = next
			}

			// delete the chapter break
			if (nextEl) {
				nextEl.parentElement.removeChild(nextEl);
			}

			// move the first element into the container
			container.insertAdjacentElement('afterbegin', startEl)
		}
	}

	ReadingList.init()
}())
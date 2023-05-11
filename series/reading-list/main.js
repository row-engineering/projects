(function () {
	const ReadingList = {
		init() {
			this.groupContent()
			this.positionBookInfo()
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
			while (nextEl && (!nextEl.classList.contains('chapter_break') && nextEl.tagName.toLowerCase() !== 'hr')) {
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
		},

		positionBookInfo() {
			const items = document.querySelectorAll('.reading-list__item')
			items.forEach((item) => {
				const cover = item.querySelector('.image img')
				const bookInfo = item.querySelector('ul')
				if (bookInfo.querySelectorAll('li').length > 3) {
					const genre = bookInfo.querySelector('li')
					bookInfo.classList.add('has-genre')
					const container = document.createElement('div')
					container.classList.add('genre')
					const text = document.createElement('span')
					text.innerText = genre.innerText
					container.insertAdjacentElement('afterbegin', text)
					bookInfo.insertAdjacentElement('afterend', container)
				}

				if (bookInfo) {
					let top = 0
					if (cover) {
						if (cover.complete) {
							top = cover.clientHeight + 15
						} else {
							cover.addEventListener('load', () => {
								top = cover.clientHeight + 15
								bookInfo.style.top = `${top}px`
								if (bookInfo.getBoundingClientRect().bottom > item.getBoundingClientRect().bottom) {
									item.style.paddingBottom = parseInt(window.getComputedStyle(item).paddingBottom) + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 'px'
								}			
							})
						}
					}
					bookInfo.style.top = `${top}px`
					if (bookInfo.getBoundingClientRect().bottom > item.getBoundingClientRect().bottom) {
						item.style.paddingBottom = parseInt(window.getComputedStyle(item).paddingBottom) + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 'px'
					}
				}
			})
		}
	}

	ReadingList.init()
}())
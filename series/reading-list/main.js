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
				let cover = item.querySelector('.image img')
				const bookInfo = item.querySelector('ul')
				const genre = bookInfo.querySelector('li')
				const container = document.createElement('div')
				container.classList.add('genre')
				const text = document.createElement('span')
				text.innerText = genre.innerText
				container.insertAdjacentElement('afterbegin', text)
				let recommendedBy = item.querySelector('.image + h6')
				if (recommendedBy) {
					item.classList.add('recommended')
					const recommendedByContainer = document.createElement('div')
					const recommendedByTextContainer = document.createElement('div')
					recommendedByContainer.classList.add('recommended-container')
					recommendedByTextContainer.classList.add('recommender-text')
					let bookImage = item.querySelector('.image:nth-of-type(2)')
					cover = bookImage.querySelector('img')
					bookImage.insertAdjacentElement('beforebegin', container)
					this.updateImgSize(true, cover)
					let headshot = item.querySelector('.image')
					let recommenderInfo = item.querySelector('h6 + p')
					recommendedByContainer.insertAdjacentElement('afterbegin', headshot)
					let headshotImage = headshot.querySelector('img')
					this.updateImgSize(true, headshotImage)
					recommendedByTextContainer.insertAdjacentElement('afterbegin', recommenderInfo)
					recommendedByTextContainer.insertAdjacentElement('afterbegin', recommendedBy)
					recommendedByContainer.insertAdjacentElement('afterbegin', recommendedByTextContainer)
					bookInfo.insertAdjacentElement('afterend', recommendedByContainer)
					recommendedByTextContainer.insertAdjacentHTML('afterbegin', '<p class="recommended-text">RECOMMENDED BY</p>')
				} else {
					this.updateImgSize(true, cover)
					bookInfo.insertAdjacentElement('afterend', container)
				}

				if (bookInfo) {
					let top = 0
					if (cover) {
						if (cover.complete) {
							top = cover.clientHeight + 15
							if (bookInfo.getBoundingClientRect().bottom > item.getBoundingClientRect().bottom) {
								if (recommendedBy && !r.isMobile()) {
									item.style.paddingBottom = parseInt(window.getComputedStyle(item).paddingBottom) + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 60 + 'px'
								} else {
									item.style.paddingBottom = parseInt(window.getComputedStyle(item).paddingBottom) + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 20 + 'px'
								}
							}
		
							if (recommendedBy) {
								let buyLink = item.querySelectorAll('p:nth-last-of-type(1)')
								if (buyLink.length > 0) {
									buyLink = buyLink[buyLink.length - 1]
								}
								let linkTop = cover.parentElement.parentElement.parentElement.offsetTop + cover.clientHeight + 15
								if (!r.isMobile()) {
									linkTop += bookInfo.clientHeight + 10
								}
								buyLink.setAttribute('style', `--height: ${linkTop}px`)
							}
						} else {
							cover.addEventListener('load', () => {
								top = cover.clientHeight + 15
								bookInfo.style.top = `${top}px`
								if (bookInfo.getBoundingClientRect().bottom > item.getBoundingClientRect().bottom) {
									if (recommendedBy && !r.isMobile()) {
										item.style.paddingBottom = parseInt(window.getComputedStyle(item).paddingBottom) + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 60 + 'px'
									} else {
										item.style.paddingBottom = parseInt(window.getComputedStyle(item).paddingBottom) + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 20 + 'px'
									}
								}			
								if (recommendedBy) {
									let buyLink = item.querySelectorAll('p:nth-last-of-type(1)')
									if (buyLink.length > 0) {
										buyLink = buyLink[buyLink.length - 1]
									}
									let linkTop = cover.parentElement.parentElement.parentElement.offsetTop + cover.clientHeight + 15
									if (!r.isMobile()) {
										linkTop += bookInfo.clientHeight + 10
									}
									buyLink.setAttribute('style', `--height: ${linkTop}px`)
								}	
							})
						}
					}
					bookInfo.style.top = `${top}px`

					window.addEventListener('debouncedresize', () => {
						if (cover) {
							if (cover.complete) {
								if (bookInfo.getBoundingClientRect().bottom > item.getBoundingClientRect().bottom) {
									if (recommendedBy && !r.isMobile()) {
										item.style.paddingBottom = 15 + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 60 + 'px'
									} else {
										item.style.paddingBottom = 15 + (bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom) + 20 + 'px'
									}
								}
	
								if (recommendedBy) {
									let buyLink = item.querySelectorAll('p:nth-last-of-type(1)')
									if (buyLink.length > 0) {
										buyLink = buyLink[buyLink.length - 1]
									}
									let linkTop = cover.parentElement.parentElement.parentElement.offsetTop + cover.clientHeight + 15
									if (!r.isMobile()) {
										linkTop += bookInfo.clientHeight + 10
									}
									buyLink.setAttribute('style', `--height: ${linkTop}px`)
								}	
							}
						}	
					})
				}
			})
		},

		updateImgSize(isCover, image) {
			if (image) image.sizes = isCover ? '150px' : '65px'
		}
	}

	ReadingList.init()
}())
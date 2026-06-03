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
			const container = document.createElement('div')
			container.classList.add('reading-list__item')
			startEl.insertAdjacentElement('beforebegin', container)

			let nextEl = startEl.nextElementSibling
			while (nextEl && !nextEl.classList.contains('chapter_break') && nextEl.tagName.toLowerCase() !== 'hr') {
				const next = nextEl.nextElementSibling
				container.insertAdjacentElement('beforeend', nextEl)
				nextEl = next
			}

			if (nextEl) {
				nextEl.parentElement.removeChild(nextEl)
			}

			container.insertAdjacentElement('afterbegin', startEl)
		},

		/**
		 * For each book item, positions the book info (genre tag) and handles
		 * the "recommended by" variant which includes a recommender headshot.
		 * Also ensures the item container is tall enough to contain all content.
		 */
		positionBookInfo() {
			const items = document.querySelectorAll('.reading-list__item')
			items.forEach(item => this.setupItem(item))
		},

		setupItem(item) {
			const bookInfo = item.querySelector('ul')
			const genreListItem = bookInfo.querySelector('li')
			const recommendedBy = item.querySelector('.image + h6')

			const genre = this.buildGenreTag(genreListItem.innerText)

			let coverImg

			if (recommendedBy) {
				// --- Recommended variant: has a headshot + recommender credit ---
				item.classList.add('recommended')
				coverImg = this.setupRecommendedLayout(item, bookInfo, recommendedBy, genre)
			} else {
				// --- Standard variant: just book cover + metadata ---
				coverImg = item.querySelector('.image img')
				this.updateImgSize(true, coverImg)
				bookInfo.insertAdjacentElement('afterend', genre)
			}

			if (!bookInfo) return

			// Position bookInfo below the cover and ensure the container is tall enough.
			// We need to wait for the image to load to know its height.
			if (coverImg && coverImg.complete) {
				this.applyLayout(item, coverImg, bookInfo, recommendedBy)
			} else if (coverImg) {
				coverImg.addEventListener('load', () => {
					this.applyLayout(item, coverImg, bookInfo, recommendedBy)
				})
			}

			window.addEventListener('debouncedresize', () => {
				if (coverImg && coverImg.complete) {
					this.applyLayout(item, coverImg, bookInfo, recommendedBy)
				}
			})
		},

		/**
		 * Sets up the DOM structure for items that include a "recommended by" section.
		 * Returns the cover image element.
		 */
		setupRecommendedLayout(item, bookInfo, recommendedBy, genre) {
			const recommenderInfo = item.querySelector('h6 + p')

			// The book cover is the second .image in recommended items
			const bookImageWrapper = item.querySelector('.image:nth-of-type(2)')
			const coverImg = bookImageWrapper.querySelector('img')

			// The headshot is the first .image
			const headshot = item.querySelector('.image')
			const headshotImg = headshot.querySelector('img')

			// Insert genre tag before the book cover
			bookImageWrapper.insertAdjacentElement('beforebegin', genre)

			this.updateImgSize(true, coverImg)
			this.updateImgSize(true, headshotImg)

			// Build the recommender credit block
			const recommendedByContainer = document.createElement('div')
			recommendedByContainer.classList.add('recommended-container')

			const recommenderText = document.createElement('div')
			recommenderText.classList.add('recommender-text')
			recommenderText.insertAdjacentHTML('afterbegin', '<p class="recommended-text">RECOMMENDED BY</p>')
			recommenderText.insertAdjacentElement('beforeend', recommendedBy)
			recommenderText.insertAdjacentElement('beforeend', recommenderInfo)

			recommendedByContainer.insertAdjacentElement('afterbegin', headshot)
			bookInfo.insertAdjacentElement('afterend', recommendedByContainer)
			// recommenderText goes inside recommendedByContainer but after the headshot
			recommendedByContainer.insertAdjacentElement('afterbegin', recommenderText)

			return coverImg
		},

		/**
		 * Applies the vertical layout: sets bookInfo top offset and expands the
		 * item's padding-bottom so content doesn't overflow into the next card.
		 */
		applyLayout(item, coverImg, bookInfo, recommendedBy) {
			// Offset bookInfo to sit just below the cover image
			const topOffset = coverImg.clientHeight + 15
			bookInfo.style.top = `${topOffset}px`

			// If the bookInfo content extends past the item's bottom edge, expand padding
			const overflowAmount = bookInfo.getBoundingClientRect().bottom - item.getBoundingClientRect().bottom
			if (overflowAmount > 0) {
				const currentPadding = parseInt(window.getComputedStyle(item).paddingBottom)
				// Add extra breathing room: 60px for recommended (has buy link below), 20px otherwise
				const extra = (recommendedBy && !r.isMobile()) ? 60 : 20
				item.style.paddingBottom = `${currentPadding + overflowAmount + extra}px`
			}

			// For recommended items, also position the buy link vertically
			if (recommendedBy) {
				this.positionBuyLink(item, coverImg, bookInfo)
			}
		},

		/**
		 * Sets a CSS custom property (--height) on the buy link paragraph so it
		 * can be positioned absolutely below the cover + bookInfo stack.
		 */
		positionBuyLink(item, coverImg, bookInfo) {
			const buyLinks = item.querySelectorAll('p:nth-last-of-type(1)')
			if (!buyLinks.length) return
			const buyLink = buyLinks[buyLinks.length - 1]

			// Calculate vertical position: cover's offset + its height + gap
			let linkTop = coverImg.parentElement.parentElement.parentElement.offsetTop
				+ coverImg.clientHeight + 15

			// On desktop, stack below the bookInfo as well
			if (!r.isMobile()) {
				linkTop += bookInfo.clientHeight + 10
			}

			buyLink.setAttribute('style', `--height: ${linkTop}px`)
		},

		/** Creates the genre pill element from a text string */
		buildGenreTag(text) {
			const container = document.createElement('div')
			container.classList.add('genre')
			const span = document.createElement('span')
			span.innerText = text
			container.insertAdjacentElement('afterbegin', span)
			return container
		},

		/** Updates an image's sizes attribute for responsive loading */
		updateImgSize(isCover, image) {
			if (image) image.sizes = isCover ? '150px' : '65px'
		},
	}

	ReadingList.init()
}())
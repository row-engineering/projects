(function () {
	const ReadingList = {
		init() {
			this.groupContent()
		},
		
		groupContent() {
			const itemHeaders = document.querySelectorAll('.post-content > ul')
			itemHeaders.forEach(ul => this.groupItem(ul))
		},

		groupItem(ul) {
			const container = document.createElement('div')
			container.classList.add('reading-list__item')
			ul.insertAdjacentElement('beforebegin', container)

			let nextEl = ul.nextElementSibling
			while (nextEl && !nextEl.classList.contains('chapter_break') && nextEl.tagName.toLowerCase() !== 'hr') {
				const next = nextEl.nextElementSibling
				container.insertAdjacentElement('beforeend', nextEl)
				nextEl = next
			}

			if (nextEl) nextEl.parentElement.removeChild(nextEl)

			container.insertAdjacentElement('afterbegin', ul)

			this.buildGenreTag(container)

			if (container.querySelector('.image + h6')) {
				this.buildRecommendedLayout(container)
			} else {
				this.buildStandardLayout(container)
			}
		},

		buildGenreTag(item) {
			const bookInfo = item.querySelector('ul')
			const genreText = bookInfo.querySelector('li').innerText

			const genre = document.createElement('div')
			genre.classList.add('genre')
			const span = document.createElement('span')
			span.innerText = genreText
			genre.appendChild(span)

			const bookCover = item.querySelector('.image--portrait .image__container')
			bookCover.insertAdjacentElement('afterbegin', genre)
		},

		buildStandardLayout(item) {
			const coverImg = item.querySelector('.image img')
			coverImg.sizes = '150px'
		},

		/**
		 * Recommended layout: has a recommender headshot and credit
		 */
		buildRecommendedLayout(item) {
			item.classList.add('recommended')

			const bookInfo    = item.querySelector('ul')
			const headshot    = item.querySelector('.image')             // first image = headshot
			const headshotImg = headshot.querySelector('img')
			const bookCover   = item.querySelector('.image:nth-of-type(2)')
			const coverImg    = bookCover.querySelector('img')
			const creditH6    = item.querySelector('.image + h6')        // "Recommended by" heading
			const creditP     = item.querySelector('h6 + p')             // recommender description

			coverImg.sizes = '150px'
			headshotImg.sizes = '65px'

			// Build the recommender credit block and insert it after the book metadata
			const recommendedContainer = document.createElement('div')
			recommendedContainer.classList.add('recommended-container')

			const recommenderText = document.createElement('div')
			recommenderText.classList.add('recommender-text')
			recommenderText.insertAdjacentHTML('afterbegin', '<p class="recommended-text">RECOMMENDED BY</p>')
			recommenderText.appendChild(creditH6)
			recommenderText.appendChild(creditP)

			recommendedContainer.appendChild(headshot)
			recommendedContainer.appendChild(recommenderText)

			bookInfo.insertAdjacentElement('afterend', recommendedContainer)
		},
	}

	ReadingList.init()
}())
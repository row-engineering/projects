(function() {
	const PhotoEssay = {
		init() {
			document.body.classList.add('photo-essay')

			this.amendImage()
			this.showPubDate()
			this.chapterHeaders()
			this.modifyNextBtn()
		},

		amendImage() {
			const headerImg = document.querySelector('.post-header__image')
			const imgContainer = headerImg.querySelector('.image__wrapper')
			if (imgContainer) {
				const img = imgContainer.querySelector('img')
				const alt = img.alt
				const src = img.getAttribute('src')
				if (src) {
					const imgUrl = src.match(/([\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}.(jpg|jpeg|png)/)
					if (imgUrl) {
						const path = imgUrl[1]
						const ext = imgUrl[2]
						const mobileSrcset = `
							${path}-900x900.${ext} 900w,
							${path}-640x640.${ext} 640w,
							${path}-320x320.${ext} 320w,
							${path}-160x160.${ext} 160w
						`
						const desktopSrcset = `
							${path}-1200x2133.${ext} 1200w,
							${path}-600x1066.${ext} 600w
						`
						const newSrc = mobileSrcset.split(',')[1].split(' ')[0].trim()

						const imgMarkup = `
							<picture>
								<source media="(max-width: 767px)" srcset="${mobileSrcset}" sizes="100vw">
								<source media="(min-width: 768px)" srcset="${desktopSrcset}" sizes="50vw">
								<img src="${newSrc}" alt="${alt}">
							</picture>
						`
						imgContainer.innerHTML = imgMarkup

						if (headerImg.classList.contains('unloaded')) {
							headerImg.classList.remove('unloaded')
							headerImg.classList.remove('preload')
							headerImg.classList.add('loaded')
						}
					}
				}
			}
			headerImg.style.display = 'block'
		},

		showPubDate() {
			const date = document.querySelector('.post-subheader__meta-date time')
			const headerText = document.querySelector('.post-header__text')
			const dateDiv = document.createElement('div')
			dateDiv.className = 'post-header__text__date meta'
			dateDiv.insertAdjacentElement('beforeend', date)
			headerText.insertAdjacentElement('beforeend', dateDiv)
		},

		chapterHeaders() {
			const headers = document.querySelectorAll('.list-item h2')
			headers.forEach(h => {
				const parts = h.innerText.split(', ')
				if (parts.length > 1) {
					h.innerHTML = `<span class="chapter-city">${parts[0]}</span>, <span class="chapter-country">${parts[1]}</span>`
				}
			})
		},

		modifyNextBtn() {
			const nextBtn = document.querySelector('.list__btn--next')
			if (nextBtn) {
				nextBtn.insertAdjacentText('afterbegin', 'Next')
			}
		}
	}

	PhotoEssay.init()
}())
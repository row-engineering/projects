// https://restofworld.org/series/q-and-a/

(function() {
	const QA = {
		init() {
			this.img = document.querySelector('.post-header__image img')
			if (!this.img) return

			this.srcset = this.img.srcset.replaceAll('crop=16:9', 'crop=1:1')

			this.amendImage()
			this.addReadingHeader()
		},

		amendImage: function(){
			const imgContainer = document.querySelector('.post-header__image')
			this.img.src = this.img.src.replace('crop=16:9', 'crop=1:1')
			this.img.srcset = this.srcset
			this.img.sizes = '(min-width: 1320px) 660px, (min-width: 768px) 50vw, 100vw'
			this.img.style = 'aspect-ratio: 1/1'
			imgContainer.style.display = 'block'
		},

		addReadingHeader() {
			const readingHeader = document.querySelector('div.reading-header')
			if (readingHeader) {
				const headerImg = document.querySelector('figure.post-header__image img')
				if (headerImg) {
					let imgUrl = ''
					const interval = window.setInterval(() => {
						try {
							imgUrl = window.schema.NewsArticle.image.url
							clearInterval(interval)
							this.insertReadingHeaderHTML(readingHeader, imgUrl)
						} catch(e) {}
					}, 300)
				}
			}
		},

		insertReadingHeaderHTML(readingHeader, imgUrl) {
			const imgHTML = `
				<div class="reading-header__headshot">
					<div class="reading-header__headshot-wrapper">
						<img src="${imgUrl}" srcset="${this.srcset}" sizes="(min-width: 992px) 120px, 0px"/>
					</div>
				</div>`

			let rubricHTML = '', hedHTML = ''
			const hed = document.querySelector('.post-header h1')
			const rubric = document.querySelector('.post-header .section')
			if (hed && rubric) {
				rubricHTML = `<div class="reading-header__section section">${rubric.innerHTML}</div>`
				hedHTML =	`<div class="reading-header__headline">${hed.innerHTML}</div>`
			}

			readingHeader.insertAdjacentHTML('beforeend', imgHTML + rubricHTML + hedHTML)
		},
	}

	QA.init()
}())
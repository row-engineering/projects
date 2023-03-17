// https://restofworld.org/series/been-there-built-that
// https://restofworld.org/series/3-minutes-with/
// https://restofworld.org/series/meet-the-influencer

(function() {
	const BTBT = {
		init() {
			this.img = this.getImg()
			if (!this.img) return

			this.getSeries()
			this.getImgSrcset()
			this.amendImage()
			this.amendReadingHeader()
		},

		getSeries() {
			let series
			const seriesLink = document.querySelector('.post-header__text__section a')
			if (seriesLink) {
				const seriesSlug = seriesLink.href.match(/\/series\/([\w-]+)\/?$/)
				series = seriesSlug ? seriesSlug[1] : false
			}
			if (series) {
				document.body.classList.add(`btbt--${series}`)
			}
		},

		getImg() {
			const img = document.querySelector('.post-header__image img') || false
			return img
		},

		getImgSrcset() {
			const loaded = !!this.img.srcset
			const srcset = loaded ? this.img.srcset : this.img.dataset.srcset
			const imgUrl = srcset.match(/(\/[\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}[-\d]*\.(jpg|jpeg|png)\s[\d]+w/)
			let newSrcset = srcset
			if (imgUrl) {
				const path = imgUrl[1]
				const ext = imgUrl[2]
				newSrcset = `
					${path}-1200x1200.${ext} 1200w,
					${path}-900x900.${ext} 900w,
					${path}-640x640.${ext} 640w,
					${path}-320x320.${ext} 320w,
					${path}-160x160.${ext} 160w
				`
			}

			this.srcset = newSrcset
		},

		amendImage(){
			const imgContainer = document.querySelector('.post-header__image')
			const loaded = !!this.img.srcset
			if (loaded) {
				this.img.srcset = this.srcset
			} else {
				this.img.dataset.srcset = this.srcset
			}
			this.img.sizes = '(max-width: 480px) 100vw, 450px'
			imgContainer.style.display = 'block'
		},

		amendReadingHeader(){
			const readingHeader = document.querySelector('div.reading-header h2') || false
			if (readingHeader) {

				const headerImg = document.querySelector('figure.post-header__image img') || false
				if (headerImg) {

					let imgUrl = ''
					const interval = window.setInterval(function() {
						try {
							imgUrl = window.schema.NewsArticle.image.url
							clearInterval(interval)
							BTBT.addImage(readingHeader, imgUrl)
						} catch(e) {}
					}, 300)
				}
			}
		},

		addImage(el, imgUrl) {
			const div = document.createElement( 'div' )
			div.id = 'btbt-image'
			div.className = 'btbt-image'
			div.innerHTML = `<img src="${imgUrl}" srcset="${this.srcset}" sizes="(min-width: 992px) 120px, 0px"/>`

			el.parentNode.insertBefore( div, el )
		}
	}

	BTBT.init()
}())
(function() {
	const BTBT = {
		init: function() {
			this.img = this.getImg()

			if (!this.img) return

			this.srcset = this.getImgSrcset()

			this.amendImage()
			this.amendByline()
			this.amendReadingHeader()
		},

		getImg: function() {
			const img = document.querySelector('.post-header__image img') || false
			return img
		},

		getImgSrcset: function() {
			const loaded = !!this.img.srcset
			const srcset = loaded ? this.img.srcset : this.img.dataset.srcset
			const imgUrl = srcset.match(/([\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}.(jpg|jpeg|png)\s[\d]+w/)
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

			return newSrcset
		},

		amendImage: function(){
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

		amendByline: function(){
			const el = document.querySelector('div.post-subheader__byline') || false
			if (el) {
				el.innerHTML = el.innerHTML.replace('By ', 'As told to ')
			}
		},

		amendReadingHeader: function(){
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

		addImage: function(el, imgUrl) {
			const div = document.createElement( 'div' )
			div.id = 'btbt-image'
			div.className = 'btbt-image'
			div.innerHTML = `<img src="${imgUrl}" srcset="${this.srcset}" sizes="(min-width: 992px) 120px, 0px"/>`

			el.parentNode.insertBefore( div, el )
		}
	}

	BTBT.init()
}())
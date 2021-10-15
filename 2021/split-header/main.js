(function() {
	const SplitHeader = {
		init: function() {
			this.img = this.getImg()

			if (!this.img) return

			this.switchMasthead()

			this.srcset = this.getImgSrcset()

			this.amendImage()
		},

		getImg: function() {
			const img = document.querySelector('.post-header__image img') || false
			return img
		},

		switchMasthead: function() {
			document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.querySelector('.masthead').style.visibility = 'visible'
		},

		getImgSrcset: function() {
			const loaded = !!this.img.srcset
			const srcset = loaded ? this.img.srcset : this.img.dataset.srcset
			const imgUrl = srcset.match(/(\/[\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}[-\d]*\.(jpg|jpeg|png)\s[\d]+w/)
			let newSrcset = srcset
			if (imgUrl) {
				const path = imgUrl[1]
				const ext = imgUrl[2]
				newSrcset = `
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
			this.img.sizes = '(max-width: 768px) 100vw, 50vw'
			imgContainer.style.display = 'block'
		}
	}

	SplitHeader.init()
}())
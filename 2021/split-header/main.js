// https://restofworld.org/2021/vtubers/

(function() {
	const SplitHeader = {
		init: function() {
			this.img = this.getImg()
			if (!this.img) return

			this.srcset = this.getImgSrcset()

			this.amendImage()
		},

		getImg: function() {
			const img = document.querySelector('.post-header__image img') || false
			return img
		},

		getImgSrcset: function() {
			const loaded = !!this.img.srcset
			const srcset = loaded ? this.img.srcset : this.img.dataset.srcset
			const newSrcset = srcset.replaceAll('crop=16:9', 'crop=1:1')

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
			this.img.sizes = '(min-width: 1320px) 660px, (min-width: 768px) 50vw, 100vw'
			imgContainer.style.display = 'block'
		}
	}

	SplitHeader.init()
}())
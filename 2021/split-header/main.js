// https://restofworld.org/2021/vtubers/

(function() {
	const SplitHeader = {
		init: function() {
			this.img = document.querySelector('.post-header__image img')
			if (!this.img) return

			this.amendImage()
		},

		amendImage: function(){
			const imgContainer = document.querySelector('.post-header__image')
			this.img.src = this.img.src.replace('crop=16:9', 'crop=1:1')
			this.img.srcset = this.img.srcset.replaceAll('crop=16:9', 'crop=1:1')
			this.img.sizes = '(min-width: 1320px) 660px, (min-width: 768px) 50vw, 100vw'
			this.img.style = 'aspect-ratio: 1/1'
			imgContainer.style.display = 'block'
		}
	}

	SplitHeader.init()
}())
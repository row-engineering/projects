(function() {
  const LongScrollHeader = {
    init() {
      this.headerImg = document.querySelector('.post-header__image')
      this.headerText = document.querySelector('.post-header__text')
      
			if (!this.headerText || !this.headerImg) return

      this.replaceImg()
      this.addScrollListener()
    },
    
    replaceImg() {
      const headerPic = document.querySelector('.post-header picture')
      if (headerPic) {
				const srcset = `
					https://restofworld.xyz/wp-content/uploads/2024/02/riders-in-smog-400x1208.jpg 400w,
					https://restofworld.xyz/wp-content/uploads/2024/02/riders-in-smog-600x1811.jpg 600w,
					https://restofworld.xyz/wp-content/uploads/2024/02/riders-in-smog.jpg 848w
				`
				const src = 'https://restofworld.xyz/wp-content/uploads/2024/02/riders-in-smog.jpg'
        headerPic.innerHTML = `<img style="display:block" src="${src}" srcset="${srcset}">`
      }
    },

    addScrollListener() {
      window.addEventListener('scroll', () => {
        const btm = this.headerImg.getBoundingClientRect().bottom
        btm < this.headerImg.clientHeight / 2 ? this.headerText.classList.add('fadein') : this.headerText.classList.remove('fadein')
        btm > innerHeight ? this.headerText.classList.add('fixed') : this.headerText.classList.remove('fixed')
      })
    }
  }

	LongScrollHeader.init()
}())


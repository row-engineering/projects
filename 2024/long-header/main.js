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
					https://fastly.restofworld.xyz/uploads/2024/02/riders-in-smog.jpg?width=200&dpr=2 400w,
					https://fastly.restofworld.xyz/uploads/2024/02/riders-in-smog.jpg?width=300&dpr=2 600w,
					https://fastly.restofworld.xyz/uploads/2024/02/riders-in-smog.jpg 848w
				`
				const src = 'https://fastly.restofworld.xyz/uploads/2024/02/riders-in-smog.jpg'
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


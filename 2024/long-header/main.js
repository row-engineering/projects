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
        headerPic.innerHTML = '<img src="https://restofworld.xyz/wp-content/uploads/2024/02/riders-in-smog.jpg">'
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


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
        headerPic.innerHTML = '<img src="https://149346090.v2.pressablecdn.com/wp-content/uploads/2021/11/Sketch-4-final-1200x2133.jpg">'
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


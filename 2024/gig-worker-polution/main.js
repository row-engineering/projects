(function () {
  const Polution = {
    init() {
      this.title = document.querySelector('.post-header__text__title')
      this.header = document.querySelector('.post-header__text')
      this.conveyor = document.querySelector('.conveyor')
      this.lastScreen = this.conveyor.querySelectorAll('.conveyor-screen')
      if (this.lastScreen) {
        this.lastScreen = this.lastScreen[this.lastScreen.length - 1]
        this.conveyorHeight = this.conveyor.getBoundingClientRect().height
      }
      this.styleHeadline()
      this.addHeaderFade()
      this.addBlurTextEffect()
      this.addHeader()
    },

    styleHeadline() {
      let words = this.title.innerText.split(' ')
      let lastWord = words.pop()
      this.title.innerHTML = words.join(' ') + ' <span class="highlight">' + lastWord + '</span>'
    },

    addBlurTextEffect() {
      let headings = document.querySelectorAll('.post-content h1, .post-content h2, .post-content h3, .post-content h4, .post-content h5, .post-content h6')
      let that = this
      const blurOut = function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            function scrollFade() {
              let element = entry.target
              let totalHeight = window.innerHeight
              if (element === that.title) {
                totalHeight = (totalHeight / 2) - that.title.getBoundingClientRect().height
              }

              let percent = 5 - ((element.getBoundingClientRect().y / totalHeight) * 5)
              element.setAttribute('style', `--blur: ${percent}px; --opacity: calc(1 - ${percent}/10);`)
              if (element.getBoundingClientRect().y < 0) {
                window.removeEventListener('scroll', scrollFade);
              }
            }
            window.addEventListener('scroll', scrollFade);
          }
        })
      }

      const headerObserver = new IntersectionObserver((entries) => blurOut(entries), { threshold: [0, .5, 1] })
      headings.forEach((heading) => {
        headerObserver.observe(heading)
      })
    },

    addHeader() {
      let isFixed = document.querySelector('.conveyor--fixed')
      if (isFixed) {
        this.header.classList.add('fixed')
      }
      
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.attributeName === 'class' && mutation.target.classList.contains('conveyor--fixed')) {
            this.header.classList.add('fixed')
          } else {
            this.header.classList.remove('fixed')
          }
        });
      });

      const config = { attributes: true, childList: false, subtree: false };
      observer.observe(this.conveyor, config)
      window.addEventListener('scroll', () =>  this.addHeaderFade())
    },

    addHeaderFade() {
      let bottom = this.lastScreen.getBoundingClientRect().bottom
      if (bottom > 0) {
        let percent = 10 - ((this.lastScreen.getBoundingClientRect().bottom / this.conveyorHeight) * 10) 
        this.header.setAttribute('style', `--blur: ${percent}px; --opacity: calc(1 - ${percent}/10);`)  
      }
    }
  }
  Polution.init()
}())
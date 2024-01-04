(function () {
  const Polution = {
    init() {
      this.title = document.querySelector('.post-header__text__title')
      this.addBlurTextEffect()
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
              element.setAttribute('style', `--idx: ${percent}px`)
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
      headerObserver.observe(this.title)
    }
  }
  Polution.init()
}())
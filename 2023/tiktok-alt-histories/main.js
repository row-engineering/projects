import HorizontalGalleries from '../../code/horizontal-gallery/main'
import config from './config'

(function () {

  const TKAH = {
    init() {
      document.body.classList.add('tk-alt-hist')
      this.initFadeinHeader()
			HorizontalGalleries.init()
    },

    initFadeinHeader() {
      this.articleHeader = document.querySelector('header.post-header')
      if (this.articleHeader) {
        this.loadHeaderImages()
        window.addEventListener('throttledscroll', () => this.unblurImages())
      }
    },

    loadHeaderImages() {
      let html = '<div id="fadein-header">'
      config.images.header.forEach(post => {
        const path = post.path
        const src = `${config.base}/${path}`

        html += `
        <div class='image__container' data-order=${post.order}>
          <div class='image__wrapper'>
            <img src='${src}'/>
          </div>
        </div>`
      })
      html += '</div>'

      this.articleHeader.insertAdjacentHTML('beforeend', html)

      this.images = this.articleHeader.querySelectorAll('#fadein-header .image__container')
    },

    unblurImages() {
      const size = Math.abs(this.articleHeader.getBoundingClientRect().bottom)
      const increment = size / 240
      this.images.forEach(image => {
        const order = image.getAttribute('data-order') || (Math.random() * 10)
        if (Math.abs(this.articleHeader.getBoundingClientRect().top) > (increment * order)) {
          image.style.opacity = 1
          image.style.filter = 'blur(0)'
        } else {
          image.style.opacity = 0
          image.style.filter = 'blur(1.5rem)'
        }
      })
    },
  }

  TKAH.init()
}())
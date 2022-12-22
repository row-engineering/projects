(function () {
  const PhotoCompetition = {
    init() {
      document.body.classList.add('photo-contest')
      this.groupContent()
      this.addGallery()
    },

    groupContent() {
      let div = document.createElement('div')
      div.className = 'submission-instructions'
      let dividers = document.querySelectorAll('.photo-contest hr')
      if (dividers[1]) {
        let curr = dividers[1].nextElementSibling
        while (curr.nodeName !== 'FIGURE') {
          let tmp = curr
          curr = curr.nextElementSibling
          div.appendChild(tmp)
        }
        dividers[1].insertAdjacentElement('afterend', div)
        dividers[1].remove()
      }
      let button = div.querySelector('.button')
      let newButton = document.createElement('button')
      newButton.className = 'button'
      newButton.innerHTML = button.innerHTML
      button.parentNode.replaceChild(newButton, button)
      let galleryArrows = '<div class="gallery__nav"><button class="gallery__arrow gallery__arrow--prev hidden" data-dir="prev"><svg><use xlink:href="#chevron"></use></svg></button><button class="gallery__arrow gallery__arrow--next" data-dir="next"><svg><use xlink:href="#chevron"></use></svg></button></div>'
      document.querySelector('figure.gallery').insertAdjacentHTML('afterbegin', galleryArrows)
    },

    addGallery() {
      const gallery = document.querySelector('.gallery__images')
      const prevBtn = document.querySelector('.gallery__arrow--prev')
      const nextBtn = document.querySelector('.gallery__arrow--next')

      let galleryIdx = 0
      let galleryPhotoCount = gallery.children.length

      prevBtn.addEventListener('click', () => {
        galleryIdx--
        this.transformGallery(gallery, galleryIdx)
        if (galleryIdx === 0) prevBtn.classList.add('hidden')
        nextBtn.classList.remove('hidden')
      })

      nextBtn.addEventListener('click', () => {
        galleryIdx++
        this.transformGallery(gallery, galleryIdx)
        if (galleryIdx === galleryPhotoCount - 1) nextBtn.classList.add('hidden')
        prevBtn.classList.remove('hidden')
      })
    },

    transformGallery(gallery, idx) {
      const transform = r.isMobile() ? `translateX(calc(-${idx * 80}vw - ${idx * 20}px)` : `translateX(-${idx * 600 + (idx * 20)}px)`
      gallery.style.transform = transform
    },
  }

  PhotoCompetition.init()
}())
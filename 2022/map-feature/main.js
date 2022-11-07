(function () {
  const MapImagesTransition = {
    init() {
      this.addFixedImages()
    },

    addFixedImages() {
      const maps = document.querySelectorAll('.image--float')
      maps[0].classList.add('show')
      const makeFixedImage = function () {
        maps.forEach((map, index) => {
          const mapInView = map.nextElementSibling.getBoundingClientRect().top <= window.innerHeight
          if (mapInView) {
            map.classList.add('show')
            if (index > 0) maps[index-1].classList.remove('show')
          } else if (!(index === 0 && map.nextElementSibling.getBoundingClientRect().top > 0)) { // don't remove show from first element when in beginning of article
              map.classList.remove('show')
          }
        })
      }
      window.addEventListener('throttledscroll', makeFixedImage)
    }
  }

  MapImagesTransition.init()
}())
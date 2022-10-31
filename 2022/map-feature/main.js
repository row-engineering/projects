(function () {
  const MapImagesTransition = {
    init() {
      this.addFixedImages()
    },

    addFixedImages() {
      const maps = document.querySelectorAll('.image--float')

      const makeFixedImage = function () {
        maps.forEach((map) => {
          const mapInView = map.nextElementSibling.getBoundingClientRect().top <= window.innerHeight
          if (mapInView) {
            map.classList.add('show')
          } else {
            map.classList.remove('show')
          }
        })
      }
      window.addEventListener('throttledscroll', makeFixedImage)
    }
  }

  MapImagesTransition.init()
}())
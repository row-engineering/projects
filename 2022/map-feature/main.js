(function () {
  const MapImagesTransition = {
    init() {
      this.addFixedImages()
    },

    addFixedImages() {
      const maps = document.querySelectorAll('.image--float')
      const conveyorHeader = document.querySelector('.post-header--conveyor')
      const makeFixedImage = function () {
        const activeConveyor = document.querySelector('.conveyor--fixed')
        maps.forEach((map, index) => {
          const mapInView = (map.nextElementSibling.getBoundingClientRect().top <= window.innerHeight || (index === 0 && conveyorHeader.getBoundingClientRect().bottom < 500)) // add first map early after conveyor header; 500 gives room for the image to peak out from under conveyor header
          if (mapInView && !activeConveyor) {
            map.classList.add('show')
            if (index > 0) maps[index-1].classList.remove('show')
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
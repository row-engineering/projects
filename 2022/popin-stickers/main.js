// https://restofworld.org/2022/artists-dream-of-becoming-digital-sticker-millionaires/

(function() {
  const Stickers = {
    init() {
      this.stickers = document.querySelectorAll('.image--float')

      this.findGroups()
      this.addObserver()
    },

    findGroups() {
      let container
      this.stickers.forEach(s => {
        if (s.classList.contains('float--center')) {
          const stickerAfter = s.nextElementSibling && s.nextElementSibling.classList.contains('float--center')
          const stickerBefore = s.previousElementSibling && s.previousElementSibling.classList.contains('popin__group')
          const partOfGroup = stickerAfter || stickerBefore

          if (partOfGroup) {
            if (!container) {
              container = document.createElement('div')
              container.classList.add('popin__group')
              s.insertAdjacentElement('beforebegin', container)

              // first sticker in group
              s.classList.add('popin--first')
            }
            
            container.insertAdjacentElement('beforeend', s)

            if (!stickerAfter) {
              container = null

              // last sticker in group
              s.classList.add('popin--last')
            }
          }
        }
      })
    },

    addObserver() {
      const popin = function(entries) {
        entries.forEach((entry) => {
          if (entry.intersectionRatio === 0) {
            return false
          } else {
            const el = entry.target
            el.classList.add('popin')
            observer.unobserve(el)
          }
        })
      }
      const observer = new IntersectionObserver((entries) => popin(entries), { threshold: 1, rootMargin: '0px 50%' })
      this.stickers.forEach((s) => observer.observe(s))
    }
  }

  Stickers.init()
}())
(function() {
  const DigitalNomads = {
    init() {
      this.stickers = document.querySelectorAll('.image--float')

      this.findGroups()
      this.addObserver()
      window.addEventListener('scroll', () => this.insertGlossaryImgs(), { once: true })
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
      const observer = new IntersectionObserver((entries) => popin(entries), { threshold: .85, rootMargin: '0px 50%' })
      this.stickers.forEach((s) => observer.observe(s))
    },

    insertGlossaryImgs() {
      if (window.images) {
        const glossary = document.querySelector('.glossary')
        if (glossary) {
          const stylesheet = document.createElement('style')

          const places = glossary.querySelectorAll('dt')
          places.forEach((place, i) => {
            const imgURLRegex = `^(https:\\/\\/restofworld.org|http:\\/\\/restofworld.test|https:\\/\\/restofworld.xyz|${_row.cdn})\\/wp-content\\/uploads\\/[\\d]{4}\\/[\\d]{2}\\/[\\w\\-_]+\\.(jpg|jpeg|png|webp)$`
            if (window.images[i] && images[i].match(imgURLRegex)) {
              place.classList.add('glossary-map')
              stylesheet.innerHTML += `.glossary .glossary__item:nth-child(${i + 1}) dt::before { background-image: url(${window.images[i]}); 
              background-repeat: no-repeat; }`
            }
          })
          
          document.head.appendChild(stylesheet)
        }
      }
    }
  }

  DigitalNomads.init()
}())
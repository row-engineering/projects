(function () {
  const FootballStickers = {
    stacks: false,
    packs: [],

    init() {
      document.body.classList.add('football')
      this.findStickerPacks()
      this.groupContent()
      this.addCredits()

      if (r.isMobile() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.initPackStacks()
      }

      window.addEventListener('debouncedresize', () => this.checkBreakpoint())
    },

    findStickerPacks() {
      let packIdx = -1
      const stickers = document.querySelectorAll('.football__sticker')
      stickers.forEach(sticker => {
        if (!sticker.previousElementSibling || !sticker.previousElementSibling.classList.contains('football__sticker')) {
          this.packs.push({ stickers: [] })
          packIdx++
        }
        this.packs[packIdx].stickers.push(sticker)
      })
    },

    groupContent() {
      this.packs.forEach(pack => {
        const container = document.createElement('figure')
        const wrapper = document.createElement('div')
        container.className = 'football__stickers'
        wrapper.className = 'football__stickers-wrapper'

        pack.stickers[0].insertAdjacentElement('beforebegin', container)
        container.appendChild(wrapper)

        pack.container = container
        pack.wrapper = wrapper

        pack.stickers.forEach(sticker => {
          sticker.insertAdjacentHTML('afterbegin', '<div class="placeholder"></div>')
          pack.wrapper.appendChild(sticker)
        })
      })
    },

    addCredits() {
      this.packs.forEach(pack => {
        let credits = []
        pack.stickers.forEach(sticker => {
          const credit = sticker.querySelector('.figcaption__credit')
          if (credit) {
            credits.push(credit.innerHTML)
          } else {
            credits.push('No credit')
          }
        })
        const groupCredit = `Photos credit: ${credits.join(', ')}`

        pack.container.insertAdjacentHTML('beforeend', `<figcaption class="football__stickers-credit"><span class="figcaption__credit">${groupCredit}</span></figcaption>`)
      })
    },

    initPackStacks() {
      this.stacks = true

      // Effect adapted from https://codyhouse.co/tutorials/how-stacking-cards
      this.packs.forEach(pack => {
        if (pack.stickers.length > 1) {
          pack.numStacked = 0
          pack.animInstances = []

          pack.wrapper.classList.add('stack')

          pack.stickers.forEach((sticker, index) => {
            const stickerMarginY = parseInt(window.getComputedStyle(sticker).getPropertyValue('margin-top'))
            const spacing = Math.min(index, 2) * stickerMarginY

            sticker.style.transform = `translateY(${spacing}px)`
            sticker.classList.add('sticky')

            this.createAnimateInstance(pack, sticker, index, spacing)

            if (index === pack.stickers.length - 1) {
              pack.wrapper.style.paddingBottom = `${spacing * 2}px`
            }
          })

          pack.scrollCB = () => {
            if (pack.animInstances.length > 0) {
              pack.animInstances.forEach(instance => instance())
            }
          }

          pack.packWatch = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                window.addEventListener('scroll', pack.scrollCB, {passive: true})
              } else {
                window.removeEventListener('scroll', pack.scrollCB, {passive: true})
              }
            })
          })

          pack.packWatch.observe(pack.wrapper)
        }
      })
    },

    createAnimateInstance(pack, sticker, index, spacing) {
      let stickerEntered = false
      const stackThreshold = 4

      const shrink = () => {
        const top = sticker.getBoundingClientRect().top
        const stickerTop = sticker.offsetTop
        const stickerHeight = sticker.offsetHeight
        const stickerMarginY = parseInt(window.getComputedStyle(sticker).getPropertyValue('margin-top'))
        const scrolling = stickerTop - top - (index * (stickerHeight + stickerMarginY))

        if (scrolling > 0 && pack.numStacked < stackThreshold) {
          sticker.style.transform = `translateY(${spacing}px) scale(${(stickerHeight - (scrolling * 0.05)) / stickerHeight}))`
        }
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!stickerEntered) {
              stickerEntered = true
            }
            pack.numStacked += 1
            pack.animInstances.push(shrink)
          } else {
            if (stickerEntered) {
              pack.numStacked -= 1
            }
            if (pack.numStacked < pack.animInstances.length) {
              pack.animInstances.pop()
            }
          }
        })
      });

      observer.observe(sticker)
    },

    destroyPackStacks() {
      this.stacks = false

      this.packs.forEach(pack => {
        if (pack.stickers.length > 1) {
          pack.numStacked = 0
          pack.animInstances = []

          pack.wrapper.classList.remove('stack')
          pack.wrapper.style.paddingBottom = ''

          pack.stickers.forEach(sticker => {
            sticker.style.transform = ''
            sticker.classList.remove('sticky')
          })

          pack.packWatch.unobserve(pack.wrapper)
          window.removeEventListener('scroll', pack.scrollCB, {passive: true})
        }
      })

    },

    checkBreakpoint() {
      if (this.stacks && !r.isMobile()) {
        this.destroyPackStacks()
      } else if (!this.stacks && r.isMobile() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.initPackStacks()
      }
    }
  }

  FootballStickers.init()
}())
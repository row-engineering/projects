(function() {
  const Stickers = {
    init() {
      const stickers = document.querySelectorAll('.image--float')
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
      const observer = new IntersectionObserver((entries) => popin(entries), { threshold: 1, rootMargin: '-200px 0px' })
      stickers.forEach((s) => observer.observe(s))
    }
  }

  Stickers.init()
}())
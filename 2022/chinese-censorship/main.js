/**
 *
 * TO DO
 *  - switch out images for SVGs (including header img)
 *  - animate cross-outs
 *
 */

(function() {
  const Censorship = {
    init() {
      this.groupContent()
      this.listStyles()

      if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
      }
    },

    groupContent() {
      this.postContent = document.querySelector('.post-content')
      if (this.postContent) {

        const firstGraf = this.postContent.querySelector('p.has-drop-cap')
        if (firstGraf) {
          let nextEl

          // LEAD-UP
          const leadup = document.createElement('div')
          leadup.className = 'cc__leadup'

          nextEl = this.postContent.firstElementChild
          while (nextEl && nextEl !== firstGraf) {
            nextEl = this.addToGroup(nextEl, leadup)
          }

          // HEADER
          const headerImg = document.createElement('figure')
          headerImg.className = 'cc__header unloaded'
          headerImg.innerHTML = `
            <div class="image__container">
              <div class="image__wrapper">
                <img data-src="/wp-content/projects/2022/chinese-censorship/assets/header.png" alt="article headline: How to beat the censors and say what you want on Chinese social media">
              </div>
            </div>
          `

          // INTRO
          const intro = document.createElement('div')
          intro.className = 'cc__intro'
          this.groupTilSeparator(intro)

          // LIST
          const list = document.createElement('div')
          list.className = 'cc__list'
          this.groupTilSeparator(list)

          // OUTRO
          const outro = document.createElement('div')
          outro.className = 'cc__outro'

          nextEl = this.postContent.firstElementChild
          while (nextEl) {
            nextEl = this.addToGroup(nextEl, outro)
          }

          this.postContent.appendChild(leadup)
          this.postContent.appendChild(headerImg)
          this.postContent.appendChild(intro)
          this.postContent.appendChild(list)
          this.postContent.appendChild(outro)
        }
      }
    },

    groupTilSeparator(container) {
      let el = this.postContent.firstElementChild
      while (el && el.tagName.toLowerCase() !== 'hr' && !el.classList.contains('chapter_break')) {
        el = this.addToGroup(el, container)
      }
      el.parentElement.removeChild(el)
    },

    addToGroup(el, container) {
      // save the next sibling before we move the element into its new container
      const nextEl = el.nextElementSibling
      container.appendChild(el)
      return nextEl
    },

    listStyles() {
      const list = document.querySelector('.cc__list')
      if (list) {
        Array.from(list.children).forEach(item => {
          const parts = item.innerText.split('\n')
          if (item.tagName.toLowerCase() === 'p' || parts.length === 3) {
            let [subject, euphemism, explanation] = parts
            subject = `${subject.replace(': ', ' ')}...`
            euphemism = `...${euphemism.replace(': ', ' ')}`
            item.innerHTML = `
              <span class="cc__list-item__subject">${subject}</span>
              <span class="cc__list-item__euphemism">${euphemism}</span>
              <span class="cc__list-item__explanation">${explanation}</span>
            `
            item.className = 'cc__list-item'
          } else {
            item.parentElement.removeChild(item)
          }
        })
      }
    }
  }

  Censorship.init()
}())
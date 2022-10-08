/**
 *
 * TO DO
 *  - switch out images for SVGs (including header img)
 *  - make the SVG header accessible/SEO-friendly
 *
 */

import textGraphics from './data'
import svgs from './svgs'

(function() {
  const Censorship = {
    init() {
      this.groupContent()
      this.introGraphics()
      this.styleList()

      if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
      }

      this.addAnimationListeners()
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
            <div class="cc__header-wrapper">
              ${svgs.header.mobile}
              ${svgs.header.desktop}
            </div>
          `

          // INTRO
          const intro = document.createElement('div')
          intro.className = 'cc__intro'
          this.groupTilSeparator(intro)

          // INTERSTITIAL
          const interstitial = document.createElement('div')
          interstitial.className = 'cc__interstitial'
          this.groupTilSeparator(interstitial)

          // INTRO (CONTD)
          const introContd = document.createElement('div')
          introContd.className = 'cc__intro'
          this.groupTilSeparator(introContd)

          // LIST
          const list = document.createElement('div')
          list.className = 'cc__list'

          nextEl = this.postContent.firstElementChild
          while (nextEl) {
            nextEl = this.addToGroup(nextEl, list)
          }

          this.postContent.appendChild(leadup)
          this.postContent.appendChild(headerImg)
          this.postContent.appendChild(intro)
          this.postContent.appendChild(interstitial)
          this.postContent.appendChild(introContd)
          this.postContent.appendChild(list)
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

    introGraphics() {
      const graphics = document.querySelectorAll('figure[class*=text-]')
      graphics.forEach(graphic => {
        const id = graphic.className.match(/text-[\w-]+/)[0].replace('text-', '')
        if (textGraphics[id]) {
          const optClasses = `${textGraphics[id].animate ? 'animate' : ''} ${textGraphics[id].arrows ? 'arrows' : ''}`
          graphic.className = `cc__graphic cc-graphic text-${id} ${optClasses}`
          graphic.innerHTML = textGraphics[id].html

          const stylesheet = document.createElement('style')
          stylesheet.innerHTML = textGraphics[id].style
          document.head.appendChild(stylesheet)
        }
      })
    },

    styleList() {
      const list = document.querySelector('.cc__list')
      if (list) {
        Array.from(list.children).forEach(item => {
          const parts = item.innerText.split('\n')
          if (item.tagName.toLowerCase() === 'p' && parts.length >= 3) {
            const subject = `${parts[0].replace(': ', ' ')}...`
            const euphemism = `...${parts[1].replace(': ', ' ')}`

            let explanation = ''
            if (parts.length === 3) {
              // if there's only one paragraph in the explanation, add it
              explanation = `<span class="cc__list-item__explanation">${parts[2]}</span>`
            // otherwise...
            } else if (parts.length > 3) {
              // check if there's a graphic
              const graphicClass = item.className.match(/text-[\w-]+/)
              const graphicId = graphicClass ? graphicClass[0].replace('text-', '') : ''
              if (textGraphics[graphicId]) {
                // if there's a graphic, insert it after the 1st paragraph                
                explanation = `
                  <span class="cc__list-item__explanation">${parts[2]}</span>
                  <span class="cc__list-item__graphic cc-graphic ${graphicClass}">${textGraphics[graphicId].html}</span>
                  <span class="cc__list-item__explanation">${parts[3]}</span>
                `
                // and add any remaining paragraphs
                if (parts.length > 4) {
                  explanation += `<span class="cc__list-item__explanation">${parts.slice(4).join('</span><span class="cc__list-item__explanation">')}</span>`
                }
                // and don't forget the graphic styling
                const stylesheet = document.createElement('style')
                stylesheet.innerHTML = textGraphics[graphicId].style
                document.head.appendChild(stylesheet)
              } else {
                // if there's no graphic, just add the paragraphs
                explanation = `<span class="cc__list-item__explanation">${parts.slice(2).join('</span><span class="cc__list-item__explanation">')}</span>`
              }
            }

            item.innerHTML = `
              <span class="cc__list-item__subject">${subject}</span>
              <span class="cc__list-item__euphemism">${euphemism}</span>
              ${explanation}
            `
            item.className = `cc__list-item ${item.className}`
          } else {
            item.parentElement.removeChild(item)
          }
        })
      }
    },

    addAnimationListeners() {
      const observer = new IntersectionObserver((entries) => {
        const entry = entries[0]
        if (entry.intersectionRatio === 0) {
          return false
        } else {
          const el = entry.target
          el.classList.add('animating')
          observer.unobserve(el)
        }
      }, { threshold: 1, rootMargin: '0px 50%' })

      const firstInteractionCB = () => {
        // header SVG highlight
        const headerSVGs = document.querySelectorAll('.cc__header svg')
        if (headerSVGs) {
          headerSVGs.forEach(svg => {
            r.inFullView(svg) ? svg.classList.add('animating') : observer.observe(svg)
          })
        }

        // text graphics animation
        const animatingGraphics = document.querySelectorAll('.cc__graphic.animate')
        if (animatingGraphics) {
          animatingGraphics.forEach(el => {
            r.inFullView(el) ? el.classList.add('animating') : observer.observe(el)
          })
        }

        window.removeEventListener('scroll', firstInteractionCB)
      }

      window.addEventListener('scroll', firstInteractionCB)
    }
  }

  Censorship.init()
}())
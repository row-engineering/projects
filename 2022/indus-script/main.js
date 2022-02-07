import shuffle from '../../shared/utils/shuffle'

(function() {
  const IndusScript = {
    run() {
      this.chapterBreakImgs = shuffle([
        {
          400: 'https://restofworld.org/wp-content/uploads/2022/02/breaks2-400x58.png',
          600: 'https://restofworld.org/wp-content/uploads/2022/02/breaks2-600x86.png'
        },
        {
          400: 'https://restofworld.org/wp-content/uploads/2022/02/breaks3-400x58.png',
          600: 'https://restofworld.org/wp-content/uploads/2022/02/breaks3-600x86.png'
        },
        {
          400: 'https://restofworld.org/wp-content/uploads/2022/02/breaks4-400x58.png',
          600: 'https://restofworld.org/wp-content/uploads/2022/02/breaks4-600x86.png'
        },
        {
          400: 'https://restofworld.org/wp-content/uploads/2022/02/breaks5-400x58.png',
          600: 'https://restofworld.org/wp-content/uploads/2022/02/breaks5-600x86.png'
        },
        {
          400: 'https://restofworld.org/wp-content/uploads/2022/02/Break3-400x58.png',
          600: 'https://restofworld.org/wp-content/uploads/2022/02/Break3-600x86.png'
        },
      ])
      this.chapterBreaks = document.getElementsByClassName('chapter_break')
      this.endmark = document.getElementsByClassName('endmark__background')

      this.runAfterArticleJS()
    },

    runAfterArticleJS() {
      let replacedCBs = false
      let replacedEndmark = false

      if (this.chapterBreaks.length) {
        this.replaceChapterBreaks()
        replacedCBs = true
      }

      if (this.endmark.length) {
        this.replaceEndmark()
        replacedEndmark = true
      }

      if (!replacedCBs || !replacedEndmark) {
        let count = 0
        const interval = setInterval(() => {
          count++

          if (!replacedCBs && this.chapterBreaks.length) {
            this.replaceChapterBreaks()
            replacedCBs = true
          }
          if (!replacedEndmark && this.endmark.length) {
            this.replaceEndmark()
            replacedEndmark = true
          }

          if ((replacedCBs && replacedEndmark) || count >= 10) {
            clearInterval(interval)
          }
        }, 100)
      }
    },

    replaceChapterBreaks() {
      Array.from(this.chapterBreaks).forEach((cb, i) => {
        const image  = this.chapterBreakImgs[i % this.chapterBreakImgs.length]
        const srcset = Object.keys(image).map(w => `${image[w]} ${w}w`).join(', ')
        cb.innerHTML = `<img srcset="${srcset}" src="${srcset.split(' ')[0]}" sizes="280px">`
      })
    },

    replaceEndmark() {
      const imgSrc = Object.values(this.chapterBreakImgs[0])[0]
      this.endmark[0].innerHTML = `<img src="${imgSrc}">`
    }
  }

  if (document.readyState !== 'loading') {
    IndusScript.run()
  } else {
    window.addEventListener('DOMContentLoaded', function() {
      IndusScript.run()
    })
  }
}())
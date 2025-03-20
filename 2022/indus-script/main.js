// https://restofworld.org/2022/indus-translation-ai-code-script/

import shuffle from '../../shared/utils/shuffle'

(function() {
  const IndusScript = {
    run() {
      this.chapterBreakImgs = shuffle([
        {
          400: 'https://fastly.restofworld.org/uploads/2022/02/breaks2.png?width=200&dpr=2',
          600: 'https://fastly.restofworld.org/uploads/2022/02/breaks2.png?width=300&dpr=2'
        },
        {
          400: 'https://fastly.restofworld.org/uploads/2022/02/breaks3.png?width=200&dpr=2',
          600: 'https://fastly.restofworld.org/uploads/2022/02/breaks3.png?width=300&dpr=2'
        },
        {
          400: 'https://fastly.restofworld.org/uploads/2022/02/breaks4.png?width=200&dpr=2',
          600: 'https://fastly.restofworld.org/uploads/2022/02/breaks4.png?width=300&dpr=2'
        },
        {
          400: 'https://fastly.restofworld.org/uploads/2022/02/breaks5.png?width=200&dpr=2',
          600: 'https://fastly.restofworld.org/uploads/2022/02/breaks5.png?width=300&dpr=2'
        },
        {
          400: 'https://fastly.restofworld.org/uploads/2022/02/Break3.png?width=200&dpr=2',
          600: 'https://fastly.restofworld.org/uploads/2022/02/Break3.png?width=300&dpr=2'
        },
      ])
      this.chapterBreaks = document.getElementsByClassName('chapter_break')

      this.runAfterArticleJS()
    },

    runAfterArticleJS() {
      if (this.chapterBreaks.length) {
        this.replaceChapterBreaks()
      } else {
        let count = 0
        const interval = setInterval(() => {
          if (this.chapterBreaks.length) {
            clearInterval(interval)
            this.replaceChapterBreaks()
          } else {
            count++
            if (count >= 10) {
              clearInterval(interval)
            }
          }
        }, 100)
      }
    },

    replaceChapterBreaks() {
      Array.from(this.chapterBreaks).forEach((cb, i) => {
        const image  = this.chapterBreakImgs[i % this.chapterBreakImgs.length]
        const srcset = Object.keys(image).map(w => `${image[w]} ${w}w`).join(', ')
        cb.innerHTML = `<img srcset="${srcset}" src="${srcset.split(' ')[0]}" sizes="280px" loading="lazy">`
      })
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
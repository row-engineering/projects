(function () {
  const NewsletterQuiz = {
    init() {
      this.getUrlVars()
      this.insertResult()
    },

    getUrlVars() {
      let vars = {}
      const p = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, k, v) {
        vars[k] = v.split('#')[0]
      })

      this.result = vars['sotd-quiz']
    },

    insertResult() {
      let resultContainer = document.createElement('div')
      resultContainer.className = 'quiz-result'
      let result = document.createElement('h2')

      if (this.result === undefined) {
        resultContainer.className = 'quiz-result blank'
        result = document.createElement('p')
        result.innerHTML = '<strong>You’ve reached the answer for this week!</strong> Every week we publish a quiz as part of our Global Newsletter. You can <a href="https://restofworld.org/newsletters/world/">subscribe here</a> to take future ones.'
      } else if (this.result === 'c') {
        result.innerText = '👏 You’re correct!'
        this.insertEmoji()
      } else {
        result.innerText = 'You’re incorrect!'
        this.insertEmoji()
      }

      document.querySelector('.page-content').insertAdjacentElement('afterbegin', resultContainer)
      resultContainer.insertAdjacentElement('afterbegin', result)
    },

    insertEmoji() {
      const emojiContainer = document.createElement('div')
      emojiContainer.className = 'emoji animate clap'
      emojiContainer.innerHTML = `	
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
 `
      let article = document.querySelector('article')
      article.insertAdjacentElement('beforeend', emojiContainer)
    }
  }
  NewsletterQuiz.init()
}())
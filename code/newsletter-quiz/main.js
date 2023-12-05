(function () {
  const NewsletterQuiz = {
    init() {
      this.setNewsletterImage()
      this.getUrlVars()
      this.insertResult()
    },

    setNewsletterImage() {
      let articleFeature = document.querySelector('.quiz__image')
      let newsletterReplacementImage = document.querySelector('figure.image:not(.quiz__image)')

      if (newsletterReplacementImage) {
        articleFeature.parentNode.insertBefore(newsletterReplacementImage, articleFeature);
        articleFeature.remove();
        newsletterReplacementImage.classList.add('quiz__image')
        newsletterReplacementImage.style.opacity = '1'
      } else {
        articleFeature.style.opacity = '1'
      }
    },

    getUrlVars() {
      let vars = {}
      const p = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, k, v) {
        vars[k] = v.split('#')[0]
      })
      this.result = vars['answer']
    },

    insertResult() {
      let resultContainer = document.createElement('div')
      resultContainer.className = 'quiz-result'
      let result = document.createElement('h2')

      if (this.result === undefined) {
        document.body.classList.add('generic-result')
        resultContainer.className = 'quiz-result blank'
        result = document.createElement('p')
        result.innerHTML = 'You’ve reached the answer for this week! Every week, we publish a quiz as part of our Global Newsletter. You can <a href="https://restofworld.org/newsletters/world/">subscribe here</a> for the next one.'
      } else if (this.result === 'c') {
        let correctAnswers = [
            '👏 You are so right.<br>Go you.', 
            // '🎉 Nice! Or as they say in China, “做得好!”', 
            '🎉 Nice! “做得好!”', 
            '🎈 Success! Great job.',
            '🎈 Correct! Well done!'
        ]
        let emoji = ['clap', 'confetti', 'balloon']
        let idx = Math.floor(Math.random() * 3)
        result.innerHTML = correctAnswers[idx]
        this.insertEmoji(emoji[idx])
      } else {
        let incorrectAnswers = [
            '🧐 Nope, sorry!<br>Wrong answer.', 
            '🙃 Nope, sorry!<br>Try again next week.', 
            '🙀 So very close!<br>Next time.'
        ]
        let emoji = ['monocle', 'upsidedown', 'cat']
        let idx = Math.floor(Math.random() * 3)
        result.innerHTML = incorrectAnswers[idx]
        this.insertEmoji(emoji[idx])
      }

      document.querySelector('.page-content').insertAdjacentElement('afterbegin', resultContainer)
      resultContainer.insertAdjacentElement('afterbegin', result)
    },

    insertEmoji(emoji) {
      this.emojiContainer = document.createElement('div')
      this.emojiContainer.className = `emoji animate ${emoji}`
      this.emojiContainer.innerHTML = `	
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
      article.insertAdjacentElement('beforeend', this.emojiContainer)
      let that = this

      document.querySelector('main').addEventListener('click', function(e){
        if (!e.target.matches('a') && !e.target.matches('p') && !e.target.matches('span') && !e.target.matches('img') && !e.target.classList.contains('newsletter_quiz_article') && !e.target.classList.contains('page-heading__title') && !e.target.classList.contains('quiz__headline') && !e.target.classList.contains('quiz__rubric') && !e.target.classList.contains('.quiz__dek') && !e.target.classList.contains('quiz__author') && !e.target.classList.contains('figcaption')) {
          article.classList.add('clicked')
          const clonedElement = that.emojiContainer.cloneNode(true);
          that.emojiContainer.parentNode.replaceChild(clonedElement, that.emojiContainer); 
          that.emojiContainer = clonedElement  
        }
      })
    }
  }
  NewsletterQuiz.init()
}())
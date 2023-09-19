(function () {
  const NewsletterQuiz = {
    init() {
      this.setNewsletterImage()
      this.getUrlVars()
      this.insertResult()
    },

    setNewsletterImage() {
      let articleFeature = document.querySelector('.quiz__image')
      let quizImage = articleFeature.querySelector('img')
      let quizImageFigcaption = articleFeature.querySelector('.figcaption__credit')
      let newsletterReplacementImage = document.querySelector('figure.image:not(.quiz__image) img')
      let newsletterReplacementImageFigcaption = document.querySelector('figure.image:not(.quiz__image) .figcaption__credit')
      
      if ( newsletterReplacementImage ) {
        quizImage.parentNode.insertBefore(newsletterReplacementImage, quizImage);
        quizImage.remove();
        quizImageFigcaption.textContent = newsletterReplacementImageFigcaption.textContent;
        newsletterReplacementImageFigcaption.remove();
      }
      articleFeature.style.opacity = '1'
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
        let correctAnswers = ['👏You are so right.<br>Go you.', '🎉Nice! Or as they say in China, “做得好!”', '🎈Success! Great job.']
        let emoji = ['clap', 'confetti', 'balloon']
        let idx = Math.floor(Math.random() * 3)
        result.innerHTML = correctAnswers[idx]
        this.insertEmoji(emoji[idx])
      } else {
        let incorrectAnswers = ['🧐 Nope, sorry!<br>Wrong answer.', '🫠 Nope, sorry!<br>Try again next week.', '🙀 So very close!<br>You’ll get it next round.']
        let emoji = ['monocle', 'melt', 'cat']
        let idx = Math.floor(Math.random() * 3)
        result.innerHTML = incorrectAnswers[idx]
        this.insertEmoji(emoji[idx])
      }

      document.querySelector('.page-content').insertAdjacentElement('afterbegin', resultContainer)
      resultContainer.insertAdjacentElement('afterbegin', result)
    },

    insertEmoji(emoji) {
      const emojiContainer = document.createElement('div')
      emojiContainer.className = `emoji animate ${emoji}`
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
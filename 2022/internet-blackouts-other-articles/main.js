// https://restofworld.org/2022/blackouts-myanmar-atrocities/

(function () {
  window.BlackoutsArticle = {
    init() {
      document.body.classList.add('blackouts')
      document.body.classList.add('dark-mode')
      this.recircObserver()
      this.createStepThrough()
    },

    recircObserver() {
      // TO DO: If/when this is formalized within the CMS, incorporate this within reading header logic
      if (r.isDesktop()) {
        const recirc = document.querySelector('.footer-recirc')
        if (recirc) {
          const self = this
          // hide the desktop sharing icons when recirc comes into view
          const setRecircClass = function () {
            const recircInView = recirc.getBoundingClientRect().top <= window.innerHeight
            if (recircInView) {
              document.body.classList.add('recirc-in-view')
            } else {
              document.body.classList.remove('recirc-in-view')
            }
          }
          window.addEventListener('throttledscroll', setRecircClass)
        }
      }
    },

    createStepThrough() {
      const list = document.querySelector('h3 + p + ol')
      if (list) {
        let instructionsHTML = document.createElement('div')
        instructionsHTML.classList.add('blackouts__aside', 'blackouts__aside--stepthrough')
        const listItems = list.querySelectorAll('li')
        const description = list.previousElementSibling
        const title = description.previousElementSibling
        list.parentElement.removeChild(title)
        list.parentElement.removeChild(description)

        let innerHTML = `
          <div class="aside__wrapper">
            <div class="step_container aside__item title_box">
              <h3>${title.innerText}</h3>
              <p>${description.innerText}</p>
            </div>
        `
        for (let i = 0; i < listItems.length; i++) {
          innerHTML += `
              <div class="step_container aside__item">
                <span>${i + 1}</span>
                <p>${listItems[i].innerText}</p>
              </div>
            `
        }
        innerHTML += '</div>'

        instructionsHTML.innerHTML = innerHTML
        list.parentElement.replaceChild(instructionsHTML, list)
      }
    }
  }

  BlackoutsArticle.init()
}())
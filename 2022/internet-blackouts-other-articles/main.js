(function () {

  window.BlackoutsArticle = {
    init() {
      document.body.classList.add('blackouts'),
        this.addSeriesExplainer()
      this.recircObserver()
      this.createStepThrough()
    },

    addSeriesExplainer() {
      const seriesExplainer = `
				<div class="blackouts__explainer">
					<div class="blackouts__explainer-wrapper">
						<a href="/2022/blackouts/">
							<svg class="blackouts__explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L13 13L25 1" stroke="var(--bright)" stroke-width="2"></path></svg>
							<h3>
								<span>Internet Blackouts</span>
								Based on interviews with more than 70 experts, this project looks at how governments and companies are undermining the freedom and stability of the internet.
							</h3>
						</a>
					</div>
				</div>
			`

      const postSubheader = document.querySelector('.post-subheader')
      if (postSubheader) {
        postSubheader.insertAdjacentHTML('beforeend', seriesExplainer)
      }

      const readingHeader = document.querySelector('.reading-header')
      if (readingHeader) {
        readingHeader.insertAdjacentHTML('beforeend', seriesExplainer)
      }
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
              window.setTimeout(self.onPause.bind(self), 150)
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
import data from './data'

(function () {
  window.AddGlossary = {
    init() {
      this.createGlossary()
    },

    createGlossary() {
      let cardHTML = '<div class="aside aside--glossary"><div class="aside__wrapper">'
      data.glossary.forEach(card => {
        cardHTML += `
          <div class="card_container aside__item">
            <div class="card">
              <div class="front">
                <h3>${card.term}</h3>
                <p>${card.definition}</p>
              </div>
            </div>
          </div>
        `
      })
      cardHTML += '</div></div>'

      const insertionPt = document.querySelector('.post-content p:nth-last-of-type(8)')
      if (insertionPt) {
        insertionPt.insertAdjacentHTML('afterend', cardHTML)
      }
    }
  }

  AddGlossary.init()
}())
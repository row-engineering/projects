// https://restofworld.org/2022/the-return-of-austin-li/

(function() {
  const GlossaryImages = {
    init() {
      window.addEventListener('scroll', () => this.insertImages(), { once: true })
    },

    insertImages() {
      if (window.glossaryimages) {
        const glossary = document.querySelector('.glossary')
        if (glossary) {
          const stylesheet = document.createElement('style')

          const people = glossary.querySelectorAll('dt')
          people.forEach((person, i) => {
            const imgURLRegex = `\\/uploads\\/[\\d]{4}\\/[\\d]{2}\\/[\\w\\-_]+\\.(jpg|jpeg|png|webp)`
            if (window.glossaryimages[i] && glossaryimages[i].match(imgURLRegex)) {
              person.classList.add('glossaryimage')
              stylesheet.innerHTML += `.glossary .glossary__item:nth-child(${i + 1}) dt::before { background-image: url(${_row.fastlyCDN}${window.glossaryimages[i]}); }`
            }
          })
          
          document.head.appendChild(stylesheet)
        }
      }
    }
  }

  GlossaryImages.init()
}())
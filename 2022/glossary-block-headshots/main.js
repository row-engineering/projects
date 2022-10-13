(function() {
  const GlossaryHeadshots = {
    init() {
      window.addEventListener('scroll', () => this.insertHeadshots(), { once: true })
    },

    insertHeadshots() {
      if (window.headshots) {
        const glossary = document.querySelector('.glossary')
        if (glossary) {
          const stylesheet = document.createElement('style')

          const people = glossary.querySelectorAll('dt')
          people.forEach((person, i) => {
            const imgURLRegex = /^https:\/\/(restofworld.org|149346090.v2.pressablecdn.com)\/wp-content\/uploads\/[\d]{4}\/[\d]{2}\/[\w\-_]+\.(jpg|jpeg|png)$/
            if (window.headshots[i] && headshots[i].match(imgURLRegex)) {
              person.classList.add('headshot')
              stylesheet.innerHTML += `.glossary .glossary__item:nth-child(${i + 1}) dt::before { background-image: url(${window.headshots[i]}); }`
            }
          })
          
          document.head.appendChild(stylesheet)
        }
      }
    }
  }

  GlossaryHeadshots.init()
}())
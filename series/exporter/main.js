// https://restofworld.org/series/exporter-newsletter/

(function() {

  const ExporterNewsletter = {
    init() {
      this.modifyCallout()

      if (r.places) {
				this.insertNewsletterPromo()
			} else {
				window.addEventListener('insertedPlaces', () => this.insertNewsletterPromo())
			}
    },

    modifyCallout() {
      let callout = document.querySelector('.series-callout')
      callout.classList.add('exporter-callout')

      let calloutText = callout.querySelector('h3').childNodes[2]
      let calloutLink = callout.querySelector('a').getAttribute('href')
      callout.innerHTML = '<p>' + calloutText.textContent + `<a href="${calloutLink}">SIGN UP HERE</a>` + `<span><a href="${calloutLink}">></a></span>` + '</p>'
    },

    insertNewsletterPromo() {
			this.container = document.querySelector('.placement[data-position="1"]')
      let markup = `
      <div class="inline-newsletter inline-newsletter--exporter inline-newsletter--exporter-series">
        <p>Sign up to our weekly newsletter featuring the latest on U.S. tech giants and their impact outside the West.</p>
          <div class="inline-newsletter__form">
            <form data-newsletter-id="exporter" class="newsletter-form form form--short form--bright" action="https://gmail.us20.list-manage.com/subscribe/post?u=c76200c89df50977d8e39d720&amp;id=b91e039431" method="post" data-location="Article Sticky Bar">
              <div class="newsletter-form__field form__field form__field--email">
                <label for="email-sticky">Email</label>
                <input id="email-sticky" name="email-sticky" type="email" autocomplete="email" required="" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='white'">
                <span class="form__field__error"></span>
              </div>
              <div class="newsletter-form__submit form__submit">
                <input class="form__submit__btn" type="submit" value="Subscribe">
                <input name="b_c76200c89df50977d8e39d720_b91e039431" tabindex="-1" value="" aria-hidden="true" type="hidden">
              </div>
              <div class="newsletter-form__submit__success form__submit__success"></div>
            </form>
          </div>
      </div>`

      this.container.insertAdjacentHTML('beforeend', markup)
      this.container.style.display = 'block'
      this.initNewsletterForm()

      let that = this
      // if most popular is inserted after 
      window.addEventListener('insertedMostPopular', () => {
        that.container.insertAdjacentHTML('beforeend', markup)
        that.container.style.display = 'block'
        that.initNewsletterForm() 
        document.querySelector('#most-popular').remove()
        that.container.classList.remove('clear-max-width')
      })
    },

    initNewsletterForm() {
      const form = document.querySelector('.inline-newsletter--exporter-series .inline-newsletter__form .newsletter-form')
      new NewsletterSignup(form)
    }
  }

  ExporterNewsletter.init()
}())
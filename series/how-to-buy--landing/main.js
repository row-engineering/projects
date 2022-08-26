(function() {

	const H2BLanding = {
		init() {
			this.reorganizeMarkup()
      this.setGridRowHeight()
      //this.addNewsletterSignup()

      window.addEventListener('debouncedresize', this.setGridRowHeight)
		},

		reorganizeMarkup() {
			const articles = document.querySelectorAll('.archive-content .article')
			articles.forEach(article => {
				const img  = article.querySelector('.article-image')
        const hed  = article.querySelector('.article-info__title')

        if (hed && img) {
          img.insertAdjacentElement('afterend', hed)
        }
			})
		},

    setGridRowHeight() {
      const articlesGrid = document.querySelector('.articles')
      articlesGrid.style.gridAutoRows = ''

      if (innerWidth >= 768) {
        const gridItems = articlesGrid.querySelectorAll('.article')
        let height = 100
        gridItems.forEach(i => { if (i.clientHeight > height) height = i.clientHeight })
        articlesGrid.style.gridAutoRows = `minmax(0, ${height + 10}px)`
      }
    },
   
     /* addNewsletterSignup() {
      const html = `
      <div class="h2b__newsletter">
        <div class="h2b__newsletter-header meta">Curious for more?</div>
        <div class="h2b__newsletter-subheader"><em>How to buy</em> is an ongoing series. Get an email when the next story is published.</div>
        <form class="h2b__newsletter-form newsletter-form form form--short form--bright form--flex" data-newsletter-id="how-to-buy" data-action="H2B Email alert signup" method="post" data-location="H2B Series">
          <div class="h2b__newsletter-form__field form__field form__field--email">
            <label for="email">Email</label>
            <input id="email" name="email" type="text" required onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--white, white)'">
		        <span class="form__field__error"></span>
          </div>
          <div class="h2b__newsletter-form__submit newsletter-form__submit form__submit">
            <input class="form__submit__btn" type="submit" value="Sign Up">
            <input name="b_c76200c89df50977d8e39d720_0480e6c86f" tabindex="-1" value="" aria-hidden="true" type="hidden">
            <div class="h2b__newsletter-form__feedback form__submit__success"></div>
          </div>
        </form>
        <div class="h2b__newsletter-ps">Your e-mail will only be used for this purpose. We will not subscribe you to any other newsletter.</div>
      </div>
      `
      const articles = document.querySelector('.articles')
      articles.insertAdjacentHTML('afterend', html)

      this.initNewsletterSignup()
    },

    initNewsletterSignup() {
      const newsletterForm = document.querySelector('.h2b__newsletter-form')
      if (window.NewsletterSignup) {
        new NewsletterSignup(newsletterForm)
      } else {
        let attempts = 0
        const interval = setInterval(() => {
          if (window.NewsletterSignup) {
            new NewsletterSignup(newsletterForm)
          } else {
            attempts++
          }
          if (window.NewsletterSignup || attempts > 5) {
            clearInterval(interval)
          }
        }, 300)
      }
    }, */
	}

	H2BLanding.init()
}())
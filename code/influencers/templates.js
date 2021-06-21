window.Templates = {}

/********************************* LANDING PAGE *********************************/

Templates.landingPage = `
  <article class="landing mti">
    <header class="landing-header">
      <h1 class="landing-header__headline"><% this.hed %></h1>
      <div class="landing-header__byline"><% this.byline %></div>
      <div class="landing-header__dek"><% this.dek %></div>
    </header>
    <section class="landing-index">
      <%= for (var i = 0, l = this.influencers.length; i < l; i++) { %>
        <% template(Templates.influencerIndex, this.influencers[i]) %>
      <%= } %>
    </section>
    <footer class="landing-footer">
      <div class="landing-footer__more">
        <div class="landing-footer__more-mti">
          <% template(Templates.metaHeader, {text: 'See More'}) %>
          <%= for (var i = 0, l = this.mtiRecirc.length; i < l; i++) { %>
            <a class="meta" href="<% this.mtiRecirc[i].link %>?utm-source=mti-mtiRecirc"><% this.mtiRecirc[i].text %></a>
          <%= } %>
        </div>
        <% template(Templates.socialShare, this.socialBtns) %>
      </div>
      <div class="landing-footer__newsletter">
        <% template(Templates.metaHeader, {text: 'Get the Newsletter'}) %>
        <form class="landing-footer__newsletter-form newsletter-form form form--short" data-location="MTI">
          <div class="landing-footer__newsletter-form__field form__field form__field--name">
            <label for="name">Name</label>
            <input id="name" name="name" type="text" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--body, white)'">
          </div>
          <div class="landing-footer__newsletter-form__field form__field form__field--email">
            <label for="email">Email</label>
            <input id="email" name="email" type="text" required onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--body, white)'">
		        <span class="form__field__error"></span>
          </div>
          <div class="landing-footer__newsletter-form__submit newsletter-form__submit form__submit">
            <input class="form__submit__btn mti-btn" type="submit" value="Sign Up">
            <input name="b_c76200c89df50977d8e39d720_b91e039431" tabindex="-1" value="" aria-hidden="true" type="hidden">
            <div class="landing-footer__newsletter-form__feedback form__submit__success"></div>
          </div>
        </form>
      </div>
    </footer>
    <div class="emoji animate <% this.emojiClass %>">
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
    </div>
  </article>
`

Templates.influencerIndex = `
  <button class="landing-index__item" data-id="<% this.websafeHandle %>" aria-label="Read our Q&A with <% this.handle %>">
    <figure class="landing-index__item__img-container image unloaded preload">
      <div class="landing-index__item__img image__container">
        <div class="image__wrapper">
          <img
            src="<% this['profile-image-preload'] %>"
            data-src="<% this['profile-image'] %>"
            alt="<% this.handle %>"
          />
        </div>
      </div>
    </figure>
    <div class="landing-index__item__text">
      <%= var location = this.country ? this.country : this.city; %>
      <span class="landing-index__item__country mono"><span><% location %></span></span>
      <h3 class="landing-index__item__handle"><span><% this.handle %></span></h3>
    </div>
  </button>
`

/********************************* INFLUENCER PAGE *********************************/

Templates.influencerPage = `
  <article class="influencer mti">
    <button class="influencer__landing-link" aria-label="Return to the 'Meet the influencers' index">
      <span class="influencer__landing-link--mobile">&#8592;</span>
      <span class="influencer__landing-link--desktop">Meet the influencers</span>
    </button>
    <div class="influencer-nav__wrapper">
      <nav class="influencer-nav">
        <ul class="influencer-nav__section influencer-nav__list">
          <%= for (var i = 0, l = this.index.length; i < l; i++) { %>
            <% template(Templates.influencersList, this.index[i]) %>
          <%= } %>
        </ul>
        <div class="influencer-nav__section influencer-nav__social">
          <%= for (var i = 0, l = this.socialBtns.social.length; i < l; i++) { %>
            <% template(Templates.socialBtn, this.socialBtns.social[i]) %>
          <%= } %>
        </div>
      </nav>
    </div>
    <section class="influencer-main">
      <%= var info = this.influencer.info; %>
      <%= var content = this.influencer.content; %>
      <div class="influencer-main__column column--image">
        <%= for (var i = 0, l = content.length; i < l; i++) { %>
          <%= if (content[i].type.toLowerCase() === 'image') { %>
            <div class="influencer-content__img-flexwrapper">
              <% template(Templates.influencerImage, content[i]) %>
            </div>
          <%= } %>
        <%= } %>
      </div>
      <div class="influencer-main__column column--primary">
        <header class="influencer-header">
          <div class="influencer-header__person">
            <h1 class="influencer-header__person-handle"><% info.handle %></h1>
            <span class="influencer-header__person-info"><span class="name"><% info.name %></span><span class="age"><% info.age %></span></span>
          </div>
          <div class="influencer-header__meta meta">
            <% info.followers %> <span class="influencer-header__meta-followers">Followers on</span> <% info.platform %>
            <span class="influencer-header__meta-location">
              <span class="city"><% info.city %></span><span class="country"><% info.country %></span>
            </span>
          </div>
          <h2 class="influencer-header__bio"><% info['intro-bio'] %></h2>
        </header>
        <section class="influencer-content">
          <%= var qCount = 1; %>
          <%= for (var i = 0, l = content.length; i < l; i++) { %>
            <%= if (content[i].type.toLowerCase() === 'question') { %>
              <div class="influencer-content__qa">
                <div class="influencer-content__count meta"><% qCount %>/<% this.influencer.qTotal %></div>
                <h3 class="influencer-content__question"><% content[i].question %></h3>
                <div class="influencer-content__answer"><% content[i].answer %></div>
              </div>
              <%= qCount++; %>
            <%= } else if (content[i].type.toLowerCase() === 'image') { %>
              <% template(Templates.influencerImage, content[i]) %>
            <%= } %>
          <%= } %>
        </section>
        <footer class="influencer-footer">
          <div class="influencer-footer__meta">
            <div class="influencer-footer__meta-profile">
              Find more of <% info['name'] %> on <% info['platform'] %>,
              <a href="<% info['link'] %>" target="_blank" alt="Find more of <% info['name'] %> on <% info['platform'] %>"><% info['handle'] %></a>
            </div>
            <div class="influencer-footer__meta-reporting meta">
              <span class="influencer-footer__meta-reporting__date"><% info['updated'] %></span>
              <%= var contribs = info['additional-contributors']; %>
              <%= if (contribs) { %>
                <span class="influencer-footer__meta-reporting__contribs">
                  Interview by <span><% contribs %></span>
                </span>
              <%= } %>
            </div>
            <%= var correction = info.correction; %>
            <%= if (correction) { %>
              <div class="influencer-footer__meta-correction post-footer__corrections meta">
                <strong>Correction:</strong> <% correction %>
              </div>
            <%= } %>
          </div>
          <% template(Templates.socialShare, this.socialBtns) %>
        </footer>
      </div>
    </section>
  </article>
`

Templates.influencersList = `
  <button class="influencer-nav__list-item" data-id="<% this.websafeHandle %>" aria-label="Read our Q & A with <% this.websafeHandle %>">
    <div class="influencer-nav__list-item__img-wrapper">
      <div class="influencer-nav__list-item__img" style="background-image: url(<% this['profile-image-thumbnail'] %>)"></div>
    </div>
    <span class="influencer-nav__list-item__handle"><% this.handle %></span>
  </button>
`

Templates.influencerImage = `
  <figure class="influencer-content__img-container image unloaded preload">
    <div class="influencer-content__img image__container">
      <%= var altCaption = this.caption.substring(0,200); %>
      <div class="image__wrapper">
        <img
          src="<% this['preload-image-url'] %>"
          data-src="<% this['image-url'] %>"
          alt="<% altCaption %>"
        />
      </div>
    </div>
    <figcaption class="influencer-content__img__text">
      <div class="influencer-content__img__credit meta"><% this.credit %></div>
      <div class="influencer-content__img__caption">
        <span class="influencer-content__img__caption-likes meta"><% this.likes %></span>
        <% this.caption %>
      </div>
    </figcaption>
  </figure>
`

/********************************* SHARED *********************************/

Templates.metaHeader = `
  <div class="meta-header">
    <span class="meta-header__text"><% this.text %></span>
    <span class="meta-header__rule"></span>
  </div>
`

Templates.socialBtn = `
  <a href="<% this.link %>" title="Share on <% this.medium %>" data-platform="<% this.medium %>" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--<% this.medium %>">
    <svg><use xlink:href="#<% this.medium %>"></use></svg>
  </a>
`

Templates.socialShare = `
  <div class="footer-share">
    <% template(Templates.metaHeader, {text: 'Share This'}) %>
    <ul class="footer-share__btns share-btns">
      <%= for (var i = 0, l = this.social.length; i < l; i++) { %>
        <% template(Templates.socialBtn, this.social[i]) %>
      <%= } %>
    </ul>
  </div>
`

export default Templates
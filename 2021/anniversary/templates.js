window.Templates = {}

/********************************* SEE OUR FAVORITES *********************************/

Templates.ourFaves = `
  <section class="anniversary-section collapsed <% this.palette %> anniversary-section--our-favorites" data-key="ourFaves">
		<span class="anniversary-section__anchor" id="<% this.navigation.hash %>"></span>
		<% template(Templates.sectionHeader, {
			expand: true,
			title: 'See our favorites',
			punctuation: 'period',
			subtitle: 'Ten stories, handpicked by our team, that show what Rest of World is all about. ',
		}) %>
		<div class="anniversary-section__content">
			<% template(Templates.quoteCards, {items: this.items, onOurStory: false, elasticstack: false}) %>
		</div>
  </section>
`

/********************************* LETTER FROM THE EDITOR *********************************/

Templates.editorsNote = `
  <section class="anniversary-section collapsed <% this.palette %> anniversary-section--editors-note" data-key="editorsNote">
		<span class="anniversary-section__anchor" id="<% this.navigation.hash %>"></span>
		<div class="anniversary-section__art">
			<% template(Templates.headshot, { headshots: [this.content.headshot] }) %>
			<div class="lp-art__comment"><p>“If there’s one thing I’ve learned over the past year, it’s that building something that doesn’t exist, for an audience that’s only emerging, is <em>really</em> hard.”</p></div>
		</div>
		<% template(Templates.sectionHeader, {
			expand: true,
			title: 'Letter from the editor',
			punctuation: 'period'
		}) %>
		<div class="anniversary-section__content">
			<div class="editors-note__editor">
				<div class="unloaded preload">
					<img src="<% this.content.headshot.preload %>" data-src="<% this.content.headshot.src %>">
				</div>
				<span class="meta">Executive Editor</span>
				<h4>Anup Kaphle</h4>
			</div>
			<div class="editors-note__note">
				<%= for (var i = 0, l = this.content.letter.length; i < l; i++) { %>
					<%= var block = this.content.letter[i]; %>
					<%= if (block.element === 'p') { %>
						<p><% block.content %></p>
					<%= } else if (block.element === 'pullquote') { %>
						<figure class="pullquote">
							<blockquote>
								<p><% block.content %></p>
							</blockquote>
						</figure>
					<%= } else if (block.element === 'img') { %>
						<div class="editors-note__note__img unloaded preload">
							<img src="<% block.img.preload %>" data-src="<% block.img.src %>" data-srcset="<% block.img.srcset %>">
						</div>
					<%= } %>
				<%= } %>
			</div>
		</div>
  </section>
`

/********************************* STORY FOLLOW-UPS *********************************/

Templates.followUps = `
  <section class="anniversary-section collapsed <% this.palette %> anniversary-section--follow-ups" data-key="followUps">
		<span class="anniversary-section__anchor" id="<% this.navigation.hash %>"></span>
		<% template(Templates.sectionHeader, {
			expand: true,
			title: 'Then what',
			punctuation: 'question',
			subtitle: 'Their stories don’t end when our stories do. So we followed up.',
		}) %>
		<div class="anniversary-section__content">
			<% template(Templates.quoteCards, {items: this.items, onOurStory: true, elasticstack: false}) %>
		</div>
  </section>
`

/********************************* NEWSLETTER SIGNUP *********************************/

Templates.newsletterSignup = `
  <section class="anniversary-section <% this.palette %> anniversary-section--in-your-inbox" data-key="newsletterSignup">
		<div class="hp-nl hp-nl--bunny">
			<figure class="hp-nl__preview-case loaded bounce">
				<img width="345" height="840" src="/wp-content/themes/orbis/static-assets/media/phone-case-bunny.png" alt="Preview of newsletter on mobile device with protective case that looks like a bunny">
			</figure>
			<div class="hp-nl__copy">
				<h2 class="hp-nl__headline">(Rest of) World in your inbox</h2>
				<p class="hp-nl__dek">Be the first to read our latest stories, analysis, and trend-spotting on tech from every corner on earth. Sign up for our weekly newsletter today.</p>
				<form class="newsletter-form form form--short  newsletter-form--confetti" action="https://gmail.us20.list-manage.com/subscribe/post?u=c76200c89df50977d8e39d720&amp;id=b91e039431" method="post">
					<div class="newsletter-form__field form__field form__field--email">
						<label for="email-hp">Email</label>
						<input id="email-hp" name="email-hp" type="email" autocomplete="email" required="" onblur="if(this.value==''){this.style.background='transparent';}" onfocus="this.style.background='var(--body, white)'">
						<span class="form__field__error"></span>
					</div>
					<div class="newsletter-form__submit form__submit">
						<input class="form__submit__btn" type="submit" value="Sign Up">
						<input name="b_c76200c89df50977d8e39d720_b91e039431" tabindex="-1" value="" aria-hidden="true" type="hidden">
						<div class="newsletter-form__submit__success form__submit__success"></div>
					</div>
				</form>
			</div>
		</div>
  </section>
`
Templates.newsletterSignup2 = Templates.newsletterSignup

/********************************* WRITER SPOTLIGHTS *********************************/

Templates.writerSpotlights = `
  <section class="anniversary-section <% this.palette %> anniversary-section--writer-spotlights" data-key="writerSpotlights">
		<span class="anniversary-section__anchor" id="<% this.navigation.hash %>"></span>
		<div class="anniversary-section__art">
			<% template(Templates.headshot, { headshots: this.headshots }) %>
		</div>
		<% template(Templates.sectionHeader, {
			exploreLink: 'https://restofworld.org/2021/writer-spotlight/',
			title: 'We love writers',
			punctuation: 'period',
			subtitle: 'We’re proud to have commissioned stories from 180 writers across the world this year. Let’s meet some of them.',
		}) %>
		<div class="anniversary-section__content">
		</div>
  </section>
`

/********************************* PHOTOGRAPHER SPOTLIGHTS *********************************/

Templates.photogSpotlights = `
  <section class="anniversary-section <% this.palette %> anniversary-section--photog-spotlights" data-key="photogSpotlights">
		<span class="anniversary-section__anchor" id="<% this.navigation.hash %>"></span>
		<div class="anniversary-section__art">
			<% template(Templates.headshot, { headshots: this.headshots }) %>
		</div>
		<% template(Templates.sectionHeader, {
			exploreLink: 'https://restofworld.org/collection/rest-of-world-photographers/',
			title: 'And photographers, too',
			punctuation: 'period',
			subtitle: 'Photojournalism is intense and intimate — then a pandemic made it even harder. We profiled three of our favorites.',
		}) %>
		<div class="anniversary-section__content">
		</div>
  </section>
`

/********************************* COMMENTS *********************************/

Templates.comments = `
  <section class="anniversary-section collapsed <% this.palette %> anniversary-section--comments" data-key="comments">
		<span class="anniversary-section__anchor" id="<% this.navigation.hash %>"></span>
		<div class="anniversary-section__art">
			<div class="lp-art__comment lp-quotes">
				<div class="lp-quote__header">
					<span class="lp-quote__header-source" data-source="Hacker News"></span>
					<span class="lp-quote__header-story">
						On our “Want to buy a parrot? Please login via Facebook.” story:
					</span>
				</div>
				<div class="lp-quote__comment">
					<p>Fellow bangladeshi here. [...] I will say, having operated these facebook based businesses, it is literally the worst and I can\'t wait for something else to take its place.</p>
				</div>
				<div class="lp-quote__attribution">
					<span class="meta">
						fardeem, Hacker News
					</span>
				</div>
			</div>
			<div class="lp-art__comment lp-quotes">
				<div class="lp-quote__header">
					<span class="lp-quote__header-source" data-source="Hacker News"></span>
					<span class="lp-quote__header-story">
						On our “Death decreed over Zoom” story:
					</span>
				</div>
				<div class="lp-quote__comment">
					<p>Does it really matter if your death sentence is read over a video call or a phone call or in a room?</p>
				</div>
				<div class="lp-quote__attribution">
					<span class="meta">
						microcolonel, Hacker News
					</span>
				</div>
			</div>
		</div>
		<% template(Templates.sectionHeader, {
			expand: true,
			title: 'Never read the comments',
			punctuation: 'ellipsis',
			subtitle: '...but this time, you should. Turns out our readers have the same insightful, irreverent and truly global mindset we do.',
		}) %>
		<div class="anniversary-section__content">
			<% template(Templates.quoteCards, {items: this.items, onOurStory: true, elasticstack: true}) %>
		</div>
  </section>
`

/********************************* BEHIND THE SHOT *********************************/

Templates.behindTheShot = `
  <section class="anniversary-section <% this.palette %> anniversary-section--behind-the-shot" data-key="behindTheShot">
		<span class="anniversary-section__anchor" id="<% this.navigation.hash %>"></span>
		<% template(Templates.sectionHeader, {
			title: 'Behind the shot',
			punctuation: 'period',
			subtitle: 'But seriously, how did they do that? Go behind the scenes with Rest of World photography.',
		}) %>
		<div class="anniversary-section__content">
			<div class="bts-gallery">
				<div class="bts-gallery__wrapper">
					<%= for (var i = 0, l = this.images.length; i < l; i++) { %>
						<% template(Templates.btsImage, this.images[i]) %>
					<%= } %>
				</div>
				<div class="bts-gallery__nav">
					<button class="bts-gallery__arrow bts-gallery__arrow--prev hidden" data-dir="prev"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="14" viewBox="0 0 30 14" fill="none"><path d="M29 0.999997L15.2154 13L0.999999 1"></path></svg></button>
					<button class="bts-gallery__arrow bts-gallery__arrow--next" data-dir="next"><svg xmlns="http://www.w3.org/2000/svg" width="30" height="14" viewBox="0 0 30 14" fill="none"><path d="M29 0.999997L15.2154 13L0.999999 1"></path></svg></button>
				</div>
			</div>
		</div>
		<% template(Templates.exploreBtn, {link: 'https://restofworld.org/2021/behind-the-scenes-of-a-rest-of-world-photoshoot/'}) %>
  </section>
`

Templates.btsImage = `
<figure class="bts-gallery__image unloaded preload">
	<a href="<% this.link %>">
		<img 
			src="<% this.image.preload %>" 
			data-src="<% this.image.src %>" 
			data-srcset="<% this.image.srcset %>" 
			sizes="(min-width: 1440px) 720px, (min-width: 1200px) 50vw, (min-width: 768px) 60vw, calc(100vw - 40px)"
		/>
	</a>
	<figcaption>
		<% this.caption %>
	</figcaption>
</figure>
`

/********************************* SHARED *********************************/

Templates.sectionHeader = `
<header class="anniversary-section__header">
	<div class="anniversary-section__header-wrapper">
		<div class="anniversary-section__header-content">
			<h2 class="<% this.punctuation %>"><% this.title %></h2>
			<%= if (this.subtitle) { %>
				<h3><% this.subtitle %></h3>
			<%= } %>
			<%= if (this.expand) { %>
				<% template(Templates.expandBtn) %>
			<%= } else if (this.exploreLink) { %>
				<% template(Templates.exploreBtn, {link: this.exploreLink}) %>
			<%= } %>
		</div>
	</div>
</header>
`

Templates.expandBtn = `
<button class="anniversary-section__btn anniversary-section__btn--toggle meta">
	<span>Expand</span>
	<svg width="7" height="12" viewBox="0 0 7 12" xmlns="http://www.w3.org/2000/svg"><path d="M3.62164 0L0.734892 5L6.50839 5L3.62164 0ZM4.12164 12L4.12164 4.5L3.12164 4.5L3.12164 12L4.12164 12Z"/></svg>
</button>
`

Templates.exploreBtn = `
<a class="anniversary-section__btn anniversary-section__btn--explore meta" href="<% this.link %>">
	<span>Explore</span>
	<svg xmlns="http://www.w3.org/2000/svg" width="30" height="14" viewBox="0 0 30 14" fill="none"><path d="M29 0.999997L15.2154 13L0.999999 1"></path></svg>
</a>
`

Templates.headshot = `
<%= for (var i = 0, l = this.headshots.length; i < l; i++) { %>
	<div class="lp-art__headshot unloaded preload">
		<img src="<% this.headshots[i].preload %>" data-src="<% this.headshots[i].src %>">
	</div>
<%= } %>
`

Templates.quoteCards = `
	<%= var elasticstack = this.elasticstack ? 'elasticstack' : ''; %>
	<div class="lp-quotes <% elasticstack %>">
		<%= for (var i = 0, l = this.items.length; i < l; i++) { %>
			<%= var item = this.items[i]; %>
			<div class="lp-quote">
				<%= if (item.image) { %>
					<div class="unloaded preload">
					<a href="<% item.storyLink %>" target="_blank"><img class="lp-quote__image" src="<% item.image.preload %>" data-src="<% item.image.src %>"></a>
					</div>
				<%= } %>
				<div class="lp-quote__header">
					<span class="lp-quote__header-source" data-source="<% item.source2 %>"></span>
					<span class="lp-quote__header-story">
						<%= if (this.onOurStory) { %>
							On our “<a href="<% item.storyLink %>" target="_blank"><% item.hed %></a>” story:
						<%= } else { %>
							<a href="<% item.storyLink %>" target="_blank"><% item.hed %></a>
						<%= } %>
					</span>
				</div>
				<div class="lp-quote__comment">
					<p><% item.text %></p>
				</div>
				<div class="lp-quote__attribution">
					<%= if (item.commentLink) { %>
						<a class="meta" href="<% item.commentLink %>" target="_blank">
							<% item.source %>, <% item.source2 %>
						</a>
					<%= } else { %>
						<span class="meta">
							<% item.source %>, <% item.source2 %>
						</span>
						<div class="read-more mobile-only">
							<a href="<% item.storyLink %>" target="_blank">Read More</a>
						</div>
					<%= } %>
				</div>
			</div>
		<%= } %>
	</div>
`

export default Templates
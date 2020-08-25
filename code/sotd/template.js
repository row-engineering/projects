window.Templates = {}

/********************************* MAIN *********************************/
Templates.main = `
	<header class="sotd-header"><a href="/2020/stat-of-the-day/"><% this.header %></a></header>
	<div class="sotd-section sotd-section--stack">
		<% this.stackHTML %>
		<button class="sotd-cards__next meta">Next Stat Plz</button>
	</div>
	<div class="sotd-section sotd-section--related">
		<% this.relatedHTML %>
	</div>
`

/********************************* STACK *********************************/
Templates.stack = `
	<ul id="elasticstack" class="elasticstack sotd-cards">
		<%= for (var i = 0, l = this.cards.length; i < l; i++) { %>
			<% template(Templates.card, this.cards[i]) %>
		<%= } %>
	</ul>
`

Templates.card = `
	<%= var cardClass = this.isFirst ? 'top-card' : this.palette; %>
	<li class="sotd-cards__card <% cardClass %>" data-slug="<% this.slug %>" tabindex="0">
		<div class="sotd-cards__card-info">
			<div class="sotd-cards__card-stat sotd-stat sotd-cards__card-stat--<% this.fontSize %>"><% this.statistic %></div>
			<<% this.hTag %> class="sotd-cards__card-desc sotd-desc"><% this.description %></<% this.hTag %>>
			<div class="sotd-cards__card-expl"><% this.explanation %></div> 
			<div class="sotd-cards__card-meta">
				<span class="sotd-date meta"><% this.date %></span>
				<span class="sotd-src"><% this.source %></span>
			</div>
		</div>
		<div class="sotd-cards__card-footer">
			<div class="sotd-cards__card-footer__social">
				<%= for (var i = 0, l = this.socialBtns.length; i < l; i++) { %>
					<% template(Templates.socialBtn, this.socialBtns[i]) %>
				<%= } %>
			</div>
			<div class="sotd-cards__card-footer__tags">
					<%= for (var i = 0, l = this.tags.length; (i < l && i < 3); i++) { %>
						<%= var tag = this.tags[i]; %>
						<button data-tag="<% tag %>" aria-label="See more stats tagged <% tag %>">#<% tag %></button>
					<%= } %>
			</div>
		</div>
		<button class="screen-reader-text" onclick="document.querySelector('.sotd-tagged__header-dropdown').focus();">
			Related Stats
		</button>
		<button class="screen-reader-text" onclick="SOTD.flingCard();setTimeout(function(){document.querySelector('.top-card').focus()},300);">
			Next Stat Please
		</button>
	</li>
`

/********************************* RELATED *********************************/
Templates.related = `
	<%= var emptyClass = this.tags === false ? 'sotd-tagged--empty' : ''; %>
	<div class="sotd-tagged <% emptyClass %>">
		<div id="related-list"></div>
		<h4 class="sotd-tagged__header">
			More stats on
			<select class="sotd-tagged__header-dropdown">
				<%= for (var i = 0, l = this.tags.length; i < l; i++) { %>
					<%= var selectedAttr = this.tags[i] === this.selectedTag ? 'selected' : ''; %>
					<option value="<% this.tags[i] %>" <% selectedAttr %>>#<% this.tags[i] %></option>
				<%= } %>
			</select>
		</h4>
		<ul class="sotd-tagged__list">
			<%= for (var i = 0, l = this.stats.length; i < l; i++) { %>
				<% template(Templates.relatedStat, this.stats[i]) %>
			<%= } %>
		</ul>
		<button class="screen-reader-text" onclick="SOTD.flingCard();setTimeout(function(){document.querySelector('.top-card').focus()},300);">
			Next Stat Please
		</button>
	</div>
`

Templates.relatedStat = `
	<a class="sotd-tagged__list-item <% this.palette %>" href="/2020/stat-of-the-day/<% this.slug %>">
		<div class="sotd-tagged__list-item__stat sotd-stat sotd-tagged__list-item__stat--<% this.fontSize %>"><% this.statistic %></div>
		<div class="sotd-tagged__list-item__info">
			<div class="sotd-tagged__list-item__desc sotd-desc"><% this.description %></div>
			<div class="sotd-tagged__list-item__date sotd-date meta"><% this.date %></div>
		</div>
	</a>
`

/********************************* SOCIAL *********************************/
Templates.socialBtn = `
  <a href="<% this.link %>" title="Share on <% this.medium %>" data-platform="<% this.medium %>" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--<% this.medium %>">
    <svg><use xlink:href="#<% this.medium %>"></use></svg>
  </a>
`

export default Templates
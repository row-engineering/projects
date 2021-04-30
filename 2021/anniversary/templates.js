window.Templates = {}

/********************************* EDITOR'S NOTE *********************************/

Templates.editorsNote = `
  <section class="anniversary-section collapsed <% this.palette %>" id="editors-note" data-key="editorsNote">
		<% template(Templates.sectionHeader, {
			title: 'Letter from the editor',
			subtitle: 'Preserve and cherish that pale blue dot Sea of Tranquility hearts of the stars',
		}) %>
		<div class="anniversary-section__content">
			<%= for (var i = 0, l = this.content.length; i < l; i++) { %>
				<%= var block = this.content[i]; %>
				<%= if (block.element === 'p') { %>
					<p><% block.content %></p>
				<%= } else if (block.element === 'pullquote') { %>
					<figure class="pullquote">
						<blockquote>
							<p><% block.content %></p>
						</blockquote>
					</figure>
				<%= } %>
			<%= } %>
		</div>
  </section>
`

/********************************* STORY FOLLOW-UPS *********************************/

Templates.followUps = `
  <section class="anniversary-section collapsed <% this.palette %>" id="follow-ups" data-key="followUps">
		<% template(Templates.sectionHeader, {
			title: 'Story follow-ups',
			subtitle: 'Paroxysm of global death kindling the energy hidden in matter not a sunrise but a galaxyrise',
		}) %>
		<div class="anniversary-section__content">
			<% template(Templates.quoteCards, {items: this.items, elasticstack: false}) %>
		</div>
  </section>
`

/********************************* COMMENTS *********************************/

Templates.comments = `
  <section class="anniversary-section collapsed <% this.palette %>" id="comments" data-key="comments">
		<% template(Templates.sectionHeader, {
			title: 'Never read the comments',
			subtitle: 'Intelligent beings another world great turbulent clouds made in the interiors of collapsing stars the carbon in our apple pies',
		}) %>
		<div class="anniversary-section__content">
			<% template(Templates.quoteCards, {items: this.items, elasticstack: true}) %>
		</div>
  </section>
`

/********************************* SHARED *********************************/

Templates.sectionHeader = `
<div class="anniversary-section__header">
	<div class="anniversary-section__header-wrapper">
		<h2><% this.title %></h2>
		<%= if (this.subtitle) { %>
			<h3><% this.subtitle %></h3>
		<%= } %>
		<button class="anniversary-section__toggle meta">
			<span>Expand</span>
			<svg width="7" height="12" viewBox="0 0 7 12" xmlns="http://www.w3.org/2000/svg"><path d="M3.62164 0L0.734892 5L6.50839 5L3.62164 0ZM4.12164 12L4.12164 4.5L3.12164 4.5L3.12164 12L4.12164 12Z"/></svg>
		</button>
	</div>
</div>
`

Templates.quoteCards = `
	<%= var elasticstack = this.elasticstack ? 'elasticstack' : ''; %>
	<div class="lp-quotes <% elasticstack %>">
		<%= for (var i = 0, l = this.items.length; i < l; i++) { %>
			<%= var item = this.items[i]; %>
			<div class="lp-quote">
				<%= if (item.image) { %>
					<img class="lp-quote__image" src="<% item.image %>">
				<%= } %>
				<div class="lp-quote__header">
					<span class="lp-quote__header-source" data-source="<% item.source2 %>"></span>
					<span class="lp-quote__header-story">
						On our "<a href="<% item.storyLink %>" target="_blank"><% item.hed %></a>" story:
					</span>
				</div>
				<div class="lp-quote__comment">
					<p><% item.text %></p>
				</div>
				<div class="lp-quote__attribution">
					<%= if (item.commentLink) { %>
						<a class="meta" href="<% item.commentLink %> target="_blank">
							<% item.source %>, <% item.source2 %>
						</a>
					<%= } else { %>
						<span class="meta">
							<% item.source %>, <% item.source2 %>
						</span>
					<%= } %>
				</div>
			</div>
		<%= } %>
	</div>
`

export default Templates
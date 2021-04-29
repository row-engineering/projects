window.Templates = {}

/********************************* EDITOR'S NOTE *********************************/

Templates.editorsNote = `
  <section class="anniversary-section collapsed <% this.palette %>" id="editors-note" data-key="editorsNote">
		<div class="anniversary-section__header">
			<h2>Letter from the editor</h2>
			<button class="anniversary-section__toggle meta">
				<span>Expand</span>
				<svg width="7" height="12" viewBox="0 0 7 12" xmlns="http://www.w3.org/2000/svg"><path d="M3.62164 0L0.734892 5L6.50839 5L3.62164 0ZM4.12164 12L4.12164 4.5L3.12164 4.5L3.12164 12L4.12164 12Z"/></svg>
			</button>
		</div>
		<div class="anniversary-section__content">
			<%= for (var i = 0, l = this.paragraphs.length; i < l; i++) { %>
				<p><% this.paragraphs[i] %></p>
			<%= } %>
		</div>
  </section>
`

/********************************* STORY FOLLOW-UPS *********************************/

Templates.followUps = `
  <section class="anniversary-section collapsed <% this.palette %>" id="follow-ups" data-key="followUps">
		<div class="anniversary-section__header">
			<h2>Story follow-ups</h2>
			<button class="anniversary-section__toggle meta">
				<span>Expand</span>
				<svg width="7" height="12" viewBox="0 0 7 12" xmlns="http://www.w3.org/2000/svg"><path d="M3.62164 0L0.734892 5L6.50839 5L3.62164 0ZM4.12164 12L4.12164 4.5L3.12164 4.5L3.12164 12L4.12164 12Z"/></svg>
			</button>
		</div>
		<div class="anniversary-section__content">
			<% template(Templates.quoteCards, {items: this.items}) %>
		</div>
  </section>
`

/********************************* COMMENTS *********************************/

Templates.comments = `
  <section class="anniversary-section collapsed <% this.palette %>" id="comments" data-key="comments">
		<div class="anniversary-section__header">
			<h2>Never read the comments</h2>
			<button class="anniversary-section__toggle meta">
				<span>Expand</span>
				<svg width="7" height="12" viewBox="0 0 7 12" xmlns="http://www.w3.org/2000/svg"><path d="M3.62164 0L0.734892 5L6.50839 5L3.62164 0ZM4.12164 12L4.12164 4.5L3.12164 4.5L3.12164 12L4.12164 12Z"/></svg>
			</button>
		</div>
		<div class="anniversary-section__content">
			<% template(Templates.quoteCards, {items: this.items}) %>
		</div>
  </section>
`

/********************************* SHARED *********************************/

Templates.quoteCards = `
	<div class="lp-quotes">
		<%= for (var i = 0, l = this.items.length; i < l; i++) { %>
			<%= var item = this.items[i]; %>
			<div class="lp-quote">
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
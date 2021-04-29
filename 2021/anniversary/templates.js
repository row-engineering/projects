window.Templates = {}

/********************************* EDITOR'S NOTE *********************************/

Templates.editorsNote = `
  <section class="anniversary-section collapsed" id="editors-note" data-key="editorsNote">
		<div class="anniversary-section__header">
			<h2>Letter from the editor</h2>
			<button class="anniversary-section__toggle meta">
				<span>Expand</span>
				<svg width="7" height="12" viewBox="0 0 7 12" xmlns="http://www.w3.org/2000/svg"><path d="M3.62164 0L0.734892 5L6.50839 5L3.62164 0ZM4.12164 12L4.12164 4.5L3.12164 4.5L3.12164 12L4.12164 12Z"/></svg>
			</button>
		</div>
		<div class="anniversary-section__content">
			<%= for (var i = 0, l = this.editorsNote.length; i < l; i++) { %>
				<p><% this.editorsNote[i] %></p>
			<%= } %>
		</div>
  </section>
`

/********************************* COMMENTS *********************************/

Templates.comments = `
  <section class="anniversary-section collapsed" id="comments" data-key="comments">
		<div class="anniversary-section__header">
			<h2>Never read the comments</h2>
			<button class="anniversary-section__toggle meta">
				<span>Expand</span>
				<svg width="7" height="12" viewBox="0 0 7 12" xmlns="http://www.w3.org/2000/svg"><path d="M3.62164 0L0.734892 5L6.50839 5L3.62164 0ZM4.12164 12L4.12164 4.5L3.12164 4.5L3.12164 12L4.12164 12Z"/></svg>
			</button>
		</div>
		<div class="anniversary-section__content">
			<div class="lp-comments">
				<%= for (var i = 0, l = this.comments.length; i < l; i++) { %>
					<%= var comment = this.comments[i]; %>
					<div class="lp-comment">
						<div class="lp-comment__header">
							<span class="lp-comment__header-source" data-source="<% comment.source %>"></span>
							<span class="lp-comment__header-story">
								On our "<a href="<% comment.storyLink %>" target="_blank"><% comment.hed %></a>" story:
							</span>
						</div>
						<div class="lp-comment__comment">
							<p><% comment.text %></p>
						</div>
						<div class="lp-comment__attribution">
							<a class="meta" href="<% comment.commentLink %> target="_blank">
								<span class="lp-comment__attribution-user"><% comment.user %></span>, 
								<span class="lp-comment__attribution-source"><% comment.source %></span>
							</a>
						</div>
					</div>
				<%= } %>
			</div>
		</div>
  </section>
`

/********************************* SHARED *********************************/



export default Templates
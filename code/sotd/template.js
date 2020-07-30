window.Templates = {}

/********************************* MAIN *********************************/
Templates.main = `
	<div class="sotd-section sotd-section--stack">
		<% this.stackHTML %>
		<button class="sotd-cards__next meta">Next Plz</button>
	</div>
	<div class="sotd-section sotd-section--related">
		<% this.taggedHTML %>
	</div>
`

/********************************* CARD *********************************/
Templates.card = `
	<%=
	var cardClass = '';
	if (this.isFirst) {
		this.colorStyle = '';
		cardClass = 'top-card';
	}
	%>
	<li class="sotd-cards__card <% cardClass %>" style="<% this.colorStyle %>">
		<div class="sotd-cards__card-stat sotd-stat sotd-cards__card-stat--<% this.fontSize %>"><% this.statistic %></div>
		<div class="sotd-cards__card-desc sotd-desc"><% this.description %></div>
		<div class="sotd-cards__card-expl"><% this.explanation %> <% this.meta %></div>
		<div class="sotd-cards__card-footer">
			<div class="sotd-cards__card-footer__social">
				<%= for (var i = 0, l = this.socialBtns.length; i < l; i++) { %>
					<% template(Templates.socialBtn, this.socialBtns[i]) %>
				<%= } %>
			</div>
			<div class="sotd-cards__card-footer__tags"><% this.tags %></div>
		</div>
	</li>
`

/********************************* SOCIAL *********************************/
Templates.socialBtn = `
  <a href="<% this.link %>" title="Share on <% this.medium %>" data-platform="<% this.medium %>" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--<% this.medium %>">
    <svg><use xlink:href="#<% this.medium %>"></use></svg>
  </a>
`

export default Templates
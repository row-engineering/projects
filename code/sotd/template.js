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
	<li class="sotd-cards__card" <% this.colorStyle %>>
		<div class="sotd-cards__card-stat sotd-stat sotd-cards__card-stat--<% this.fontSize %>"><% this.statistic %></div>
		<div class="sotd-cards__card-desc sotd-desc"><% this.description %></div>
		<div class="sotd-cards__card-expl"><% this.explanation %> <% this.meta %></div>
		<div class="sotd-cards__card-footer">
			<div class="sotd-cards__card-footer__social"></div>
			<div class="sotd-cards__card-footer__tags"></div>
		</div>
	</li>
`

export default Templates
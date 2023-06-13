(function() {
	const DonateModule = {
		init() {
			const mainCC = document.querySelector('.shortlist + .curated-collection')
			if (mainCC) {
				const stub = mainCC.querySelector('.cc-story:nth-child(2)')
				if (stub) {
					stub.classList.add('donate-mod__container')
					stub.innerHTML = `
						<a class="cc-story__link" href="/donate/">
							<div class="donate-mod">
								<h2 class="cc-story__hed">Take a moment to contribute to <strong>real impact</strong></h2>
								<p>Help us help you change the world. <em>Rest of World</em> relies on donations to power our work.</p>
								<button class="button button--subtle">Donate today</button>
							</div>
						</a>
					`
					stub.style.visibility = 'visible'
				}
			}
		}
	}

	DonateModule.init()
}())
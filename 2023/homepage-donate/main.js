(function() {
	const DonateModule = {
		init() {
			const mainCC = document.querySelector('.shortlist + .curated-collection')
			if (mainCC) {
				const stub = mainCC.querySelector('.cc-story:nth-child(2)')
				if (stub) {
					stub.innerHTML = `
						<a class="cc-story__link" href="/donate/">
							<div class="donate-mod">
								<h4>Take a moment to contribute to real impact</h4>
								<p>Help us help you change the world. Rest of World relies on donations to power our work. Give today and let's change the world together.</p>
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
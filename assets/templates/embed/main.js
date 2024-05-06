(function() {
	const RoWEmbed = {
		init() {
			this.checkDarkMode()
			this.sendSize()
		},

		checkDarkMode() {
			// check if parent Rest of World page is in dark mode
			const params = new URLSearchParams(location.search)
			if (params.get('dark') === '1') {
				document.body.classList.add('dark-mode')
			}
		},

		sendSize() {
			// send content height to parent page so it can size this iframe
			parent.postMessage(document.body.clientHeight, '*')

			window.addEventListener('resize', function() {
				parent.postMessage(document.body.clientHeight, '*')
			})
		}
	}

	RoWEmbed.init()
}())
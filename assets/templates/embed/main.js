(function() {
	const RoWEmbed = {
		init() {
			this.checkDarkMode()
			this.sendSize()
		},

		checkDarkMode() {
			// check if parent Rest of World page is in dark mode
			var darkModeSetting = localStorage.getItem(k)
			if (params.get('dark') === '1' || darkModeSetting === "on" || (darkModeSetting === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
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
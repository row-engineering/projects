(function() {
	window.ResponsiveIframes = {
		init() {
			this.iframes = document.querySelectorAll('iframe')
			window.addEventListener('message', e => {
				if (e.origin === location.origin) this.resizeIframe(e.source, e.data)
			})
		},

		resizeIframe(sourceFrame, frameHeight) {
			this.iframes.forEach(iframe => {
				if (iframe.contentWindow === sourceFrame) {
					console.log(frameHeight)
					if (typeof frameHeight === 'number') {
						iframe.height = `${frameHeight}px`
					}
				}
			})
		}
	}

	ResponsiveIframes.init()
}())
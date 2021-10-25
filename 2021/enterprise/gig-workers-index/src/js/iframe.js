/**
 * To watch/compile:
 *  - cd into 2021/enterprise/gig-workers-index
 *  - run `make`
 */

(function() {
	window.iframeInterface = {
		init() {
			this.iframes = document.querySelectorAll('iframe')
			window.addEventListener('message', e => {
				if (e.origin === location.origin) this.receiveMessage(e.source, e.data)
			})
		},

		receiveMessage(sourceFrame, message) {
			message = JSON.parse(message)
			switch (message.type) {
				case 'height':
					this.resizeIframe(sourceFrame, message.content)
					break;
				case 'text':
					this.updateText(message.selector, message.content)
					break;
			}
		},

		resizeIframe(sourceFrame, frameHeight) {
			this.iframes.forEach(iframe => {
				if (iframe.contentWindow === sourceFrame) {
					iframe.height = `${frameHeight}px`
				}
			})
		},

		updateText(selector, content) {
			const el = document.querySelector(selector)
			if (el) {
				el.innerText = content
			}
		}
	}

	iframeInterface.init()
}())
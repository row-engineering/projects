(function() {
	const RoWEmbed = {

		init() {
			this.env = this.getEnviornment()
			this.cdn = this.getCDN()
			this.id  = this.getID()
			this.setGlobals()
			this.checkDarkMode()
			this.sendSize()
		},

		setGlobals() {
			window._row = window._row || {
				env: this.env,
				cdn: this.cdn,
				id:  this.id,
				template: 'embed'
			}
		},

		getEnviornment() {
			const env = (location.host === 'restofworld.org') ? 'prod' : 'test'
			document.getElementsByTagName('html')[0].setAttribute('data-env', env)
			return env
		},

		getCDN() {
			let cdn = location.origin
			if (this.env === 'prod') {
				cdn = 'https://149346090.v2.pressablecdn.com'
				const baseEl = document.head.getElementsByTagName('base')[0]
				if (baseEl) {
					cdn = baseEl.getAttribute('href') || false
				}
			}
			return cdn
		},

		getID() {
			const path = (location.pathname.slice(-1) === '/') ? location.pathname.slice(0, -1) : location.pathname
			const id = path.split('/').pop() || 'none'
			document.getElementsByTagName('html')[0].setAttribute('data-id', id)
			return id
		},

		checkDarkMode() {
			const params = new URLSearchParams(location.search)
			if (params.get('dark') === '1') {
				document.body.classList.add('dark-mode')
			}
		},

		/*
			Send height to parent page so it can size this iframe
		*/
		sendSize() {
			const message = {
				id: this.id,
				type: 'height',
				content: document.body.clientHeight
			}
			parent.postMessage(JSON.stringify(message), location.origin)

			document.addEventListener("DOMContentLoaded", (event) => {
				this.sendSize()
			});

			window.addEventListener('resize', function() {
				message.content = document.body.clientHeight
				parent.postMessage(JSON.stringify(message), location.origin)
			})
		}

	}
	RoWEmbed.init()
}())
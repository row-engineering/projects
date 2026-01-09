(function(){
	const embeds = document.querySelectorAll('.embed--restofworld.embed--fullwidth iframe')

	function releaseScroll(iframe) {
		// iframe.closest('figure').style = ''
		document.body.style.setProperty('overflow', '')
		iframe.scrolling = 'no'
	}

	window.addEventListener('scroll', function(e) {
		embeds.forEach(iframe => {
			if (r.inFullView(iframe)) {
				console.log('sticky scroll', iframe)
				// iframe.closest('figure').style = 'position: sticky'
				document.body.style.setProperty('overflow', 'hidden')
				iframe.scrolling = 'yes'
			} else {
				releaseScroll(iframe)
			}
		})
	})

	window.addEventListener('message', function(e) {
		console.log(e)
		embeds.forEach(iframe => {
			if (iframe.contentWindow === e.source) {
				if (e.data === 'release') {
					releaseScroll(iframe)
				}
			}
		})
	})
})()
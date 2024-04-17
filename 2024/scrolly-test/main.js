(function(){
	const embeds = document.querySelectorAll('.embed--restofworld.embed--fullwidth iframe')

	// const observer = new IntersectionObserver(entries => {
	// 	const iframe = entries[0].target
	// 	if (r.inFullView(iframe)) {
	// 		iframe.closest('figure').style = 'position: sticky'
	// 		iframe.scrolling = 'yes'
	// 	} else {
	// 		iframe.closest('figure').style = ''
	// 		iframe.scrolling = 'no'
	// 	}
	// }, { threshold: 1 })

	// embeds.forEach(iframe => {
	// 	observer.observe(iframe)
	// })

	window.addEventListener('scroll', function(e) {
		embeds.forEach(iframe => {
			if (r.inFullView(iframe)) {
				console.log('sticky scroll', iframe)
				iframe.closest('figure').style = 'position: sticky'
				document.body.style = 'overflow: hidden'
				iframe.scrolling = 'yes'
			} else {
				// console.log('unstick', iframe)
				iframe.closest('figure').style = ''
				document.body.style = ''
				iframe.scrolling = 'no'
			}
		})
	})

	// document.body.addEventListener('message', function(e) {
	// 	if (e.origin === location.origin) {
	// 		embeds.forEach(iframe => {
	// 			if (iframe.contentWindow === e.source) {
	// 				if (e.data === 'release') {
	// 					// iframe.scrolling = 'no'
	// 				}
	// 			}
	// 		})
	// 	}
	// })
})()
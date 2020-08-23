(function() {
	const videos = document.querySelectorAll('.embed--vimeo iframe')
	videos.forEach(v => {
		const ratio = v.height / v.width
		v.width = 300
		v.height = 300 * ratio
	})
})()
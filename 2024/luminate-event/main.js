(function() {
	const speakers = document.querySelectorAll('.speaker')
	speakers.forEach(function(s) {
		const name = s.querySelector('.speaker-name').innerText
		if (name) {
			const lastName = name.split(' ').pop().toLowerCase()
			const monthUploaded = ['pinto', 'syed'].includes(lastName) ? '08' : '07'
			const imgPath = `https://fastly.restofworld.org/uploads/2024/${monthUploaded}/${lastName}.jpg`
			const imgHTML = `<div class="speaker-headshot unloaded"><img alt="Headshot of ${name}" src="${imgPath}" loading="lazy"></div>`
			s.insertAdjacentHTML('afterbegin', imgHTML)
		}
	})

	document.body.classList.add('has-headshots')

	if (window.LazyLoad) {
		LazyLoad.observe()
	} else {
		window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
	}
}())
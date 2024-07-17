(function() {
	var speakers = document.querySelectorAll('.speaker');
	speakers.forEach(function(s) {
		var name = s.querySelector('.speaker-name').innerText;
		if (name) {
			var lastName = name.split(' ').pop().toLowerCase();
			var imgPath = 'https://149346090.v2.pressablecdn.com/wp-content/uploads/2024/07/' + lastName + '-temp.jpg';
			var imgHTML = '<div class="speaker-headshot unloaded"><img alt="Headshot of ' + name + '" data-src="' + imgPath + '"></div>';
			s.insertAdjacentHTML('afterbegin', imgHTML);
		}
	})

	document.body.classList.add('has-headshots');

	if (window.LazyLoad) {
		LazyLoad.observe();
	} else {
		window.addEventListener('lazyloadReady', function() { LazyLoad.observe() });
	}
}())
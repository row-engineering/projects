(function(){

	var captionMap = [
		[	"Step into my (home) office",
			"https://restofworld.org/2021/heres-what-working-from-home-looks-like/" ],
		[	"Tune in, drop out",
			"https://restofworld.org/2020/south-korea-honjok-loneliness/" ],
		[	"For Indian women, rideshare apps are a lifeline",
			"https://restofworld.org/2021/how-rideshare-apps-have-changed-the-lives-of-indian-women/" ],
		[	"Opening dossiers — and old wounds",
			"https://restofworld.org/2020/kgb-has-logged-off/" ]
	];

	document.addEventListener('DOMContentLoaded', function(){
		var captionEls = document.querySelectorAll('figure.gallery span.figcaption__caption ');
		for (var i=0; i<captionEls.length; i++) {
			var captionEl = captionEls[i];
			var captionText = captionEl.innerHTML;

			for (var j=0; j<captionMap.length; j++) {
				var captionItem = captionMap[j];
				if (captionText.indexOf( captionItem[0]) > -1) {
					console.log('Found');
					captionEl.innerHTML = captionText.replace(
						captionItem[0],
						'<a href="' +captionItem[1] + '">' + captionItem[0] + '</a>'
					);
				}
			}
		}
	});

})();
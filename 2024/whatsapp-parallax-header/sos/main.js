import ParallaxHeader from '../shared.js'

(function() {
  const subdirectory = 'sos'
	const layers = [
		{
			name: 'bg',
			animClass: '',
			parallax: false,
		},
		{
			name: 'distance-4',
			animClass: 'swing parallax',
			parallax: [7, .5],
		},
		{
			name: 'distance-3',
			animClass: 'swing parallax',
			parallax: [11, .75],
		},
		{
			name: 'distance-2',
			animClass: 'swing parallax',
			parallax: [17, 1],
		},
		{
			name: 'distance-1',
			animClass: 'swing parallax',
			parallax: [4, .25],
		},
	]

	ParallaxHeader.init(subdirectory, layers)
}())
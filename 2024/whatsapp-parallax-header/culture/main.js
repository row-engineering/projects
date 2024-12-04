import ParallaxHeader from '../shared.js'

(function() {
  const subdirectory = 'culture'
	const layers = [
		{
			name: 'bg',
			animClass: '',
			parallax: false,
		},
		{
			name: 'distance-1',
			animClass: 'bob parallax',
			parallax: [5, 2.5],
		},
		{
			name: 'distance-2',
			animClass: 'bob parallax',
			parallax: [4, 2],
		},
		{
			name: 'distance-3',
			animClass: 'bob parallax',
			parallax: [3, 1.5],
		},
		{
			name: 'distance-4',
			animClass: 'bob parallax',
			parallax: [2.5, 1],
		},
	]

	ParallaxHeader.init(subdirectory, layers)
}())
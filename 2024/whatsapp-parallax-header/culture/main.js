// https://restofworld.org/2024/how-whatsapp-became-a-global-cultural-force/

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
			animClass: 'swell parallax',
			parallax: [8, 4],
		},
		{
			name: 'distance-2',
			animClass: 'sway parallax',
			parallax: [7, 3.5],
		},
		{
			name: 'distance-3',
			animClass: 'bob parallax',
			parallax: [6, 3],
		},
		{
			name: 'distance-4',
			animClass: 'swell parallax',
			parallax: [5, 2.5],
		},
	]

	ParallaxHeader.init(subdirectory, layers)
}())
// https://restofworld.org/2024/whatsapp-lifeline-conflict-zone-natural-disaster/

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
			parallax: [7, 4],
		},
		{
			name: 'distance-3',
			animClass: 'swing parallax',
			parallax: [11, 6],
		},
		{
			name: 'distance-2',
			animClass: 'swing parallax',
			parallax: [17, 7],
		},
		{
			name: 'distance-1',
			animClass: 'swing parallax',
			parallax: [4, 2],
		},
	]

	ParallaxHeader.init(subdirectory, layers)
}())
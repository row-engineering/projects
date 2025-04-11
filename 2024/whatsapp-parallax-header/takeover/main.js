// https://restofworld.org/2024/how-whatsapp-for-business-changed-the-world/

import ParallaxHeader from '../shared.js'

(function() {
  const subdirectory = 'takeover'
	const layers = [
		{
			name: 'bg',
			animClass: '',
			parallax: false,
		},
		{
			name: 'bg-clouds-left',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [3, 1.5],
		},
		{
			name: 'bg-clouds-right',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-3, -1.5],
		},
		{
			name: 'earth',
			animClass: 'swell',
			parallax: false,
		},
		{
			name: 'phone',
			animClass: 'rock',
			parallax: false,
		},
		{
			name: 'slow-clouds-left',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [2, 1],
		},
		{
			name: 'fast-clouds-left',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [7, 2],
		},
		{
			name: 'slow-clouds-right',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-2, -1],
		},
		{
			name: 'fast-clouds-right',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-7, -2],
		},
	]

	ParallaxHeader.init(subdirectory, layers)
}())
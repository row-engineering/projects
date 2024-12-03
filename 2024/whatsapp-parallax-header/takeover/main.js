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
			parallax: [10, .02],
		},
		{
			name: 'bg-clouds-right',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-10, -.02],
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
			parallax: [4, .01],
		},
		{
			name: 'fast-clouds-left',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [13, .03],
		},
		{
			name: 'slow-clouds-right',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-4, -.01],
		},
		{
			name: 'fast-clouds-right',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-13, -.03],
		},
	]

	ParallaxHeader.init(subdirectory, layers)
}())
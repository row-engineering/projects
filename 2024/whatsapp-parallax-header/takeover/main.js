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
			name: 'clouds-left-shake',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [11, 4],
		},
		{
			name: 'clouds-right-shake',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-11, -4],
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
			name: 'clouds-left-slow',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [4, .5],
		},
		{
			name: 'clouds-left-fast',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [17, 7],
		},
		{
			name: 'clouds-right-slow',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-4, -.5],
		},
		{
			name: 'clouds-right-fast',
			animClass: 'sway parallax parallax--horizontal',
			parallax: [-17, -7],
		},
	]

	ParallaxHeader.init(subdirectory, layers)
}())
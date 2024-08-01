/*
		Example of the current site
*/
let config = {
	'global': {
		'nav_promo_1': {
			'units': [
				{
					'id': 'audio-long-reads',
					'label': 'Long Reads',
					'url': '/wp-content/projects/creatives/audio/longreads-iframe/index.html'
				},
			]
		},
		'nav_promo_2': {
			'units': [
				{
					'id': 'nav-signup',
					'url': '/wp-content/projects/creatives/newsletter/nav-signup/script.js',
				}
			]
		},
	},
	'home': {
		'ATF_subprop': {
			'units': [
				{
					'id': 'donate-promo',
					'label': 'Donation Promo',
					'url': '/wp-content/projects/creatives/donation/homepage/index.html'

				}
			]
		}
	},
	'article': {
		'placement-1': {
			'units': [
				{
					'id': 'most-popular',
					'url': '/wp-content/projects/creatives/recirc/most-popular/script.js'
				},
				{
					'id': 'read-more',
					'url': '/wp-content/projects/creatives/recirc/read-more/script.js'
				}
			]
		},
		'placement-2': {
			'units': [
				{
					'id': 'inline-newsletter-container',
					'url': '/wp-content/projects/creatives/newsletter/inline-newsletter/script.js'
				},
			]
		},
		'placement-3': {
			'units': [
				{
					'id': 'audio-promo',
					'label': 'audio',
					'url': '/wp-content/projects/creatives/audio/longreads-iframe/index.html',
				},
				{
					'id': 'telegram',
					'url': '/wp-content/projects/creatives/telegram/script.js',
				}
			]
		},
		'placement-last': {
			'units': [
					{
							'id': 'whatsapp',
							'url': '/wp-content/projects/creatives/whatsapp/script.js',
					},
			]
	}

	},
};

export default config
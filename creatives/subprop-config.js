/*
		Example of the current site
*/
window.subprops_config = {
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
		'hp_promo_1': {
			'units': [
				{
					'id': 'donate-promo',
					'label': 'Donate promo',
					'url': '/wp-content/projects/creatives/donation/donation-1/index.html'
				}
			]
		},
		'hp_promo_2': {
			'units': [
				{
					'id': 'audio-long-reads',
					'label': 'Long Reads',
					'url': '/wp-content/projects/creatives/audio/longreads-iframe/index.html'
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
					'id': 'inline-newsletter__container--digital-divinity',
					'url': '/wp-content/projects/creatives/newsletter/inline-newsletter/digital-divinity/script.js',
					"conditions": [{
						"key": "time",
						"match": [ '2024-11-18 00:00', '2024-12-2 8:56']
					}]
				},
				{
					'id': 'inline-newsletter__container--global',
					'url': '/wp-content/projects/creatives/newsletter/inline-newsletter/global/script.js',
					"conditions": [{
						"key": "time",
						"match": [ '2024-11-18 00:00', '2027-12-2 8:56']
					}]
				},
				{
					'id': 'inline-newsletter__container--digital-divinity',
					'url': '/wp-content/projects/creatives/newsletter/inline-newsletter/digital-divinity/script.js',
					"conditions": [{
						"key": "time",
						"match": [ '2024-11-18 00:00', '2024-12-2 8:56']
					}]
				},
				{
					'id': 'inline-newsletter__container--digital-divinity',
					'url': '/wp-content/projects/creatives/newsletter/inline-newsletter/digital-divinity/script.js',
					"conditions": [{
						"key": "time",
						"match": [ '2024-11-18 00:00', '2024-12-2 8:56']
					}]
				},
				{
					'id': 'inline-newsletter__container--digital-divinity',
					'url': '/wp-content/projects/creatives/newsletter/inline-newsletter/digital-divinity/script.js',
					"conditions": [{
						"key": "time",
						"match": [ '2024-11-18 00:00', '2024-12-2 8:56']
					}]
				}
			]
		},
		'placement-3': {
			'units': [
				{
					'id': 'audio-promo',
					'url': '/wp-content/projects/creatives/audio/longreads-article/script.js',
				},
				{
					'id': 'photo-contest',
					'label': 'Photo contest',
					'url': '/wp-content/projects/creatives/photo-contest/index.html',
					"conditions": [{
						"key": "time",
						"match": [ '2024-11-18 00:00', '2024-11-30 00:00']
					}]
				}
			]
		},
		'placement-4': {
			'units': [
				{
					'id': 'whatsapp',
					'url': '/wp-content/projects/creatives/whatsapp/script.js',
				}
			]
		}
	}
};
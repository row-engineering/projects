/*
		Example of the current site
*/
window.subprops_config = {
	'global': {
		'nav_promo_1': {
			'units': [
				{
					'id': 'merch',
					'label': 'Merch',
					'url': '/wp-content/projects/creatives/merch/index.html?1',
					'conditions': [{
						'key': 'time',
						'match': ['2025-11-04', '2025-11-25']
					}]
				},
				{
					'id': 'charts',
					'label': 'Charts',
					'url': '/wp-content/projects/creatives/charts/index.html?1',
					'conditions': [{
						'key': 'time',
						'match': ['2025-11-04', '2025-11-25']
					}]
				}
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
		'hp_banner_promo': {
			'units': [
				{
					'id': 'end-of-year',
					'label': 'End of Year Promo',
					'url': '/wp-content/projects/creatives/donation/end-of-year/homepage/index.html?1',
					'conditions': [{
						'key': 'time',
						'match': ['2024-12-26', '2025-01-01']
					}]
				}
			]
		},
		'hp_promo_2': {
			'units': [
				{
					'id': 'merch',
					'label': 'Merch',
					'url': '/wp-content/projects/creatives/merch/index.html?1',
					'conditions': [{
						'key': 'time',
						'match': ['2025-11-04', '2025-11-25']
					}]
				}
			]
		}
	},
	'article': {
		'content': {
			'units': [
				{
					'id': 'mobile-sharetools',
					'url': '/wp-content/projects/creatives/mobile-sharetools/script.js'
				}
			]
		},
		'placement-1': {
			'units': [
				{
					'id': 'related',
					'url': '/wp-content/projects/creatives/recirc/related/script.js'
				},
				{
					'id': 'read-more',
					'url': '/wp-content/projects/creatives/recirc/read-more/script.js'
				},
				{
					'id': 'google-preferred-v1',
					'label': 'Google Preferred Source',
					'url': '/wp-content/projects/creatives/google-preferred/v1/script.js',
					'conditions': [
						{
							'key': 'environment',
							'match': ['dev', 'stag']
						},
						{
							'key': 'language',
							'match': ['-US', '-IN']	// Google's Preferred Source is only available in the U.S. and India
						},
					]
				},
				{
					'id': 'google-preferred-v2',
					'label': 'Google Preferred Source',
					'url': '/wp-content/projects/creatives/google-preferred/v2/script.js',
					'conditions': [
						{
							'key': 'environment',
							'match': ['dev', 'stag']
						},
						{
							'key': 'language',
							'match': ['-US', '-IN']	// Google's Preferred Source is only available in the U.S. and India
						},
					]
				},
			]
		},
		'placement-2': {
			'units': [
				{
					'id': 'rss',
					'label': 'RSS',
					'url': '/wp-content/projects/creatives/rss/script.js',
					'conditions': [{
						'key': 'referrer',
						'match': ['reddit.com', 'news.ycombinator.com']
					}]
				},
				{
					'id': 'merch',
					'label': 'Merch',
					'url': '/wp-content/projects/creatives/merch/index.html?1',
					'conditions': [{
						'key': 'time',
						'match': ['2025-11-04', '2025-11-25']
					}]
				},
				{
					'id': 'inline-newsletter__container--global',
					'url': '/wp-content/projects/creatives/newsletter/inline-newsletter/global-rebrand/script.js',
				}
			]
		},
		'placement-3': {
			'units': [
				{
					'id': 'charts',
					'label': 'Charts',
					'url': '/wp-content/projects/creatives/charts/index.html?1'
				},		
			]
		},
		'placement-4': {
			'units': [
				{
					'id': 'whatsapp',
					'url': '/wp-content/projects/creatives/whatsapp/script.js',
				}
			]
		},
		'placement-5': {
			'units': [
				{
					'id': 'photo-contest',
					'label': 'Photo Contest',
					'url': '/wp-content/projects/creatives/photo-contest/index.html?1',
					'conditions': [{
						'key': 'environment',
						'match': ['stag', 'dev']
					}]
				}
			]
		},
		'placement-6': {
			'units': [
				{
					'id': 'donation-2',
					'label': 'Donation Promo',
					'url': '/wp-content/projects/creatives/donation/donation-2/index.html?1',
					'conditions': [{
						'key': 'environment',
						'match': ['stag', 'dev']
					}]
				}
			]
		},
		'article_banner_promo': {
			'units': [
				{
					'id': 'end-of-year',
					'label': 'End of Year Promo',
					'url': '/wp-content/projects/creatives/donation/end-of-year/article/index.html?1',
					'conditions': [{
						'key': 'time',
						'match': ['2024-12-26', '2025-01-01']
					}]
				}
			]
		},
		'article_end_promo': {
			'units': [
				{
					'id': 'personalized-membership',
					'url': '/wp-content/projects/creatives/donation/sustainer/main.js',
					'conditions': [{
						'key': 'time',
						'match': ['2025-11-15', '2026-01-01']
					}]
				}
			]
		}
	}
};
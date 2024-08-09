<?php
$its_over = false;
if (!isset($_GET['key']) || $_GET['key'] !== '36biscuits') {
	$its_over = true;
}
?><html>
	<head>
		<meta name="viewport" content="width=device-width,user-scalable=no,initial-scale=1">
	</head>
	<body>
		<style>body * {text-align: center; width: 100%; font-family: Helvetica, sans-serif; }</style>
		<div style="font-size: 96px; margin-top: 40vh;">&nbsp;</div>
		<?php
			if ($its_over) { echo '<p>No. Bad. Bad. Don\'t do that again.</p>'; }
		?>
		<script>
		(function(){
			document.querySelector('div').innerHTML = '&#' + [ 9731, 8486, 9730, 9733, 9760, 9832, 9874, 9988, 9996, 10006 ].sort(function() {
				return .5 - Math.random();
			})[0] + ';'
		})()
		</script>
	</body>
</html>
<?php

if ($its_over) {
	exit();
}

/*

	Rest of Religion - Data Structure

	Generate JS and JSON file for RoR that will be used by:
	- Article header
	- Article navigation
	- Article footer
	- Landing Page
*/

/* Configuration */

$config = array(
	/*
	Series:
	Series (slug) to represent this project.
	*/
	'series' => 'rest-of-religion',

	/*
	Chapters:
	Tags (slug) used to denote and organize the stories into Chapters and
	to indicate from which Story the illustration should be taken from.
	*/
	'chapter-tags' => array(
		'book-of-ai'         => 'ai-pastors-take-pulpit',
		'book-of-vr'         => 'karachi-graveyard-goes-digital-vr',
		'book-of-influence'  => 'sulemsi',
		'book-of-apps'       => 'ai-injects-life-ancient-astrology-india',
		'book-of-unexpected' => 'tardigrades-take-tiny-steps-towards-sentience'
	),

	/*
	Religion:
	List of Labels to use if they match the Name of a Tag within a Story.
	*/
	'religion_terms' => array(
		'Christianity', 'Islam', 'Buddhism', 'Spirituality', 'Traditional'
	),

	/*
	Story Illustrations:
	Map the Slug of the Post to the Filename of custom image.
	Example:
	'image-name-1' results in relative path to large and small images
		"large": "\/wp-content\/projects\/2024\/rest-of-religion\/illustrations\/image-name-1.webp",
		"small": "\/wp-content\/projects\/2024\/rest-of-religion\/illustrations\/image-name-1-480.webp"
		(where "480" should reflect the width of the image - once decided upon)
	*/
	'story-images' => array(
		'ai-pastors-take-pulpit' => 'audio-bibles.webp',
		'robots-take-dream-analysis-age-data' => 'audio-bibles.webp',
		'ai-monks-offer-digital-dharma-stressful' => 'audio-bibles.webp',
		'ai-enters-classroom-religious-studies-hightech' => 'audio-bibles.webp',
		'ai-illustrates-quran-artistic-breakthrough-theological' => 'audio-bibles.webp',
		'karachi-graveyard-goes-digital-vr' => 'audio-bibles.webp',
		'sweeping-serenity-vr-app-offers-asmr' => 'audio-bibles.webp',
		'virtual-jannah-offers-glimpse-paradise' => 'audio-bibles.webp',
		'hajj-umrah-metaverse' => 'audio-bibles.webp',
		'google-maps-introduces-ar-qibla-finder' => 'audio-bibles.webp',
		'sulemsi' => 'audio-bibles.webp',
		'pefabiodemelo' => 'audio-bibles.webp',
		'fatherfielpareja' => 'audio-bibles.webp',
		'joseecattaneo' => 'audio-bibles.webp',
		'pastorjerryeze' => 'audio-bibles.webp',
		'halal-helpers-smartphone-apps-guide-muslims' => 'audio-bibles.webp',
		'smartphone-app-aims-take-guesswork-out' => 'audio-bibles.webp',
		'guiding-hands-digital-mufti' => 'audio-bibles.webp',
		'ai-injects-life-ancient-astrology-india' => 'audio-bibles.webp',
		'om-demand-aitailored-meditation-experiences' => 'audio-bibles.webp',
		'swine-take-flight-experts-baffled-rise' => 'audio-bibles.webp',
		'aquahorsing-makes-splash-competitive-swimming-world' => 'audio-bibles.webp',
		'tardigrades-take-tiny-steps-towards-sentience' => 'audio-bibles.webp',
		'bees-develop-surprising-fondness-frozen-treats' => 'audio-bibles.webp',
		'ape-appeal-takes-turn-mystical-rise' => 'audio-bibles.webp',
	),

	'destination_dir' => '/2024/rest-of-religion/'
);

/* Main Code */

$base_dir = $_SERVER['DOCUMENT_ROOT'];
$theme_dir = $base_dir . '/wp-content/themes/orbis';
require $base_dir . '/wp-load.php';

function get_custom_image($slug) {
	global $config;
	if (isset($config['story-images'][$slug])) {
		$path = "{$dir}/wp-content/projects{$config['destination_dir']}illustrations/{$config['story-images'][$slug]}";
		return array(
			'large' => $path . '.webp',
			'small' => $path . '-480.webp',
		);
	}
	return array();
}

$index_data = array(
	'title' => '',
	'link'  => '',
	'description' => '',
	'lastBuildDate' => '',
	'chapters' => array()
);

$is_series = term_exists( $config['series'], 'series' );
if ( !empty( $is_series )) {
	$series_info  = get_term_by('slug', $config['series'], 'series');

	$description = strip_shortcodes($series_info->description);
	$description = row_trim_to_nearest_word($description);

	$index_data['title'] = $series_info->name;
	$index_data['description'] = $series_info->description;
}

foreach ( $config['chapter-tags'] as $chapter_tag => $story_slug ) {
	$is_tag = term_exists( $chapter_tag, 'post_tag' );
	if ( !empty( $is_tag )) {
		$chapter_info  = get_term_by('slug', $chapter_tag, 'post_tag');
		if (!empty($chapter_info)) {

			$chapter_data = array(
				'id'          => $chapter_info->term_id,
				'name'        => $chapter_info->name,
				'slug'        => $chapter_info->slug,
				'description' => $chapter_info->description,
				'image'       => get_custom_image($story_slug),
				'items'       => array()
			);

			$query_params = array(
				'numberposts'	 => -1,
				'post_type'		 => 'post',
				'post_status'	 => 'publish',
				'posts_per_page' =>  5,
				'paged'			     =>  1,
				'orderby'        => 'post_date',
				'order'          => 'DESC',
				'tax_query'      => array(
					array(
						'taxonomy' => 'post_tag',
						'field'    => 'slug',
						'terms'    => $chapter_tag
					)
				)
			);

			$chapter_posts = get_posts( $query_params );

			foreach ( $chapter_posts as $chapter_post ) {

				$religion_label = '';

				$tags = wp_get_post_terms($chapter_post->ID, 'post_tag');
				if (!is_wp_error($tags) && !empty($tags)) {
					foreach ($tags as $tag) {
						if (in_array($tag->name, $config['religion_terms'])) {
							$religion_label = $tag->name;
							break;
						}
					}
				}

				$chapter_data['items'][] = array(
					'id'        => $chapter_post->ID,
					'title'     => $chapter_post->post_title,
					'slug'      => $chapter_post->post_name,
					'post_date' => $chapter_post->post_date,
					'religion'  => $religion_label,
					'image'     => get_custom_image($chapter_post->post_name)
				);
			}
		}

		$index_data['chapters'][] = $chapter_data;
	}
}

if (isset($config['destination_dir'])) {
	$dir = $base_dir . '/wp-content/projects' . $config['destination_dir'];
	if (ROW_SITE_ENV === 'PROD') {
		file_put_contents("{$dir}/navigation.json", json_encode($index_data));
		file_put_contents("{$dir}/navigation.js", 'const ror_nav = ' . json_encode($index_data) . ';');
	} else {
		file_put_contents("{$dir}/navigation.json", json_encode($index_data, JSON_PRETTY_PRINT));
		file_put_contents("{$dir}/navigation.js", 'const ror_nav = ' . json_encode($index_data, JSON_PRETTY_PRINT) . ';');
	}
}

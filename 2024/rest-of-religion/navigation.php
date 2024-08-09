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
	'series' => 'features',

	/*
	Chapters:
	Tags (slug) used to denote and organize the stories into Chapters and 
	to indicate from which Story the illustration should be taken from.
	*/
	'chapter-tags' => array(
		'gig-workers'  => 'behind-the-wall',
		'social-media' => 'the-global-gig-workers',
		'book-of-ai'   => 'behind-the-wall',
		'book-of-vr'   => 'preacher-emojis',
		'book-of-vr'   => 'the-global-gig-workers'
	),

	/*
	Religion:
	List of Labels to use if they match the Name of a Tag within a Story.
	*/
	'religion_terms' => array(
		'Christianity', 'Islam', 'Traditional'
	),

	/*
	Story Illustrations:
	Map the Slug of the Post to the Filename of custom image.
	Example:
	'image-name-1' results in relative path to large and small images
		"large": "\/wp-content\/projects\/2024\/rest-of-religion\/illustrations\/image-name-1.webp",
		"small": "\/wp-content\/projects\/2024\/rest-of-religion\/illustrations\/image-name-1-480.webp"
		(where "480" should reflect the width of the image - once devicded upon)
	*/
	'story-images' => array(
		'preacher-emojis'                                  => 'image-name-01',
		'buddhist-monk-tiktok-monastic-code'               => 'image-name-02',
		'behind-the-wall'                                  => 'image-name-04',
		'why-i-had-to-block-my-family-online'              => 'image-name-05',
		'artists-dream-of-becoming-digital-sticker-millionaires' => 'image-name-03',

		'newsletter-south-asia-gig-workers-worse-off'      => 'image-name-10',
		'global-gig-workers-ride-hailing-driver-ethiopia'  => 'image-name-17',
		'the-global-gig-workers'                           => 'image-name-19',
		'global-gig-workers-truck-driver-indonesia'        => 'image-name-20',
		'global-gig-workers-delivery-driver-south-korea'   => 'image-name-22',
		'artists-asia-digital-sticker-fortune'             => 'image-name-25',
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
				'description' => '',
				'image'       => get_custom_image($story_slug),
				'items'       => array()
			);

			$query_params = array(
				'numberposts'	 => -1,
				'post_type'		 => 'post',
				'post_status'	 => 'publish',
				'posts_per_page' =>  5,
				'paged'			 =>  1,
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

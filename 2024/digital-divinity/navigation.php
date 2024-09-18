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
	'series' => 'digital-divinity',

	/* Directory name */
	'destination_dir' => '/digital-divinity/',

	/*
	Chapters:
	Tags (slug) used to denote and organize the stories into Chapters and
	to indicate from which Story the illustration should be taken from.
	*/
	'chapter-tags' => array(
		'book-of-ai'              => 'divinity-ai-biblely',
		'book-of-altered-reality' => 'divinity-altered-reality-tomb-sweeping',
		'book-of-apps'            => 'divinity-apps-wooden-fish',
		'book-of-influence'       => 'divinity-influence-popmonkph',
		'book-of-unexpected'      => 'divinity-unexpected-tithing'
	),

	/*
	Religion:
	List of Labels to use if they match the Name of a Tag within a Story.
	*/
	'religion_terms' => array(
		'Christianity', 'Islam', 
		'Buddhism',     'Spirituality', 
		'Traditional',  'Jainism',
		'Hinduism'
	),

	/*
	Story Illustrations:
	Map the Slug of the Post to the Filename of custom image.
	Example:
	'image-name-1' results in relative path to large and small images
		"large": "\/wp-content\/projects\/2024\/digital-divinity\/assets\/illustrations\/image-name-1.webp",
		"small": "\/wp-content\/projects\/2024\/digital-divinity\/assets\/illustrations\/image-name-1-480.webp"
		(where "480" should reflect the width of the image - once decided upon)
	*/
	'story-images' => array(

	// Updated 09/18/2024
	// Intended slugs and image filesnames.
	// TODO: Rename files to drop the 'illustration-divinity-' part

		// Book of AI
		'divinity-ai-biblely'                         => '_placeholder_illustration-1',
		'divinity-ai-teachers'                        => '_placeholder_illustration-2',
		'divinity-ai-drawing'                         => '_placeholder_illustration-1',
		'divinity-ai-jaingpt'                         => '_placeholder_illustration-2',
		// Book of Altered Reality
		'divinity-altered-reality-tomb-sweeping'        => 'divinity-altered-reality-tomb-sweeping',
		'divinity-altered-reality-taiwan-temples'       => 'divinity-altered-reality-killed',
		'divinity-altered-reality-qibla-mapping'        => 'divinity-altered-reality-qibla-mapping',
		'divinity-altered-reality-muslim-gaming'        => 'divinity-altered-reality-muslim-gaming',
		'divinity-altered-reality-pilgrimage-simulator' => 'divinity-altered-reality-pilgrimage-simulator',
		// Book of Apps
		'divinity-apps-wooden-fish'                   => '_placeholder_illustration-1',
		'divinity-apps-halal-scanning'                  => 'divinity-apps-halal-scanning',
		'divinity-apps-dhikr'                           => 'divinity-apps-dhikr',
		'divinity-apps-moon-sighting'                   => 'divinity-apps-moon-sighting',
		// Book of Influence
		'divinity-influence-popmonkph'                => '_placeholder_illustration-1',
		'divinity-influence-sulemsi'                  => '_placeholder_illustration-2',
		'divinity-influence-osunsemiloreadetutu'      => '_placeholder_illustration-1',
		'divinity-influence-giacminhluat'             => '_placeholder_illustration-2',
		'divinity-influence-joseecattaneo'            => '_placeholder_illustration-1',
		// Book of Unexpected
		'divinity-unexpected-tithing'                   => 'divinity-unexpected-tithing',
		'divinity-unexpected-donations'               => '_placeholder_illustration-2',
		'divinity-unexpected-robot-elephants'         => '_placeholder_illustration-1',
		'divinity-unexpected-3d-temples'              => '_placeholder_illustration-2',
		'divinity-unexpected-nurflix'                 => '_placeholder_illustration-1',
	),
);

/* Main Code */

$base_dir = $_SERVER['DOCUMENT_ROOT'];
$theme_dir = $base_dir . '/wp-content/themes/orbis';
require $base_dir . '/wp-load.php';

function get_custom_image($slug) {
	global $config;
	if (isset($config['story-images'][$slug])) {
		$path = "/wp-content/projects/2024{$config['destination_dir']}assets/illustrations/{$config['story-images'][$slug]}";
		return array(
			'large' => $path . '.webp',
			'small' => $path . '-480.webp',
		);
	}
	return array();
}

function get_image_alt_text($post_id) {
	$image_id = get_post_thumbnail_id( $post_id );
	$alt_text = get_post_meta($image_id, '_wp_attachment_image_alt', true);
	return $alt_text;
}

$index_data = array(
	'title' => '',
	'link'  => '',
	'dek' => '',
	'description' => '',
	'lastBuildDate' => '',
	'chapters' => array()
);

$is_series = term_exists( $config['series'], 'series' );
if ( !empty( $is_series )) {
	$series_info  = get_term_by('slug', $config['series'], 'series');

	$dek = strip_shortcodes($series_info->description);

	$index_data['title'] = $series_info->name;
	$index_data['dek'] = $dek;
	$index_data['description'] = get_field( 'series_content', $series_info );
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
				'image'       => array(
					'srcs' => get_custom_image($story_slug)
				),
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
					'image'     => array(
						'srcs'      => get_custom_image($chapter_post->post_name),
						'alt_text'	=> get_image_alt_text($chapter_post->ID)
					)
				);

				if ($chapter_post->post_name === $story_slug) {
					$chapter_data['image']['alt_text'] = get_image_alt_text($chapter_post->ID);
				}
			}
		}

		$index_data['chapters'][] = $chapter_data;
	}
}

if (isset($config['destination_dir'])) {
	$dir = $base_dir . '/wp-content/projects/data' . $config['destination_dir'];
	if (!is_dir($dir)) {
    mkdir($dir, 0755, false);
	}
	if (ROW_SITE_ENV === 'PROD') {
		file_put_contents("{$dir}/navigation.json", json_encode($index_data));
		file_put_contents("{$dir}/navigation.js", 'const ror_nav = ' . json_encode($index_data) . ';');
	} else {
		file_put_contents("{$dir}/navigation.json", json_encode($index_data, JSON_PRETTY_PRINT));
		file_put_contents("{$dir}/navigation.js", 'const ror_nav = ' . json_encode($index_data, JSON_PRETTY_PRINT) . ';');
	}
	print "<p><a href=\"/wp-content/projects/data{$config['destination_dir']}/navigation.json\" target=\"_blank\">navigation.json</a></p>";
}
?>
</body>
</html>
<?php
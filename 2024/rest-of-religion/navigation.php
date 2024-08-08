<?php
/*

	Rest of Religion - Data Structure

	Generate JS and JSON file for RoR that will be used by:
	- Article header
	- Article navigation
	- Article footer
	- Landing Page
*/
if (!isset($_GET['key']) || $_GET['key'] !== '36biscuits') {
    exit('No. Bad. Bad. Don\'t do that again.');
}

$config = array(
	'series' => 'features',
	'tags' => array(
		'gig-workers',
		'social-media',
		// 'book-of-ai',
		// 'book-of-vr',
	),
	'religion_terms' => array(
		'Christianity', 'Islam', 'Traditional'
	),
	'destination_dir' => '/2024/rest-of-religion/'
);

$base_dir = $_SERVER['DOCUMENT_ROOT'];
$theme_dir = $base_dir . '/wp-content/themes/orbis';
require $base_dir . '/wp-load.php';


function get_chapter_tag_image( $img_id, $res_set = array()) {
	if ( !function_exists( 'tsf' ) ) {
		return array();
	}
	if (empty( $res_set ) ) {
		$res_set = array( '1600-16-09', '0400-01-X', '0600-01-X', '1000-01-X', '1600-01-X', '2800-01-X' );
	}

	$meta = get_post_meta( $img_id );
	$img_id = $meta['_social_image_id'][0] ?? $img_id;
	// return $id;

	$credit  = get_post_meta( $img_id, 'row_credit_name', true );
	$caption = wp_get_attachment_caption($img_id);
	$caption = htmlspecialchars($caption,ENT_COMPAT,'UTF-8');
	$image   = array();

	foreach( $res_set as $res ) {
		$src = wp_get_attachment_image_src( $img_id, $res );
		if ( isset($src[3]) ) {
			$url = $src[0];
			$image = array(
				'url'     => $url,
				'width'   => $src[1],
				'height'  => $src[2],
				'ext'     => substr($url, strrpos( $url, "." ) + 1),
				'caption' => $caption,
				'credit'  => $credit
			);
			break;
		}
	}

	if (isset($meta['_social_image_url'])) {
		$social_url = $meta['_social_image_url'][0];
		if ($social_url) {
			$image['url'] = $social_url;
		}
	}

	return $image;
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

foreach ( $config['tags'] as $chapter_tag ) {
	$is_tag = term_exists( $chapter_tag, 'post_tag' );
	if ( !empty( $is_tag )) {
		$chapter_info  = get_term_by('slug', $chapter_tag, 'post_tag');
		if (!empty($chapter_info)) {

			$chapter_data = array(
				'id'          => $chapter_info->term_id,
				'name'        => $chapter_info->name,
				'slug'        => $chapter_info->slug,
				'description' => '',
				'image'       => array(),
				'items'       => array()
			);

			if (function_exists( 'tsf' ) ) {
				$chapter_meta = tsf()->data()->plugin()->term()->get_meta( $chapter_info->term_id );
				$social_image_id = $chapter_meta['social_image_id'];
				$chapter_data['image'] = get_chapter_tag_image($social_image_id);
			}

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
	
				// print_r($chapter_post); exit;

				$chapter_data['items'][] = array(
					'id'        => $chapter_post->ID,
					'title'     => $chapter_post->post_title,
					'slug'      => $chapter_post->post_name,
					'post_date' => $chapter_post->post_date,
					'religion'  => $religion_label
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
?>
<html>
  <head>
	<meta name="viewport" content="width=device-width,user-scalable=no,initial-scale=1">
  </head>
  <body>
	<div style="font-size: 96px; text-align: center; width: 100%; margin-top: 40vh;">&nbsp;</div>
	<script>
	  (function(){
		document.querySelector('div').innerHTML = '&#' + [ 9731, 8486, 9730, 9733, 9760, 9832, 9874, 9988, 9996, 10006 ].sort(function() {
		  return .5 - Math.random();
		})[0] + ';'
	  })()
	</script>
  </body>
</html>
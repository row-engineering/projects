<?php
$expected_key = 'change-me';

if (!isset($_GET['key']) || $_GET['key'] == 'change-me' || $_GET['key'] !== $expected_key) {
	http_response_code(403);
	echo 'Sorry, Charlie—-your key doesn\'t work here.';
	exit;
}

$type = $_GET['type'] ?? null;
$content = $_GET['content'] ?? null;
$force_rebuild = !empty($type) && !empty($content);

if ($force_rebuild) {
	$paths = ["{$type}/{$content}.html"];
} else {
	$list_path = __DIR__ . '/list.json';
	if (!file_exists($list_path)) {
		echo "{$list_path} not found.";
		exit;
	}

	$paths = json_decode(file_get_contents($list_path), true);
	if (!$paths) {
		echo 'Invalid list.json';
		exit;
	}
}

foreach ($paths as $path) {
	// Directory is $barrier_type, filename is $barrier_content. e.g. half/v1.html
	$parts = explode('/', $path);
	if (count($parts) !== 2) {
		continue;
	}
	$barrier_type = $parts[0];
	$barrier_content = pathinfo($parts[1], PATHINFO_FILENAME);

	// Target filepath
	$target = __DIR__ . "/$barrier_type/$barrier_content.html";
	if (!$force_rebuild && file_exists($target)) {
		continue;
	}

	// Fetch template
	$template_path = __DIR__ . "/../../themes/orbis/template/barrier/$barrier_type.html";
	if (!file_exists($template_path)) {
		echo "Template not found: $template_path<br>";
		continue;
	}
	$template_html = file_get_contents($template_path);

	// Fetch content
	$content_path = __DIR__ . "/$barrier_type/$barrier_content/index.html";
	if (!file_exists($content_path)) {
		echo "Content not found: $content_path<br>";
		continue;
	}
	$content_html = file_get_contents($content_path);

	// Extract raw style, link, and script blocks from content HTML
	$styles_html = '';
	if (preg_match_all('#<style\b[^>]*>.*?</style>#si', $content_html, $style_matches)) {
		foreach ($style_matches[0] as $match) {
			$styles_html .= $match . "\n";
		}
	}
	if (preg_match_all('#<link\b[^>]*>#i', $content_html, $link_matches)) {
		foreach ($link_matches[0] as $match) {
			$styles_html .= $match . "\n";
		}
	}

	$scripts_html = '';
	if (preg_match_all('#<script\b[^>]*>.*?</script>#si', $content_html, $script_matches)) {
		foreach ($script_matches[0] as $match) {
			$scripts_html .= $match . "\n";
		}
	}

	// Remove style/link/script blocks from the raw content HTML before parsing
	$clean_content_html = preg_replace(
		[
			'#<style\b[^>]*>.*?</style>#si',
			'#<link\b[^>]*>#i',
			'#<script\b[^>]*>.*?</script>#si'
		],
		'',
		$content_html
	);

	// Extract the contents of the barrier nodes from the cleaned content HTML
	$content_a_html = '';
	$content_b_html = '';

	if (preg_match('#<div\b[^>]*class=["\"][^"\"]*barrier__content-a[^"\"]*["\"][^>]*>(.*?)</div>#is', $clean_content_html, $match_a)) {
		$content_a_html = $match_a[1];
	}
	if (preg_match('#<div\b[^>]*class=["\"][^"\"]*barrier__content-b[^"\"]*["\"][^>]*>(.*?)</div>#is', $clean_content_html, $match_b)) {
		$content_b_html = $match_b[1];
	}

	// Insert content HTML into the template placeholder nodes
	if ($content_a_html !== '') {
		$template_html = preg_replace_callback(
			'#(<div\b[^>]*class=["\"][^"\"]*barrier__content-a[^"\"]*["\"][^>]*>)(.*?)(</div>)#is',
			function ($matches) use ($content_a_html) {
				return $matches[1] . $matches[2] . $content_a_html . $matches[3];
			},
			$template_html,
			1
		);
	}

	if ($content_b_html !== '') {
		$template_html = preg_replace_callback(
			'#(<div\b[^>]*class=["\"][^"\"]*barrier__content-b[^"\"]*["\"][^>]*>)(.*?)(</div>)#is',
			function ($matches) use ($content_b_html) {
				return $matches[1] . $matches[2] . $content_b_html . $matches[3];
			},
			$template_html,
			1
		);
	}

	// Save the new HTML
	$final_html = $styles_html . $template_html . $scripts_html;
	file_put_contents($target, $final_html);

	echo "Created: $target<br>";
}

echo "Build complete<br>";

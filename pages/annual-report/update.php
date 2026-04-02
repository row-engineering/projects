<?php
/*

# Annual Report

Build local copy of SquareSpace hosted page.

https://restofworld.test/annual-report/
https://restofworld.test/wp-content/projects/pages/annual-report/update.php?key=oxfordcomma!!&page=<YEAR>

https://restofworld.test/wp-content/projects/pages/annual-report/code.js
https://restofworld.test/wp-content/projects/pages/annual-report/styles.js

This script will download the source HTML from the SquareSpace page and save it to a local file
within its own folder. It will also look for local CSS and JS within that folder
in case local changes are nesesary.

*/
date_default_timezone_set('America/New_York');

header('Content-type:text/html;charset=utf-8');
header('X-Clacks-Overhead: GNU Terry Pratchett');

class Annual_Report {

	public  $config = array();

	private $destination_dir = '';

	public function __construct() {

		$this->config = array(
			'env'             => $this->getEnv(),
			'source_host'     => 'https://sunfish-arugula-22c3.squarespace.com',
			'canonical_url'   => 'https://restofworld.org/annual-report',

			'password'        => 'oxfordcomma',

			'map' => array(
				'2025'  => array( /* /annual-report/2023/index.html */
					'index' => false,
					'dir'   => 2025,
					'css'   => false,
					'js'    => false,
					'pub'   => 'April 9, 2026'
				),
				/* PAST VERSIONS - keep disabled as their content has been hard-coded */
				// '2024'  => array( /* /annual-report/2024/index.html */
				// 	'index' => true,
				// 	'dir'   => 2024,
				// 	'css'   => true,
				// 	'js'    => true,
				// 	'pub'   => 'April 10, 2025'
				// ),
				// '2023'  => array( /* /annual-report/2023/index.html */
				// 	'index' => false,
				// 	'dir'   => 2023,
				// 	'css'   => false,
				// 	'js'    => false,
				// 	'pub'   => 'April 23, 2024'
				// ),
			),
		);

		$this->destination_dir = $this->manage_destination_dir();

		if ($this->config['env'] !== 'org') {
			$this->config['canonical_url'] = str_replace('org', $this->config['env'], $this->config['canonical_url']);
		}
	}

	public function run($options = array()) {

		$page = isset($_REQUEST['page']) ? $_REQUEST['page'] : $this->config['map'][0]['dir'];
		if (isset($this->config['map'][$page])) {

			$this->get_by_page( $this->config['map'][$page] );

		} else {
			echo "<p style=\"font:Arial, Helvetica;font-size:1.2em;\">Invalid year. Please try again.</p>";
		}
	}

	private function get_by_page($page = array()) {

		$dir      = $page['dir'];
		$is_index = $page['index'];

		$page_dest_dir = $this->destination_dir . $dir;
		if (!file_exists($page_dest_dir)) {
			mkdir($page_dest_dir, 0755, true);
		}

		$source_url = $this->config['source_host'] . '/' . $dir . '?password=' . $this->config['password'];

		$html = $this->getHTMLFromSource( $source_url );
		$html = $this->modifyHTML($html, $page);

		$this->saveHTMLToFile($html, $page_dest_dir . '/index.html');
		$this->saveHTMLToFile($html, './local.html');

		$link = $this->config['canonical_url'] . '/' . $dir . '/';

		if ($is_index) {
			$this->saveHTMLToFile(implode('', array(
				'<html><head><meta http-equiv="refresh" content="0; url=' . $link . '"></head></html>'
			)), $this->destination_dir . '/index.html');
		}

		echo "<p style=\"font:Arial, Helvetica;font-size:1.2em;\">Updated. <a href=\"{$link}\" target=\"_blank\">{$dir}</a></p>";
	}

	private function manage_destination_dir(){
		$tmp = explode('/wp-content/', dirname(__FILE__) );
		$dir = $tmp[0] . '/annual-report/';
		if (!is_dir($dir)) {
			mkdir($dir, 0755, false);
		}
		return $dir;
	}

	private function modifyHTML($html, $page) {
		$findReplaceList = array(
			'<link rel="preconnect" href="https://use.typekit.net" crossorigin>'     => "",
			'<link rel="preconnect" href="https://p.typekit.net" crossorigin>'       => "",
			'<script type="text/javascript">try{Typekit.load();}catch(e){}</script>' => "",

			"<!-- sunfish-arugula-22c3 -->" => "",
			$this->config['source_host'] => $this->config['canonical_url'],

			'ANNUAL-REPORT-LINKS'  => $this->generateImpactReportLinks($page['dir']),
			'IMPACT REPORTS LINKS' => $this->generateImpactReportLinks($page['dir']),
			'PUBLISH-DATE' => "Published {$page['pub']}",
			'PUBLISH DATE' => "Published {$page['pub']}",

			"    " => "",
			"   "  => "",
			"\n\n" => "",
		);

		// Don't index unless Production
		if ($this->config['env'] !== 'org') {
			$html = str_replace("</title>", "</title>\n<meta name='robots' content='noindex, nofollow' />", $html);
		}

		$base_path = '/wp-content/projects/pages/annual-report';

		if ($page['css']) {
			$html = str_replace("</head>", "<link rel=\"stylesheet\" type=\"text/css\" href=\"{$base_path}/{$page['dir']}/style.css\"></head>", $html);
		}

		if ($page['js']) {
			$html = str_replace("</body>", "<script href=\"{$base_path}/{$page['dir']}/main.js\"><script></body>", $html);
		}

		foreach ($findReplaceList as $find => $replace) {
			$html = str_replace($find, $replace, $html);
		}

		$html = $this->removeScriptByDomain($html, 'use.typekit.net');

		return $html;
	}

	private function generateImpactReportLinks($currentYear){
		$years = array_merge(array_keys($this->config['map']), [2024, 2023]);
		$links = array();
		foreach ($years as $year) {
			$active = ($year == $currentYear) ? 'current-year' : '';
			$links[] = "<a href=\"/annual-report/{$year}/\" class=\"annual-report-link {$active}\">{$year}</a>";
		}
		$linksHTML = 'IMPACT REPORTS: ' . implode(' ', $links);
		error_log(json_encode($links));
		return $linksHTML;
	}

	private function removeScriptByDomain($html, $domain){
		$pattern = '/<script[^>]*src="\/\/[^\/]*(typekit\.net)[^"]*"[^>]*>.*?<\/script>/i';
		$modifiedHtml = preg_replace($pattern, '', $html);
		return $modifiedHtml;
	}

	private function saveHTMLToFile($html, $destination) {
		file_put_contents($destination, $html);
	}

	private function getHTMLFromSource($url) {
		if (!preg_match('!^(http|https)://!i', $url)) {
			return array();
		}
		/* http://www.browser-info.net/useragents */
		$uas = array(
			"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/64.0.3282.186 Safari/537.36",
			"Mozilla/5.0 (Windows NT 6.1; WOW64; rv:12.0) Gecko/20100101 Firefox/12.0",
			"Mozilla/5.0 (X11; U; Linux x86_64; de; rv:1.9.2.8) Gecko/20100723 Ubuntu/10.04 (lucid) Firefox/3.6.8",
			"Mozilla/5.0 (Windows NT 5.1; rv:13.0) Gecko/20100101 Firefox/13.0.1",
			"Mozilla/5.0 (Windows NT 6.1; WOW64; rv:11.0) Gecko/20100101 Firefox/11.0",
			"Mozilla/5.0 (X11; U; Linux x86_64; de; rv:1.9.2.8) Gecko/20100723 Ubuntu/10.04 (lucid) Firefox/3.6.8",
			"Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.0; .NET CLR 1.0.3705)",
			"Mozilla/5.0 (Windows NT 5.1; rv:13.0) Gecko/20100101 Firefox/13.0.1"
		);
		$ua = $uas[array_rand($uas, 1)];
		$m = array();
		$ch = curl_init();
		curl_setopt($ch, CURLOPT_USERAGENT, $ua);
		curl_setopt($ch, CURLOPT_URL, $url);
		curl_setopt($ch, CURLOPT_HTTPHEADER, array (
			"Content-Type: text/xml; charset=utf-8",
			"Expect: 100-continue"
		));
		curl_setopt($ch, CURLOPT_COOKIEFILE, "data/cookie.txt");
		curl_setopt($ch, CURLOPT_COOKIEJAR,  "data/cookie.txt");
		curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
		curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
		curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 1200);
		$response = curl_exec($ch);
		curl_close($ch);

		return $response;
	}

	private function getEnv() {
		$hostname = $_SERVER['HTTP_HOST'];
		$parts = explode('.', $hostname);
		$tld = end($parts);
		return $tld;
	}
}

if (!isset($_REQUEST["key"]) || $_REQUEST["key"] !== "oxfordcomma!!" ) {
	print '<p style="font:Arial, Helvetica;font-size:1.2em;">Game Over. Insert another coin. Try a different key</p>';
	exit;
} else {
	$report = new Annual_Report;
	$report->run();
}

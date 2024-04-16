<?php
/*

# Impact Report

Build local copy of SquareSpace hosted page.

https://restofworld.test/impact-report/
https://restofworld.test/wp-content/projects/pages/impact-report/update.php?key=oxfordcomma!!

https://restofworld.test/wp-content/projects/pages/impact-report/code.js
https://restofworld.test/wp-content/projects/pages/impact-report/styles.js

*/
date_default_timezone_set('America/New_York');

header('Content-type:text/html;charset=utf-8');
header('X-Clacks-Overhead: GNU Terry Pratchett');

class Impact_Report {

	public function __construct() {

		$this->config = array(
			'env'             => $this->getEnv(),
			'source'          => 'https://sunfish-arugula-22c3.squarespace.com/?password=oxfordcomma',
			'canonical_url'   => 'https://restofworld.org/impact-report/',
			'destination_dir' => $this->manage_destination_dir(),
		);

		if ($this->config['env'] !== 'org') {
			$this->config['canonical_url'] = str_replace('org', $this->config['env'], $this->config['canonical_url']);
		}

	}

	public function run($options = array()) {

		$html = $this->getHTMLFromSource($this->config['source']);
		$html = $this->modifyHTML($html);

		$this->saveHTMLToFile($html, $this->config['destination_dir'] . 'index.html');
		$this->saveHTMLToFile($html, './local.html');

		echo "<p style=\"font:Arial, Helvetica;font-size:1.2em;\">Updated. <a href=\"{$this->config['canonical_url']}\" target=\"_blank\">Link</a></p>";
	}

	private function manage_destination_dir(){
		$tmp = explode('/wp-content/', dirname(__FILE__) );
		$dir = $tmp[0] . '/impact-report/';
		if (!is_dir($dir)) {
			mkdir($dir, 0755, false);
		}
		return $dir;
	}

	private function modifyHTML($html) {
		$findReplaceList = array(
			"    " => "",
			"\n\n" => "",
			"<!-- This is Squarespace. -->" => "",
			"https://sunfish-arugula-22c3.squarespace.com" => $this->config['canonical_url'],
		);

		// Don't index unless Production
		if ($this->config['env'] !== 'org') {
			$html = str_replace("</title>", "</title>\n<meta name='robots' content='noindex, nofollow' />", $html);
		}

		foreach ($findReplaceList as $find => $replace) {
			$html = str_replace($find, $replace, $html);
		}

		$html = $this->removeScriptByDomain($html, 'use.typekit.net');

		return $html;
	}

	private function removeScriptByDomain($html, $domain){
		// $pattern = '/<script[^>]*src="https?:\/\/[^\/]*(typekit\.net)[^"]*"[^>]*>.*?<\/script>/i';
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
	$impact = new Impact_Report;
	$impact->run();
}

<?php

/*************
 * FUNCTIONS *
 *************/

/**
 * Take in a one- or two-dimensional associative array and save as a CSV.
 *
 * Acceptable:
 * array(
 * 	'name' => 'Anna',
 * 	'animals' => array('Bear', 'Raccoon', 'Rattlesnake')
 * )
 *
 * Not acceptable:
 * array(
 * 	'name' => 'Anna',
 * 	'animals' => array(
 * 		'wild' => array(Bear', 'Raccoon', 'Rattlesnake'),
 * 		'pets' => array('Dog', 'Cat', 'Bird')
 * 	)
 * )
 *
 * @param 	array 		$data 			One- or two-dimensional associative array
 * @param 	string 		$filepath 	Path/filename to save under
 *
 * @return	null			Returns nothing.
 */
function save_json_to_csv($data, $filepath)
{
	$headers = array_keys($data[0]);
	$csv_file = fopen("$filepath.csv", 'w');
	fputcsv($csv_file, $headers);
	foreach ($data as $row) {
		foreach ( $row as $key => &$value ) {
			if ( gettype($value) === 'array' ) {
				$value = implode( ',', $value );
			}
		}
		fputcsv($csv_file, $row);
	}
	fclose($csv_file);
}

/**
 * Hit an API and return the response JSON.
 * Optionally run a callback to first modify the data.
 * Optionally save the data as a JSON and a CSV.
 *
 * @param 	string 		$base_url 			The API's base URL
 * @param 	array 		$query_params 	Params to append to query URL
 * @param 	string 		$auth_key 			Authorization token, passed as a header parameter
 * @param 	function 	$data_clean_fn 	Optional callback to tidy the data before it's returned/saved
 * @param 	bool 			$save 					Should the data be saved to JSON & CSV files?
 * @param 	string 		$filepath 			Path/filename to save under. Irrelevant if $save is set to false.
 *
 * @return	array			The API response, passed through data-cleaning function, if one was provided
 */
function fetch_api($base_url, $query_params, $auth_key, $data_clean_fn = null, $save = false, $filepath = 'response')
{
	$query_string = http_build_query($query_params);
	$query_url = $base_url . '?' . $query_string;

	$curl = curl_init($query_url);
	curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
	curl_setopt($curl, CURLOPT_HTTPHEADER, [
		'User-Agent: Bond',
		"X-Authentication-Token: $auth_key",
		'Content-Type: application/json'
	]);

	$response = curl_exec($curl);
	curl_close($curl);

	$response_json = json_decode($response, true);
	if (is_callable($data_clean_fn)) {
		$response_json = $data_clean_fn($response_json);
	}

	if ( $save ) {
		file_put_contents("$filepath.json", json_encode($response_json, JSON_UNESCAPED_UNICODE));
		save_json_to_csv($response_json, $filepath);
	}

	return $response_json;
}

$url = 'https://lumendatabase.org/notices/search.json';
$params = array(
	'recipient_name' => 'Twitter',
	'topics' => 'Court Order, Law Enforcement Request, Government Request',
	'sort_by' => 'date_received asc',
	'per_page' => 100,
	'page' => 1
);
$auth_key = 'NOT_TELLING';

function get_country ($row) {
	$countries = array('Afghanistan','Albania','Algeria','Andorra','Angola','Anguilla','Antigua & Barbuda','Argentina','Armenia','Aruba','Australia','Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bermuda','Bhutan','Bolivia','Bosnia & Herzegovina','Botswana','Brazil','British Virgin Islands','Brunei','Bulgaria','Burkina Faso','Burundi','Cambodia','Cameroon','Cape Verde','Cayman Islands','Chad','Chile','China','Colombia','Congo','Cook Islands','Costa Rica','Cote D Ivoire','Croatia','Cruise Ship','Cuba','Cyprus','Czech Republic','Denmark','Djibouti','Dominica','Dominican Republic','Ecuador','Egypt','El Salvador','Equatorial Guinea','Estonia','Ethiopia','Falkland Islands','Faroe Islands','Fiji','Finland','France','French Polynesia','French West Indies','Gabon','Gambia','Georgia','Germany','Ghana','Gibraltar','Greece','Greenland','Grenada','Guam','Guatemala','Guernsey','Guinea','Guinea Bissau','Guyana','Haiti','Honduras','Hong Kong','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Isle of Man','Israel','Italy','Jamaica','Japan','Jersey','Jordan','Kazakhstan','Kenya','Kuwait','Kyrgyz Republic','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Macau','Macedonia','Madagascar','Malawi','Malaysia','Maldives','Mali','Malta','Mauritania','Mauritius','Mexico','Moldova','Monaco','Mongolia','Montenegro','Montserrat','Morocco','Mozambique','Namibia','Nepal','Netherlands','Netherlands Antilles','New Caledonia','New Zealand','Nicaragua','Niger','Nigeria','Norway','Oman','Pakistan','Palestine','Panama','Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal','Puerto Rico','Qatar','Reunion','Romania','Russia','Rwanda','Saint Pierre & Miquelon','Samoa','San Marino','Satellite','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia','South Africa','South Korea','Korea', 'Spain','Sri Lanka','St Kitts & Nevis','St Lucia','St Vincent','St. Lucia','Sudan','Suriname','Swaziland','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania','Thailand','Timor L\'Este','Togo','Tonga','Trinidad & Tobago','Tunisia','Turkey','Turkmenistan','Turks & Caicos','Uganda','Ukraine','United Arab Emirates','United Kingdom','Uruguay','Uzbekistan','Venezuela','Vietnam','Virgin Islands (US)','Yemen','Zambia','Zimbabwe');

	$autogen_country = '';
	foreach ( $countries as $country ) {
		if ( strpos($row['title'], $country) > -1 || strpos($row['sender_name'], $country) > -1 ) {
			$autogen_country = $country;
			break;
		}
	}
	return $autogen_country;
}

$get_notices = function ($results) {
	$notices = $results['notices'];
	if ($notices) {
		$desired_keys = array('id', 'type', 'title', 'date_received', 'topics', 'sender_name', 'principal_name', 'recipient_name', 'action_taken');
		foreach ($notices as &$notice) {
			$keys = array_keys($notice);
			foreach ($keys as $key) {
				if (!in_array($key, $desired_keys)) {
					unset($notice[$key]);
				}
			}
			$notice['autogenCountry'] = get_country($notice);
		}
	}
	return $notices;
};

$batches = array(
	array(
		'range' => '21-10_22-04',
		'date_received_facet' => '1635292800000..1651017599999',	// 10/27/2021 GMT - 04/26/2022 GMT,
		'pages' => 4
	),
	array(
		'range' => '22-04_22-10',
		'date_received_facet' => '1651017600000..1666828799999',	// 04/27/2022 GMT - 10/26/2022 GMT,
		'pages' => 6
	),
	array(
		'range' => '22-10_23-04',
		'date_received_facet' => '1666828800000..1682553599999',	// 10/27/2022 GMT - 04/26/2023 GMT,
		'pages' => 10
	),
);

$full_response = array();

foreach( $batches as $batch ) {
	$params['date_received_facet'] = $batch['date_received_facet'];

	$batch_response = array();
	$page = 1;
	$max_pages = $batch['pages'];
	while ($page <= $max_pages) {
		$params['page'] = $page;
		$batch_response = array_merge($batch_response, fetch_api($url, $params, $auth_key, $get_notices, false));
		sleep(1);
		$page++;
	}

	$date_range = $batch['range'];

	file_put_contents("2023/lumen-twitter-elon/data/twitter-complaints-$date_range.json", json_encode($batch_response, JSON_UNESCAPED_UNICODE));
	save_json_to_csv($batch_response, "2023/lumen-twitter-elon/data/twitter-complaints-$date_range");

	$full_response = array_merge($full_response, $batch_response);
}

file_put_contents('2023/lumen-twitter-elon/data/twitter-complaints-all-tidied.json', json_encode($full_response, JSON_UNESCAPED_UNICODE));
save_json_to_csv($full_response, '2023/lumen-twitter-elon/data/twitter-complaints-all-tidied');

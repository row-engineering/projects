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

/************
 * API CALL *
 ************/

$url = 'https://lumendatabase.org/notices/search.json';
$params = array(
	'topics' => 'Court Order, Law Enforcement Request, Government Request',
	'sort_by' => 'date_received asc',
	'per_page' => 100,
	'page' => 1
);
$auth_key = 'NOT_TELLING';

function get_country ($row) {
	$countries = array(
		'Afghanistan' 			=> array('Afghanistan'),
		'Albania' 					=> array('Albania'),
		'Algeria' 					=> array('Algeria'),
		'Andorra' 					=> array('Andorra'),
		'Angola' 						=> array('Angola'),
		'Anguilla' 					=> array('Anguilla'),
		'Antigua & Barbuda' => array('Antigua & Barbuda'),
		'Argentina' 				=> array('Argentina'),
		'Armenia' 					=> array('Armenia'),
		'Aruba' 						=> array('Aruba'),
		'Australia' 				=> array('Australia'),
		'Austria' 					=> array('Austria'),
		'Azerbaijan' 				=> array('Azerbaijan'),
		'Bahamas' 					=> array('Bahamas'),
		'Bahrain' 					=> array('Bahrain'),
		'Bangladesh' 				=> array('Bangladesh'),
		'Barbados' 					=> array('Barbados'),
		'Belarus' 					=> array('Belarus'),
		'Belgium' 					=> array('Belgium'),
		'Belize' 						=> array('Belize'),
		'Benin' 						=> array('Benin'),
		'Bermuda' 					=> array('Bermuda'),
		'Bhutan' 						=> array('Bhutan'),
		'Bolivia' 					=> array('Bolivia'),
		'Bosnia & Herzegovina'	=> array('Bosnia & Herzegovina'),
		'Botswana' 					=> array('Botswana'),
		'Brazil' 						=> array('Brazil', 'Brasil'),
		'Brunei' 						=> array('Brunei'),
		'Bulgaria' 					=> array('Bulgaria'),
		'Burkina Faso' 			=> array('Burkina Faso'),
		'Burundi' 					=> array('Burundi'),
		'Cambodia' 					=> array('Cambodia'),
		'Cameroon' 					=> array('Cameroon'),
		'Cape Verde' 				=> array('Cape Verde'),
		'Cayman Islands' 		=> array('Cayman Islands'),
		'Chad' 							=> array('Chad'),
		'Chile' 						=> array('Chile'),
		'China' 						=> array('China'),
		'Colombia' 					=> array('Colombia'),
		'Congo' 						=> array('Congo'),
		'Cook Islands' 			=> array('Cook Islands'),
		'Costa Rica' 				=> array('Costa Rica'),
		'Cote D Ivoire' 		=> array('Cote D Ivoire'),
		'Croatia' 					=> array('Croatia'),
		'Cuba' 							=> array('Cuba'),
		'Cyprus' 						=> array('Cyprus'),
		'Czech Republic' 		=> array('Czech Republic'),
		'Denmark' 					=> array('Denmark'),
		'Djibouti' 					=> array('Djibouti'),
		'Dominican Republic'	=> array('Dominican Republic'),
		'Dominica' 					=> array('Dominica'),
		'Ecuador' 					=> array('Ecuador'),
		'Egypt' 						=> array('Egypt'),
		'El Salvador' 			=> array('El Salvador'),
		'Equatorial Guinea' => array('Equatorial Guinea'),
		'Estonia' 					=> array('Estonia'),
		'Ethiopia' 					=> array('Ethiopia'),
		'Falkland Islands' 	=> array('Falkland Islands'),
		'Faroe Islands' 		=> array('Faroe Islands'),
		'Fiji' 							=> array('Fiji'),
		'Finland' 					=> array('Finland'),
		'France' 						=> array('France'),
		'French Polynesia' 	=> array('French Polynesia'),
		'French West Indies'	=> array('French West Indies'),
		'Gabon' 						=> array('Gabon'),
		'Gambia' 						=> array('Gambia'),
		'Georgia' 					=> array('Georgia'),
		'Germany' 					=> array('Germany', 'Landesgericht'),
		'Ghana' 						=> array('Ghana'),
		'Gibraltar' 				=> array('Gibraltar'),
		'Greece' 						=> array('Greece'),
		'Greenland' 				=> array('Greenland'),
		'Grenada' 					=> array('Grenada'),
		'Guam' 							=> array('Guam'),
		'Guatemala' 				=> array('Guatemala'),
		'Guernsey' 					=> array('Guernsey'),
		'Guinea Bissau' 		=> array('Guinea Bissau'),
		'Guinea' 						=> array('Guinea'),
		'Guyana' 						=> array('Guyana'),
		'Haiti' 						=> array('Haiti'),
		'Honduras' 					=> array('Honduras'),
		'Hong Kong' 				=> array('Hong Kong'),
		'Hungary' 					=> array('Hungary'),
		'Iceland' 					=> array('Iceland'),
		'India' 						=> array('India'),
		'Indonesia' 				=> array('Indonesia'),
		'Iran' 							=> array('Iran'),
		'Iraq' 							=> array('Iraq'),
		'Ireland' 					=> array('Ireland'),
		'Isle of Man' 			=> array('Isle of Man'),
		'Israel' 						=> array('Israel'),
		'Italy' 						=> array('Italy'),
		'Jamaica' 					=> array('Jamaica'),
		'Japan' 						=> array('Japan'),
		'Jersey' 						=> array('Jersey'),
		'Jordan' 						=> array('Jordan'),
		'Kazakhstan' 				=> array('Kazakhstan'),
		'Kenya' 						=> array('Kenya'),
		'Kuwait' 						=> array('Kuwait'),
		'Kyrgyz Republic' 	=> array('Kyrgyz Republic'),
		'Laos' 							=> array('Laos'),
		'Latvia' 						=> array('Latvia'),
		'Lebanon' 					=> array('Lebanon'),
		'Lesotho' 					=> array('Lesotho'),
		'Liberia' 					=> array('Liberia'),
		'Libya' 						=> array('Libya'),
		'Liechtenstein' 		=> array('Liechtenstein'),
		'Lithuania' 				=> array('Lithuania'),
		'Luxembourg' 				=> array('Luxembourg'),
		'Macau' 						=> array('Macau'),
		'Macedonia' 				=> array('Macedonia'),
		'Madagascar' 				=> array('Madagascar'),
		'Malawi' 						=> array('Malawi'),
		'Malaysia' 					=> array('Malaysia'),
		'Maldives' 					=> array('Maldives'),
		'Mali' 							=> array('Mali'),
		'Malta' 						=> array('Malta'),
		'Mauritania' 				=> array('Mauritania'),
		'Mauritius' 				=> array('Mauritius'),
		'Mexico' 						=> array('Mexico'),
		'Moldova' 					=> array('Moldova'),
		'Monaco' 						=> array('Monaco'),
		'Mongolia' 					=> array('Mongolia'),
		'Montenegro' 				=> array('Montenegro'),
		'Montserrat' 				=> array('Montserrat'),
		'Morocco' 					=> array('Morocco'),
		'Mozambique' 				=> array('Mozambique'),
		'Namibia' 					=> array('Namibia'),
		'Nepal' 						=> array('Nepal'),
		'Netherlands Antilles'	=> array('Netherlands Antilles'),
		'Netherlands' 			=> array('Netherlands'),
		'New Caledonia' 		=> array('New Caledonia'),
		'New Zealand' 			=> array('New Zealand'),
		'Nicaragua' 				=> array('Nicaragua'),
		'Nigeria' 					=> array('Nigeria'),
		'Niger' 						=> array('Niger'),
		'Norway' 						=> array('Norway'),
		'Oman' 							=> array('Oman'),
		'Pakistan' 					=> array('Pakistan'),
		'Palestine' 				=> array('Palestine'),
		'Panama' 						=> array('Panama'),
		'Papua New Guinea' 	=> array('Papua New Guinea'),
		'Paraguay' 					=> array('Paraguay'),
		'Peru' 							=> array('Peru'),
		'Philippines' 			=> array('Philippines'),
		'Poland' 						=> array('Poland'),
		'Portugal' 					=> array('Portugal'),
		'Puerto Rico' 			=> array('Puerto Rico'),
		'Qatar' 						=> array('Qatar'),
		'Reunion' 					=> array('Reunion'),
		'Romania' 					=> array('Romania'),
		'Russia' 						=> array('Russia', 'Roscomnadzor', 'Roskomnadzor'),
		'Rwanda' 						=> array('Rwanda'),
		'Saint Pierre & Miquelon' => array('Saint Pierre & Miquelon'),
		'Samoa' 						=> array('Samoa'),
		'San Marino' 				=> array('San Marino'),
		'Satellite' 				=> array('Satellite'),
		'Saudi Arabia' 			=> array('Saudi Arabia'),
		'Senegal' 					=> array('Senegal'),
		'Serbia' 						=> array('Serbia'),
		'Seychelles' 				=> array('Seychelles'),
		'Sierra Leone' 			=> array('Sierra Leone'),
		'Singapore' 				=> array('Singapore'),
		'Slovakia' 					=> array('Slovakia'),
		'Slovenia' 					=> array('Slovenia'),
		'South Africa' 			=> array('South Africa'),
		'South Korea' 			=> array('South Korea', 'S.Korea', 'S. Korea', 'Republic of Korea'),
		'North Korea' 			=> array('North Korea'),
		'Spain' 						=> array('Spain'),
		'Sri Lanka' 				=> array('Sri Lanka'),
		'St Kitts & Nevis' 	=> array('St Kitts & Nevis'),
		'St Lucia' 					=> array('St Lucia'),
		'St Vincent' 				=> array('St Vincent'),
		'St. Lucia' 				=> array('St. Lucia'),
		'Sudan' 						=> array('Sudan'),
		'Suriname' 					=> array('Suriname'),
		'Swaziland' 				=> array('Swaziland'),
		'Sweden' 						=> array('Sweden'),
		'Switzerland' 			=> array('Switzerland'),
		'Syria' 						=> array('Syria'),
		'Taiwan' 						=> array('Taiwan'),
		'Tajikistan' 				=> array('Tajikistan'),
		'Tanzania' 					=> array('Tanzania'),
		'Thailand' 					=> array('Thailand'),
		'Timor L\'Este' 		=> array('Timor L\'Este'),
		'Togo' 							=> array('Togo'),
		'Tonga' 						=> array('Tonga'),
		'Trinidad & Tobago' => array('Trinidad & Tobago'),
		'Tunisia' 					=> array('Tunisia'),
		'Turkey' 						=> array('Turkey'),
		'Turkmenistan' 			=> array('Turkmenistan'),
		'Turks & Caicos' 		=> array('Turks & Caicos'),
		'Uganda' 						=> array('Uganda'),
		'Ukraine' 					=> array('Ukraine'),
		'United Arab Emirates' => array('United Arab Emirates'),
		'United Kingdom' 		=> array('United Kingdom'),
		'Uruguay' 					=> array('Uruguay'),
		'Uzbekistan' 				=> array('Uzbekistan'),
		'Venezuela' 				=> array('Venezuela'),
		'Vietnam' 					=> array('Vietnam'),
		'US Virgin Islands' => array('Virgin Islands (US)', 'Virgin Islands of the US', 'Virgin Islands of the United States'),
		'British Virgin Islands'	=> array('British Virgin Islands', 'Virgin Islands'),
		'Yemen' 						=> array('Yemen'),
		'Zambia' 						=> array('Zambia'),
		'Zimbabwe'					=> array('Zimbabwe'),
	);

	$autogen_country = '';
	foreach ( $countries as $country_name => $variations ) {
		foreach ( $variations as $country ) {
			if ( 
				preg_match( "/(?:^|\b|$)$country(?:^|\b|$)/i", $row['title'] ) || 
				preg_match( "/(?:^|\b|$)$country(?:^|\b|$)/i", $row['sender_name'] ) || 
				preg_match( "/(?:^|\b|$)$country(?:^|\b|$)/i", $row['principal_name'] ) 
			) {
				$autogen_country = $country_name;
				break;
			}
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
			$notice['autogen_country'] = get_country($notice);
		}
	}
	return $notices;
};

$batches = array(
	array(
		'range' => '1-1_4-30',
		'date_received_facet' => '1640995200000..1651363199999',	// January 1, 2022 GMT - April 30, 2022 GMT
		'pages' => 51
	),
	array(
		'range' => '5-1_8-31',
		'date_received_facet' => '1651363200000..1661990399999',	// May 1, 2022 GMT - August 31, 2022 GMT
		'pages' => 62
	),
	array(
		'range' => '9-1_12-31',
		'date_received_facet' => '1661990400000..1672531199999',	// September 1, 2022 GMT - December 31, 2022 GMT
		'pages' => 81
	),
	array(
		'range' => '1-1-23_5-1-23',
		'date_received_facet' => '1672531200000..1682985599999',	// January 1, 2023 GMT - May 1, 2023 GMT
		'pages' => 71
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

	file_put_contents("2023/lumen-court-orders-2022/data/results--$date_range.json", json_encode($batch_response, JSON_UNESCAPED_UNICODE));
	save_json_to_csv($batch_response, "2023/lumen-court-orders-2022/data/results--$date_range");

	$full_response = array_merge($full_response, $batch_response);
}

file_put_contents('2023/lumen-court-orders-2022/data/results--all-tidied.json', json_encode($full_response, JSON_UNESCAPED_UNICODE));
save_json_to_csv($full_response, '2023/lumen-court-orders-2022/data/results--all-tidied');
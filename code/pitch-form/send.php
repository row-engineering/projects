<?php
/*
	pitch-form/send.php

	Accept data from a form submission, then:
	- Ensure the required fields are not empty
	- Post it to a Google form
	- Indicate success or failure (and if so, why) in JSON response

	ToDo:
	- Create common send.php to be used for all AJAX requests
*/

date_default_timezone_set('America/New_York');
header('Content-type:application/json;charset=utf-8');

class PitchForm {

	public function __construct() {
		$this->formId = "1FAIpQLSc4dcYcPUWGJdPcW2jB1ezoxvDwTGIP08iJELeiXrhn0QbhkA";
		$this->status = array(
			'status'  => 200,
			'message' => 'ok'
		);
	}

	function run() {

		$formData = $this->getFormData();

		if (!empty( $formData )) {
			$this->post( array(
				"entry.1025649530" => $formData[ 'name' ],
				"entry.1930428120" => $formData[ 'email' ],
				"entry.2045354981" => $formData[ 'location' ],
				"entry.1850209880" => $formData[ 'pitch' ],
				"entry.1590478456" => $formData[ 'focus' ],
				"entry.1364913435" => $formData[ 'importance' ],
				"entry.324613757"  => $formData[ 'contacts' ],
				"entry.1273893366" => $formData[ 'headline' ],
				"entry.298881526"  => $formData[ 'excerpt' ],
				"entry.1221603065" => $formData[ 'length' ],
				"entry.966785548"  => $formData[ 'visual' ]
			) );
			$this->status['message'] = 'Thank you for pitching us. We review pitches every Monday and our editors will be in touch within a week if we like your idea.';
		} else {
			$this->status = array(
				'status'  => 412,
				'message' => 'Please make sure you have filled out all the required fields.'
			);
		}

		print json_encode( $this->status, JSON_PRETTY_PRINT );
	}

	function getFormData() {
		$name 			= isset( $_REQUEST['name'] ) 				? 	htmlspecialchars( $_REQUEST['name'] ) 			: false;
		$email 			= isset( $_REQUEST['email'] ) 			? 	htmlspecialchars( $_REQUEST['email'] ) 			: false;
		$location 	= isset( $_REQUEST['location'] ) 		? 	htmlspecialchars( $_REQUEST['location'] )   : false;
		$pitch 			= isset( $_REQUEST['pitch'] )   		? 	htmlspecialchars( $_REQUEST['pitch'] )   		: false;
		$focus 			= isset( $_REQUEST['focus'] )   		? 	htmlspecialchars( $_REQUEST['focus'] )   		: false;
		$importance = isset( $_REQUEST['importance'] ) 	? 	htmlspecialchars( $_REQUEST['importance'] )	: false;
		$contacts 	= isset( $_REQUEST['contacts'] )   	? 	htmlspecialchars( $_REQUEST['contacts'] ) 	: false;
		$headline 	= isset( $_REQUEST['headline'] )  	? 	htmlspecialchars( $_REQUEST['headline'] )  	: false;
		$excerpt 		= isset( $_REQUEST['excerpt'] ) 		? 	htmlspecialchars( $_REQUEST['excerpt'] ) 		: false;
		$length 		= isset( $_REQUEST['length'] ) 			? 	htmlspecialchars( $_REQUEST['length'] ) 		: false;
		$visual 		= isset( $_REQUEST['visual'] )  		? 	htmlspecialchars( $_REQUEST['visual'] )  		: '';

		if ( !$name || !$email || !$location || !$pitch || !$headline || !$excerpt || !$length || !$importance || !$contacts ) {
			$form_data = array();
		} else {
			$form_data = array(
				'name' 				=> $name,
				'email'  			=> $email,
				'location'    => $location,
				'pitch'    		=> $pitch,
				'focus'    		=> $focus,
				'importance'	=> $importance,
				'contacts'    => $contacts,
				'headline'   	=> $headline,
				'excerpt' 		=> $excerpt,
				'length'  		=> $length,
				'visual'   		=> $visual
			);
		}

		return $form_data;
	}

	function post( $data = array() ) {
		$curl = curl_init( "https://docs.google.com/forms/d/e/" . $this->formId . "/formResponse" );
		curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
		curl_setopt($curl, CURLOPT_CONNECTTIMEOUT, 30);
		curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, false);
		curl_setopt($curl, CURLOPT_FOLLOWLOCATION, 1);
		curl_setopt($curl, CURLOPT_POST, true);
		curl_setopt($curl, CURLOPT_POSTFIELDS, $data);

		$result = curl_exec($curl);
		if (curl_errno( $curl )) {
			$this->status = array(
				'status'  => curl_errno( $curl ),
				'message' => curl_error( $curl )
			);
		}

		curl_close($curl);
	}
}

$form = new PitchForm;
$r = $form->run();

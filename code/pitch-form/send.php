<?php
/*
	/projects/code/pitch-form/send.php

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
				"entry.966785548"  => $formData[ 'visual' ],

				"entry.1784457696" => $formData[ 'link1' ],
				"entry.823324470"  => $formData[ 'link2' ],
				"entry.1937525348" => $formData[ 'link3' ]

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
		$name 		= isset( $_REQUEST['name'] ) 		? 	htmlspecialchars( $_REQUEST['name'] ) 		: '';
		$email 		= isset( $_REQUEST['email'] ) 		? 	htmlspecialchars( $_REQUEST['email'] ) 		: '';
		$location 	= isset( $_REQUEST['location'] ) 	? 	htmlspecialchars( $_REQUEST['location'] )   : '';
		$pitch 		= isset( $_REQUEST['pitch'] )   	? 	htmlspecialchars( $_REQUEST['pitch'] )   	: '';
		$focus 		= isset( $_REQUEST['focus'] )   	? 	htmlspecialchars( $_REQUEST['focus'] )   	: '';
		$importance = isset( $_REQUEST['importance'] ) 	? 	htmlspecialchars( $_REQUEST['importance'] )	: '';
		$contacts 	= isset( $_REQUEST['contacts'] )   	? 	htmlspecialchars( $_REQUEST['contacts'] ) 	: '';
		$headline 	= isset( $_REQUEST['headline'] )  	? 	htmlspecialchars( $_REQUEST['headline'] )  	: '';
		$excerpt 	= isset( $_REQUEST['excerpt'] ) 	? 	htmlspecialchars( $_REQUEST['excerpt'] ) 	: '';
		$length 	= isset( $_REQUEST['length'] ) 		? 	htmlspecialchars( $_REQUEST['length'] ) 	: '';
		$visual 	= isset( $_REQUEST['visual'] )  	? 	htmlspecialchars( $_REQUEST['visual'] )  	: '';
		$link1	 	= isset( $_REQUEST['link1'] )  	? 	htmlspecialchars( $_REQUEST['link1'] )  	: '';
		$link2	 	= isset( $_REQUEST['link2'] )  	? 	htmlspecialchars( $_REQUEST['link2'] )  	: '';
		$link3	 	= isset( $_REQUEST['link3'] )  	? 	htmlspecialchars( $_REQUEST['link3'] )  	: '';

		if ( !$name || !$email || !$location || !$pitch || !$headline ) {
			$form_data = array();
		} else {
			$form_data = array(
				'name'		=> $name,
				'email'		=> $email,
				'location'	=> $location,
				'pitch'		=> $pitch,
				'focus'		=> $focus,
				'importance' => $importance,
				'contacts'	=> $contacts,
				'headline'	=> $headline,
				'excerpt'	=> $excerpt,
				'length'	=> $length,
				'visual'	=> $visual,
				'link1'	=> $link1,
				'link2'	=> $link2,
				'link3'	=> $link3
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

		$this->status = $data;

		curl_close($curl);
	}
}

$form = new PitchForm;
$r = $form->run();

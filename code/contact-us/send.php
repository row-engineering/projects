<?php
/*
	contact-us/send.php

	Accept data from a form submission, then:
	- Ensure at least the main text field is not empty
	- Email it
	- Indicate success or failure (and if so, why) in JSON response

	ToDo:
	- Explore email based alternative...
*/

date_default_timezone_set('America/New_York');
header('Content-type:application/json;charset=utf-8');


class Form {

    public function __construct() { 
		$this->formId = "1FAIpQLSeKn_NQRegTKRxelof3kylua4kSjnslyt8SbjIzrQJAErR43Q";
		$this->status = array(
			'status'  => 200,
			'message' => 'ok'
		);
    }

    function run($options = array()) {

		$response = array();
		$formData = $this->getFormData();

		if (!empty( $formData )) {

			if (empty( $formData[ 'message' ] )) {
				$this->status = array(
					'status'  => 412,
					'message' => 'noop'
				);
			} else {

/*
entry.227087392
entry.826834111
entry.1706596808
fvv
draftResponse
pageHistory
fbzx

ROW Contact Form
Email Address
Message
Source
undefined
*/


				$this->post( array(
					"entry.227087392"  => $formData[ 'email' ],
					"entry.826834111"  => $formData[ 'message' ],
					"entry.1706596808" => $formData[ 'source' ]
				) );

				$this->status = array(
					'status'  => 200,
					'message' => 'Success'
				);
			}

		} else {
			$this->status = array(
				'status'  => 412,
				'message' => 'Missing form data'
			);
		}

		print json_encode( $this->status, JSON_PRETTY_PRINT );
	}

	function getFormData() {
		return array(
			'email'   => isset( $_REQUEST['contact-email'] )   ? htmlspecialchars( $_REQUEST['contact-email'] )   : '',
			'message' => isset( $_REQUEST['contact-message'] ) ? htmlspecialchars( $_REQUEST['contact-message'] ) : '',
			'source'  => isset( $_REQUEST['contact-source'] )  ? htmlspecialchars( $_REQUEST['contact-source'] )  : '',
		);
	}

	// function getFormData() {
	// 	$feedbackText = isset( $_REQUEST['feedback'] ) ? htmlspecialchars( $_REQUEST['feedback'] ) : '';
	// 	if (empty( $feedbackText )) {
	// 		return array();
	// 	}
	// 	return array(
	// 		'feedback' => $feedbackText,
	// 		'contact'  => isset( $_REQUEST['contact'] ) ? htmlspecialchars( $_REQUEST['contact'] ) : '',
	// 		'name'     => isset( $_REQUEST['name'] )    ? htmlspecialchars( $_REQUEST['name'] )    : '',
	// 		'extra'    => isset( $_REQUEST['extra'] )   ? htmlspecialchars( $_REQUEST['extra'] )   : '',
	// 		'source'   => isset( $_REQUEST['source'] )  ? htmlspecialchars( $_REQUEST['source'] )  : ''
	// 	);
	// }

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

$form = new Form;
$r = $form->run();

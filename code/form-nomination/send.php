<?php
/*
	form-nomination/send.php

	Accept data from a form submission, then:
	- Ensure the required fields are not empty
	- Post it to a Google form
	- Indicate success or failure (and if so, why) in JSON response

	ToDo:
	- Create common send.php to be used for all AJAX requests

	Nomination Form and Spreadsheet:

	//https://docs.google.com/forms/u/0/d/e/1FAIpQLSfB1FclFCyYjqTzs6A8NUg14g6GxyUR58Y5k4-UYk0LFXeh8Q/formResponse

	Spreadsheet:
	https://docs.google.com/spreadsheets/d/1NecMH6wlUwAdjircLZD5nj2rNgA4wllnH5P6gFCgwwQ/edit

		CSV:
		https://docs.google.com/spreadsheets/d/e/2PACX-1vRE2Kq7XHSTN6MnVCf8-MvKz2Js0hZAh8SjDIlARRNMOqjP5XAvItsXrtBG1now1Mna93byomZA8faN/pub?gid=1273038065&single=true&output=csv

	Form:
	
	Direct Link: 
		https://docs.google.com/forms/d/1HB2kU2UkdEullIyp8J48wlG0DTXPlJjCVrg77_U8wuc/edit

	Form Submission Link:
		https://docs.google.com/forms/d/e/1FAIpQLSfB1FclFCyYjqTzs6A8NUg14g6GxyUR58Y5k4-UYk0LFXeh8Q/formResponse

	Javscript:
	// var els = document.querySelectorAll('form input, form textarea');
	// for (var i=0; i<els.length; i++) {
  	// 	console.log( els[i].name, els[i].getAttribute('aria-label') );
	// }

*/

date_default_timezone_set('America/New_York');
//header('Content-type:application/json;charset=utf-8');

class NominationForm {

	public function __construct() {
		$this->formId = "1FAIpQLSfB1FclFCyYjqTzs6A8NUg14g6GxyUR58Y5k4-UYk0LFXeh8Q";
		$this->status = array(
			'status'  => 200,
			'message' => 'ok'
		);
	}

	function run() {

		$formData = $this->getFormData();

		if (!empty( $formData )) {
			$this->post( array(

// entry.2038815037 Name
// entry.1229752718 Email
// entry.1523638807 Type
// entry.224221703 Company Name
// entry.110039893 Company Website
// entry.1960790634 Location
// entry.783917498 Product
// entry.1176780063 Product Notes
// entry.1019263647 Additional Info Leadership
// entry.494841743 Additional Info Investors
// entry.1143713985 Additional Details
// entry.938295727 Contact
// entry.1698034507 Receive Newsletter
// entry.407914233 Information 1
// entry.2114987589 Information 2

				"entry.2038815037" => $formData[ 'name' ],
				"entry.1229752718" => $formData[ 'email' ],
				"entry.1523638807" => $formData[ 'type' ],
				"entry.224221703"  => $formData[ 'company-name' ],
				"entry.110039893"  => $formData[ 'company-website' ],
				"entry.1960790634" => $formData[ 'location' ],
				"entry.783917498"  => $formData[ 'product' ],
				"entry.1176780063" => $formData[ 'product-notes' ],
				"entry.1019263647" => $formData[ 'info-leadership' ],
				"entry.494841743"  => $formData[ 'info-investors' ],
				"entry.1143713985" => $formData[ 'details' ],
				"entry.938295727"  => $formData[ 'contact' ],
				"entry.1698034507" => $formData[ 'newsletter' ],
				"entry.407914233"  => $formData[ 'info-1' ],
				"entry.2114987589" => $formData[ 'info-2' ],
			) );
			$this->status['message'] = 'Thank you for your submission.';

			$this->status['debug'] = $formData;
		
		} else {
			$this->status = array(
				'status'  => 412,
				'message' => 'Please make sure you have filled out all the required fields.'
			);
		}

		print json_encode( $this->status, JSON_PRETTY_PRINT );
	}

	function getFormData() {
	
		$name 		= isset( $_REQUEST['name'] ) 		? htmlspecialchars( $_REQUEST['name'] ) 	: false;
		$email 		= isset( $_REQUEST['email'] ) 		? htmlspecialchars( $_REQUEST['email'] ) 	: false;
		$type 		= isset( $_REQUEST['type'] ) 		? htmlspecialchars( $_REQUEST['type'] ) 	: false;
		$companyName    = isset( $_REQUEST['company-name'] ) ? htmlspecialchars( $_REQUEST['company-name'] )    : false;
		$companyWebsite = isset( $_REQUEST['company-website'] ) ? htmlspecialchars( $_REQUEST['company-website'] ) : false;
		$location 	    = isset( $_REQUEST['location'] ) 	? htmlspecialchars( $_REQUEST['location'] ) : false;
		$product 		= isset( $_REQUEST['product'] )   	    ? htmlspecialchars( $_REQUEST['product'] )   	: false;
		$productNotes   = isset( $_REQUEST['product-notes'] )   ? htmlspecialchars( $_REQUEST['product-notes'] )   	: false;
		$infoLeadership = isset( $_REQUEST['info-leadership'] ) ? htmlspecialchars( $_REQUEST['info-leadership'] ): false;
		$infoInvestors 	= isset( $_REQUEST['info-investors'] )  ? htmlspecialchars( $_REQUEST['info-investors'] ) : false;
		$details 	    = isset( $_REQUEST['details'] )  	    ? htmlspecialchars( $_REQUEST['details'] ) : false;
		$contact 	    = isset( $_REQUEST['contact'] ) 	    ? htmlspecialchars( $_REQUEST['contact'] ) 	: false;
		$newsletter 	= isset( $_REQUEST['newsletter'] ) 		? htmlspecialchars( $_REQUEST['newsletter'] ) 	: false;
		$info1 	        = isset( $_REQUEST['info-1'] ) 		? htmlspecialchars( $_REQUEST['info-1'] ) 	: false;
		$info2 	        = isset( $_REQUEST['info-2'] ) 		? htmlspecialchars( $_REQUEST['info-2'] ) 	: false;

		if ( !$name || !$email || !$location || !$companyName || !$companyWebsite || !$product || !$contact ) {
			$form_data = array();
		} else {
			$form_data = array(
				'name' 				=> $name,
				'email'  			=> $email,
				'type'              => $type,
				'location'          => $location,
				'company-name'      => $companyName,
				'company-website'   => $companyWebsite,
				'product'    		=> $product,
				'product-notes'     => $productNotes,
				'info-leadership'	=> $infoLeadership,
				'info-investors'    => $infoInvestors,
				'details'   	    => $details,
				'contact' 		    => $contact,
				'newsletter'  		=> $newsletter,
				'info-1'            => $info1,
				'info-2'            => $info2,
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

$form = new NominationForm;
$r = $form->run();

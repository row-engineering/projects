const questions = [
	{
		question: 'What is this thing?',
		image: 'image-1.png',
		answers: [
			{ text: 'period underwear', correct: false },
			{ text: 'a pair of cycling shorts', correct: true },
			{ text: 'a gardening tool', correct: false },
			{ text: 'a sex toy', correct: false }
		],
		explanation: {
			image: 'image-1-2.jpg',
			text: 'These <a href="https://www.temu.com/uk/padded-cycling-sports-shorts-breathable-high-stretch-seamless-skinny-yoga-sports-biker-shorts-womens-activewear-g-601099512489936.html?is_back=1" target="_blank">padded cycling shorts</a> feature in online ads for the shopping platform, which has led <a href="https://www.mumsnet.com/talk/_chat/4821054-weird-fetish-temu-ads" target="_blank">some internet users</a> to wonder why they’re being advertised fetish wear. The listing for this product claims the shorts “reduce saddle pain” owing to the strategic padding.'
		}
	},
	{
		question: 'What about this one?',
		image: 'image-2.png',
		answers: [
			{ text: 'a padded toilet seat', correct: false },
			{ text: 'a baby chair', correct: false },
			{ text: 'a desk pillow', correct: true },
			{ text: 'a child’s pool toy', correct: false }
		],
		explanation: {
			image: 'image-2-2.jpg',
			text: 'Fold away this “<a href="https://www.temu.com/uk/desk-pillow-for-napping-office-pillow-for-supporting-the-waist-when-reading-and-learning-napping-pillow-suitable-for-office-school-and-library-g-601099516814963.html?is_back=1&no_cache_id=14pp8" target="_blank">desk pillow</a>” into your backpack, then simply whip it out when you’re tired of working, faceplant into the foam headrest, and enjoy a quick nap. There appears to be something of a mini-trend for desk pillows on Temu, with other options offering “<a href="https://www.temu.com/uk/desk-nap-pillow-memory-foam-neck-pillpw-for-office-or-student-memory-foam-school-and-office-supplies-g-601099518740270.html" target="_blank">pneumatic lifting</a>” or an <a href="https://www.temu.com/uk/custom-logo-foldable-desk-side-travel-pillows-relieve-neck-foam-nap-pillow-sleeping-pillow-for-office-rest-lunch-break-with-fan-g-601099522431125.html" target="_blank">in-built fan</a>.'
		}
	},
	{
		question: 'And this?',
		image: 'image-3.png',
		answers: [
			{ text: 'a shower cap for one ear', correct: true },
			{ text: 'a medical dressing', correct: false },
			{ text: 'a contraceptive', correct: false },
			{ text: 'a professional cover for food', correct: false }
		],
		explanation: {
			text: 'Temu is full of beauty hacks you never knew you needed, including these <a target="_blank" href="https://www.temu.com/uk/100pcs-waterproof-ear-covers-shower-ear-covers-clear-disposable-ear-protectors-for-bathing-hair-dying-salon-g-601099518626555.html">disposable waterproof ear covers</a>, intended to keep your ears dry when you wash or dye your hair. It doesn’t take much searching to find products that play to more problematic beauty ideals, including <a target="_blank" href="https://www.temu.com/search_result.html?search_key=skin%20whitening&search_method=user">skin whitening cosmetics</a> and <a target="_blank" href="https://www.temu.com/search_result.html?search_key=mono%20eyelids&search_method=user&refer_page_el_sn=200010&srch_enter_source=top_search_entrance_13554&_x_ads_channel=google&_x_ads_sub_channel=shopping&_x_login_type=Google&_x_vst_scene=adg&_x_ns_sku_id=17592189872228&_x_gmc_account=647900107&_x_ads_account=5532219654&_x_ads_set=19979171654&_x_ads_id=149186212538&_x_ads_creative_id=655041372474&_x_ns_source=g&_x_ns_gclid=CjwKCAjw2K6lBhBXEiwA5RjtCSmr-SG3hhJgkoZMQ_DIWpUjyYSQYqYc3jOXbVaIhQE8UC8NR4Z3OhoCwH0QAvD_BwE&_x_ns_placement=&_x_ns_match_type=&_x_ns_ad_position=&_x_ns_product_id=17592189872228&_x_ns_target=&_x_ns_devicemodel=&_x_ns_wbraid=CjgKCAjwtamlBhBHEigA6T5M7OaPMn21clrG2cgMYHGqfvRrbbtX8FP9OgKlgsKD4KstG-0fGgKTGA&_x_ns_gbraid=0AAAAAo4mICFLG9KxQg_ROzsK_I4tVoAfo&_x_ns_targetid=pla-2087466265393&_x_tou_fang_tmpl_subj=ph9_ph9basesubj&refer_page_name=adver-tmpl-ph9&refer_page_id=13554_1693401730846_jlsk55xlax&refer_page_sn=13554&_x_sessn_id=fa1n9l6w7s">eyelid tape</a>.'
		}
	},
]

export default questions
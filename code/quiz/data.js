const questions = [
	{
		question: 'What is this thing?',
		image: {
			src: 'image-1.png',
			alt: 'A person with hairy legs wears what look like a pair of short black shorts with squishy pink material in the crotch region.'
		},
		answers: [
			{ text: 'instant butt-lift underwear', correct: false },
			{ text: 'a pair of cycling shorts', correct: true },
			{ text: 'a portable cushion', correct: false },
			{ text: 'a sex toy', correct: false }
		],
		explanation: {
			image: {
				src: 'image-1-2.jpg'
			},
			text: 'Photos of these <a href="https://www.temu.com/uk/padded-cycling-sports-shorts-breathable-high-stretch-seamless-skinny-yoga-sports-biker-shorts-womens-activewear-g-601099512489936.html">cycling shorts</a>, shown inside out with their pink padding on full display, have featured prominently in Temu’s online ads. This has led <a href="https://www.mumsnet.com/talk/_chat/4821054-weird-fetish-temu-ads">some internet users</a> to wonder why they’re being advertised fetish wear. The pink is not visible on the outside, making them less scandalous than they may first appear. The listing claims the shorts “reduce saddle pain” owing to the strategic padding, but <em>Rest of World</em> found the level of cushioning insufficient to ward off cycle-induced discomfort.'
		}
	},
	{
		question: 'How about this?',
		image: {
			src: 'image-2.png',
			alt: 'A ring of blue plastic is propped up at a 45 degree angle. The ring is covered in foam padding.'
		},
		answers: [
			{ text: 'a padded toilet seat', correct: false },
			{ text: 'a baby chair', correct: false },
			{ text: 'a desk pillow', correct: true },
			{ text: 'a children’s pool toy', correct: false }
		],
		explanation: {
			image: {
				src: 'image-2-2.jpg'
			},
			text: 'Fold away this <a href="https://www.temu.com/uk/desk-pillow-for-napping-office-pillow-for-supporting-the-waist-when-reading-and-learning-napping-pillow-suitable-for-office-school-and-library-g-601099516814963.html?is_back=1&amp;no_cache_id=14pp8">desk pillow</a> into your backpack, then simply whip it out when you’re tired of working, face-plant into the foam headrest, and enjoy a quick nap. <em>Rest of World</em>’s tester rated the experience highly, praising the memory foam-like material and forehead support. “In a Chinese work setting where napping after lunch is common, I completely see people using this,” they said. There appears to be something of a minitrend for desk pillows on Temu, with other options offering “<a href="https://www.temu.com/uk/desk-nap-pillow-memory-foam-neck-pillpw-for-office-or-student-memory-foam-school-and-office-supplies-g-601099518740270.html">pneumatic lifting,</a>” or a <a href="https://www.temu.com/uk/custom-logo-foldable-desk-side-travel-pillows-relieve-neck-foam-nap-pillow-sleeping-pillow-for-office-rest-lunch-break-with-fan-g-601099522431125.html">built-in fan</a>.'
		}
	},
	{
		question: 'Can you identify this item?',
		image: {
			src: 'image-3.png',
			alt: 'A pair of hands pull open a small, transparent plastic object. It looks like a very small plastic bag with an elasticated rim.'
		},
		answers: [
			{ text: 'a shower cap for one ear', correct: true },
			{ text: 'a medical dressing', correct: false },
			{ text: 'a contraceptive', correct: false },
			{ text: 'a protective cover for food', correct: false }
		],
		explanation: {
			image: {
				src: 'image-3-2.jpg'
			},
			text: 'Temu is full of beauty hacks you never knew you needed, including these <a href="https://www.temu.com/uk/100pcs-waterproof-ear-covers-shower-ear-covers-clear-disposable-ear-protectors-for-bathing-hair-dying-salon-g-601099518626555.html">disposable waterproof ear covers</a>, intended to keep your ears dry when you wash or dye your hair. Although unconvinced of their need, <em>Rest of World</em> found the ear shower cap surprisingly comfortable, with extra points for the unexpected ASMR experience when water hit the plastic cover.'
		}
	},
	{
		question: 'What are these?',
		image: {
			src: 'image-4.png',
			alt: 'A colorful pair of glasses features hinges that allow the lenses to flip downwards.'
		},
		answers: [
			{ text: 'glasses for applying makeup', correct: true },
			{ text: 'an updated take on a monocle', correct: false },
			{ text: 'safety goggles', correct: false },
			{ text: 'blue-light blocking glasses', correct: false }
		],
		explanation: {
			image: {
				src: 'image-4-2.jpg'
			},
			text: 'The idea, as demonstrated by a model in photos accompanying the listing, is that you can flip one lens of <a href="https://www.temu.com/uk/1pc-2-in-1-makeup-reading-glasses-magnifying-flip-down-cosmetic-readers-eye-makeup-glasses-for-women-g-601099519688174.html">these reading glasses</a> down and apply makeup to that eye, while still enjoying +1.50 magnification in the other eye, presumably to better admire your handiwork as you go. But <em>Rest of World</em> found that wearing the glasses just made everything blurry — not ideal when aiming for the perfect eyeliner flick.'
		}
	},
	{
		question: 'Bet you don’t know what this is!',
		image: {
			src: 'image-5.png',
			alt: 'A hand holds a blob of sticky-looking yellow goo.'
		},
		answers: [
			{ text: 'Slime (the kids’ toy)', correct: false },
			{ text: 'a stress ball', correct: false },
			{ text: 'sealant for use in DIY projects', correct: false },
			{ text: 'a dust remover', correct: true }
		],
		explanation: {
			image: {
				src: 'image-5-2.jpg'
			},
			text: 'Another Temu ad find, this goo is designed to <a href="https://www.temu.com/uk/car-dust-dirt-cleaning-gel-super-clean-mud-80g-clay-laptop-computer-keyboard-cleaning-tool-home-cleaner-dust-remover-g-601099517023420.html">collect dust in hard-to-reach places</a>, such as the crevices in computers or car interiors. The dust sticks to the gel, leaving a clean surface. Or that’s the idea, anyway — <em>Rest of World</em> found that, while the goo was very fun to play with, it wasn’t great at picking up dust from a computer keyboard nor even from a desk. It mostly just left a distinct chemical smell.'
		}
	},
	{
		question: 'Now how about this thing?',
		image: {
			src: 'image-6.png',
			alt: 'Two silver rings are attached to each other by a serrated wire.'
		},
		answers: [
			{ text: 'an item of jewelry', correct: false },
			{ text: 'a cheese wire', correct: false },
			{ text: 'a portable handsaw', correct: true },
			{ text: 'a theft-proof wallet chain', correct: false }
		],
		explanation: {
			image: {
				src: 'image-6-2.jpg'
			},
			text: 'Pocket-sized survival tools are another niche on Temu. This <a href="https://www.temu.com/uk/portable-survival-hand-saw-360-degree-rotation-four-strand-wire-saw-stainless-steel-wire-saw-outdoor-edc-saw-equipment-g-601099520901334.html">portable handsaw</a> is intended for sawing through branches should you find yourself in an emergency requiring some ad-hoc tree surgeon skills. <em>Rest of World</em> cannot attest to any life-saving capabilities; our attempts to saw a cardboard box were incredibly awkward, although that may have partly been due to the design leaving no hands free to steady the object being sawed.'
		}
	},
]

export default questions
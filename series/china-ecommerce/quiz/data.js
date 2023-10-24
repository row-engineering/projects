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
			text: 'Photos of these <a href="https://www.temu.com/uk/padded-cycling-sports-shorts-breathable-high-stretch-seamless-skinny-yoga-sports-biker-shorts-womens-activewear-g-601099512489936.html">cycling shorts</a>, shown inside out with their pink padding on full display, have featured prominently in Temu’s online ads. This has led <a href="https://www.mumsnet.com/talk/_chat/4821054-weird-fetish-temu-ads">some internet users</a> to wonder why they’re being advertised fetish wear. The pink is not visible on the outside, making them less scandalous than they may first appear. The listing claims the shorts “reduce saddle pain” owing to the strategic padding, but <em>Rest of World</em> found the level of cushioning insufficient to ward off cycle-induced discomfort.'
		}
	},
	{
		question: 'How about this?',
		image: 'image-2.png',
		answers: [
			{ text: 'a padded toilet seat', correct: false },
			{ text: 'a baby chair', correct: false },
			{ text: 'a desk pillow', correct: true },
			{ text: 'a children’s pool toy', correct: false }
		],
		explanation: {
			image: 'image-2-2.jpg',
			text: 'Fold away this <a href="https://www.temu.com/uk/desk-pillow-for-napping-office-pillow-for-supporting-the-waist-when-reading-and-learning-napping-pillow-suitable-for-office-school-and-library-g-601099516814963.html?is_back=1&amp;no_cache_id=14pp8">desk pillow</a> into your backpack, then simply whip it out when you’re tired of working, face-plant into the foam headrest, and enjoy a quick nap. <em>Rest of World</em>’s tester rated the experience highly, praising the memory foam-like material and forehead support. “In a Chinese work setting where napping after lunch is common, I completely see people using this,” they said. There appears to be something of a minitrend for desk pillows on Temu, with other options offering “<a href="https://www.temu.com/uk/desk-nap-pillow-memory-foam-neck-pillpw-for-office-or-student-memory-foam-school-and-office-supplies-g-601099518740270.html">pneumatic lifting,</a>” or a <a href="https://www.temu.com/uk/custom-logo-foldable-desk-side-travel-pillows-relieve-neck-foam-nap-pillow-sleeping-pillow-for-office-rest-lunch-break-with-fan-g-601099522431125.html">built-in fan</a>.'
		}
	},
	{
		question: 'Can you identify this item?',
		image: 'image-3.png',
		answers: [
			{ text: 'a shower cap for one ear', correct: true },
			{ text: 'a medical dressing', correct: false },
			{ text: 'a contraceptive', correct: false },
			{ text: 'a protective cover for food', correct: false }
		],
		explanation: {
			image: 'image-3-2.jpg',
			text: 'Temu is full of beauty hacks you never knew you needed, including these <a href="https://www.temu.com/uk/100pcs-waterproof-ear-covers-shower-ear-covers-clear-disposable-ear-protectors-for-bathing-hair-dying-salon-g-601099518626555.html">disposable waterproof ear covers</a>, intended to keep your ears dry when you wash or dye your hair. Although unconvinced of their need, <em>Rest of World</em> found the ear shower cap surprisingly comfortable, with extra points for the unexpected ASMR experience when water hit the plastic cover.'
		}
	},
	{
		question: 'What are these?',
		image: 'image-4.png',
		answers: [
			{ text: 'glasses for applying makeup', correct: true },
			{ text: 'an updated take on a monocle', correct: false },
			{ text: 'safety goggles', correct: false },
			{ text: 'blue-light blocking glasses', correct: false }
		],
		explanation: {
			image: 'image-4-2.jpg',
			text: 'The idea, as demonstrated by a model in photos accompanying the listing, is that you can flip one lens of <a href="https://www.temu.com/uk/1pc-2-in-1-makeup-reading-glasses-magnifying-flip-down-cosmetic-readers-eye-makeup-glasses-for-women-g-601099519688174.html">these reading glasses</a> down and apply makeup to that eye, while still enjoying +1.50 magnification in the other eye, presumably to better admire your handiwork as you go. But <em>Rest of World</em> found that wearing the glasses just made everything blurry — not ideal when aiming for the perfect eyeliner flick.'
		}
	},
	{
		question: 'Bet you don’t know what this is!',
		image: 'image-5.png',
		answers: [
			{ text: 'Slime (the kids’ toy)', correct: false },
			{ text: 'a stress ball', correct: false },
			{ text: 'sealant for use in DIY projects', correct: false },
			{ text: 'a dust remover', correct: true }
		],
		explanation: {
			image: 'image-5-2.jpg',
			text: 'Another Temu ad find, this goo is designed to <a href="https://www.temu.com/uk/car-dust-dirt-cleaning-gel-super-clean-mud-80g-clay-laptop-computer-keyboard-cleaning-tool-home-cleaner-dust-remover-g-601099517023420.html">collect dust in hard-to-reach places</a>, such as the crevices in computers or car interiors. The dust sticks to the gel, leaving a clean surface. Or that’s the idea, anyway — <em>Rest of World</em> found that, while the goo was very fun to play with, it wasn’t great at picking up dust from a computer keyboard nor even from a desk. It mostly just left a distinct chemical smell.'
		}
	},
	{
		question: 'Now how about this thing?',
		image: 'image-6.png',
		answers: [
			{ text: 'an item of jewelry', correct: false },
			{ text: 'a cheese wire', correct: false },
			{ text: 'a portable handsaw', correct: true },
			{ text: 'a theft-proof wallet chain', correct: false }
		],
		explanation: {
			image: 'image-6-2.jpg',
			text: 'Pocket-sized survival tools are another niche on Temu. This <a href="https://www.temu.com/uk/portable-survival-hand-saw-360-degree-rotation-four-strand-wire-saw-stainless-steel-wire-saw-outdoor-edc-saw-equipment-g-601099520901334.html">portable handsaw</a> is intended for sawing through branches should you find yourself in an emergency requiring some ad-hoc tree surgeon skills. <em>Rest of World</em> cannot attest to any life-saving capabilities; our attempts to saw a cardboard box were incredibly awkward, although that may have partly been due to the design leaving no hands free to steady the object being sawed.'
		}
	},
	{
		question: 'What about this right here?',
		image: 'image-7.png',
		answers: [
			{ text: 'a tardigrade plush toy', correct: true },
			{ text: 'a Halloween decoration', correct: false },
			{ text: 'an anatomical model', correct: false },
			{ text: 'a novelty hat', correct: false }
		],
		explanation: {
			image: 'image-7-2.jpg',
			text: 'This unnervingly flesh-colored plushy object is actually a <a href="https://www.temu.com/uk/25cm-9-8-cute-tardigrade-plush-toy-soft-stuffed-animal-toy-lovely-water-bear-insect-doll-for-kids-educational-toy-boys-birthday-gift-g-601099511997444.html">stuffed toy of a tardigrade</a> — a microscopic organism that can <a href="https://www.theguardian.com/science/2021/mar/20/tardigrades-natures-great-survivors">survive extreme conditions</a>, including the vacuum of space. The listing describes it as an educational toy. It divided opinion at <em>Rest of World</em>, variably evoking feelings of love or disgust. Our tester offered a balanced review: “Fairly cute for something without a face.”'
		}
	},
	{
		question: 'What is Temu trying to sell here?',
		image: 'image-8.png',
		answers: [
			{ text: 'a replacement sex doll part', correct: false },
			{ text: 'a device to practice tattooing on', correct: true },
			{ text: 'a device to practice kissing on', correct: false },
			{ text: 'a lipstick mannequin', correct: false }
		],
		explanation: {
			image: 'image-8-2.jpg',
			text: 'This may look like a horror film prop, but it’s actually sold as a model for makeup artists to <a href="https://www.temu.com/uk/open-mouth-silicone-lips-practice-skin-with-teeth-for-makeup-tattoo-artists-lip-makeup-tattoo-practice-g-601099514566533.html">practice lip tattooing</a>. The silicone material apparently has the “elasticity of human lips” and is meant to feel realistic.<em> </em>After gingerly poking the creepy disembodied lips, <em>Rest of World</em> disagreed, finding them almost sticky and not at all skin-like.'
		}
	},
	{
		question: 'And what is this?',
		image: 'image-9.png',
		answers: [
			{ text: 'a washing machine', correct: true },
			{ text: 'a salad spinner', correct: false },
			{ text: 'a humidifier', correct: false },
			{ text: 'a waterproof loudspeaker', correct: false }
		],
		explanation: {
			image: 'image-9-2.jpg',
			text: 'Another life hack-style product, this is a <a href="https://www.temu.com/uk/small-semi-turbine-underwear-washer-usb-electric-portable-mini-home-travel-clothes-washing-machine-g-601099522617643.html">travel washing machine</a>. Place in a bucket of water along with your underwear and the USB-chargeable turbine spins, emulating a light spin cycle. All of that sounds amazing, but who is traveling with a bucket?'
		}
	},
]

export default questions
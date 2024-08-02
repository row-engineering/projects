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
	{
		question: 'What about this right here?',
		image: {
			src: 'image-7.png',
			alt: 'A beige-colored stuffed toy has eight legs and some sort of proboscis protruding from the front. It has no facial features.'
		},
		answers: [
			{ text: 'a tardigrade plush toy', correct: true },
			{ text: 'a Halloween decoration', correct: false },
			{ text: 'an anatomical model', correct: false },
			{ text: 'a novelty hat', correct: false }
		],
		explanation: {
			image: {
				src: 'image-7-2.jpg'
			},
			text: 'This unnervingly flesh-colored plushy object is actually a <a href="https://www.temu.com/uk/25cm-9-8-cute-tardigrade-plush-toy-soft-stuffed-animal-toy-lovely-water-bear-insect-doll-for-kids-educational-toy-boys-birthday-gift-g-601099511997444.html">stuffed toy of a tardigrade</a> — a microscopic organism that can <a href="https://www.theguardian.com/science/2021/mar/20/tardigrades-natures-great-survivors">survive extreme conditions</a>, including the vacuum of space. The listing describes it as an educational toy. It divided opinion at <em>Rest of World</em>, variably evoking feelings of love or disgust. Our tester offered a balanced review: “Fairly cute for something without a face.”'
		}
	},
	{
		question: 'What is Temu trying to sell here?',
		image: {
			src: 'image-8.png',
			alt: 'A piece of flesh-colored silicone features a pair of realistic-looking lips and teeth.'
		},
		answers: [
			{ text: 'a replacement sex doll part', correct: false },
			{ text: 'a device to practice tattooing on', correct: true },
			{ text: 'a device to practice kissing on', correct: false },
			{ text: 'a lipstick mannequin', correct: false }
		],
		explanation: {
			image: {
				src: 'image-8-2.jpg'
			},
			text: 'This may look like a horror film prop, but it’s actually sold as a model for makeup artists to <a href="https://www.temu.com/uk/open-mouth-silicone-lips-practice-skin-with-teeth-for-makeup-tattoo-artists-lip-makeup-tattoo-practice-g-601099514566533.html">practice lip tattooing</a>. The silicone material apparently has the “elasticity of human lips” and is meant to feel realistic.<em> </em>After gingerly poking the creepy disembodied lips, <em>Rest of World</em> disagreed, finding them almost sticky and not at all skin-like.'
		}
	},
	{
		question: 'And what is this?',
		image: {
			src: 'image-9.png',
			alt: 'A round, white, plastic device with a red band around the centre. It has some holes and ridges on the top.'
		},
		answers: [
			{ text: 'a washing machine', correct: true },
			{ text: 'a salad spinner', correct: false },
			{ text: 'a humidifier', correct: false },
			{ text: 'a waterproof loudspeaker', correct: false }
		],
		explanation: {
			image: {
				src: 'image-9-2.jpg'
			},
			text: 'Another life hack-style product, this is a <a href="https://www.temu.com/uk/small-semi-turbine-underwear-washer-usb-electric-portable-mini-home-travel-clothes-washing-machine-g-601099522617643.html">travel washing machine</a>. Place in a bucket of water along with your underwear and the USB-chargeable turbine spins, emulating a light spin cycle. All of that sounds amazing, but who is traveling with a bucket?'
		}
	},
	{
		question: 'Would you buy this? What is it?',
		image: {
			src: 'image-10.png',
			alt: 'A rectangular piece of white fabric with a circular hole at the base, and strips of velcro near the opening.'
		},
		answers: [
			{ text: 'a hammock for cats', correct: false },
			{ text: 'a sunshade for car windows', correct: false },
			{ text: 'a bib to catch beard trimmings', correct: true },
			{ text: 'a headrest for in-flight naps', correct: false }
		],
		explanation: {
			image: {
				src: 'image-10-2.jpg'
			},
			text: 'A hugely popular product according to the 4,000-plus reviews, <a href="https://www.temu.com/pl-en/beard-shave-apron-bib-trimmer-holder-rack-hair-shave-apron-shaving-shaver-holder-bathroom-organizer-gift-for-man-nice-and-practical-g-601099512681145.html">this bib/apron</a> is designed to be worn around the neck and attached to a mirror or wall. This way, it catches beard trimmings, which can then be disposed of, leaving your sink clean. The listing proclaims it “a thoughtful and practical gift for men,” but <em>Rest of World</em> encountered difficulties using the bib. Keeping it in place between neck and mirror required some careful positioning, and while it successfully caught most beard trimmings, these were difficult to remove from the material. Oh, and the hook snapped in half within a minute. In our reviewer’s words: “I can imagine a version of this actually working well. This is not that version, though.”'
		}
	},
	{
		question: 'Now guess this item.',
		image: {
			src: 'image-11.png',
			alt: 'A small, red, plastic device contains an LED light, with a clip to attach the object to something.'
		},
		answers: [
			{ text: 'a bike light', correct: false },
			{ text: 'a hamster cage disco light', correct: false },
			{ text: 'a security light for a cat flap', correct: false },
			{ text: 'a headlight for shoes', correct: true }
		],
		explanation: {
			image: {
				src: 'image-11-2.jpg'
			},
			text: 'Camping at night or going for a walk in the dark? Let your feet light the way with this headlight that attaches directly onto Crocs-style shoes. The version shipped to us never turned on, and despite Herculean efforts to follow the instructions provided to activate the battery, the back plate wouldn’t open. We recommend you just carry a torchlight.'
		}
	},
	{
		question: 'And this?',
		image: {
			src: 'image-12.png',
			alt: 'A pair of silver metal tongs. The ends of the tongs are crescent-shaped; one has serrated edges.'
		},
		answers: [
			{ text: 'an eyebrow shaper', correct: false },
			{ text: 'a watermelon slicer', correct: true },
			{ text: 'tweezers to debone fish', correct: false },
			{ text: 'tongs for plating microgreens', correct: false }
		],
		explanation: {
			image: {
				src: 'image-12-2.jpg'
			},
			text: 'For the foodie who thought they had everything, Temu’s home and kitchen category offers a cornucopia of implements with very specific jobs. Want to <a href="https://www.temu.com/uk/1pc-meat-ballers-stainless-steel-non-stick-meatball-maker-tongs-cake-pop-meatball-maker-ice-tongs-cookie-dough-scoop-for-kitchen-g-601099512189328.html">scoop meatballs into perfect spheres</a>? <a href="https://www.temu.com/uk/1pc-egg-cracker-topper-stainless-steel-egg-opener-eggshell-cutter-kitchen-remover-tool-for-raw-soft-hard-boiled-egg-g-601099512597102.html">Guillotine your boiled egg</a> with true precision? This particular utensil promises to <a href="https://www.temu.com/uk/1pc-watermelon-slicer-creative-watermelon-cutter-stainless-steel-watermelon-divider-reusable-watermelon-slicer-fruit-divider-kitchen-gadgets-kitchen-supplies-kitchen-stuff-g-601099520025934.html">slice watermelon</a> and other fruits into equal chunks. After initial skepticism, <em>Rest of World</em> found the tongs did make it easier to extract large slices from a melon, though they were no replacement for a knife.'
		}
	},
	{
		question: 'Can you tell what this is?',
		image: {
			src: 'image-13.png',
			alt: 'A small, round, black plastic object with a hollow center. On each side is an indented line in white plastic.'
		},
		answers: [
			{ text: 'a fidget toy', correct: false },
			{ text: 'light-up juggling balls', correct: false },
			{ text: 'a gadget to improve hand reflexes', correct: false },
			{ text: 'a jawline toning device', correct: true }
		],
		explanation: {
			image: {
				src: 'image-13-2.jpg'
			},
			text: 'Unrealistic beauty standards aren’t just for women. The photos in this listing for a “<a href="https://www.temu.com/goods.html">facial toner fitness ball</a>” predominantly feature men biting down on the device in an attempt to improve “jawline and facial contours.” The device came with no instructions, but <em>Rest of World</em> eventually worked out that you’re supposed to chew it like a horse gnawing on its bit. Our tester was disappointed with the results, however, reporting very little resistance from the rubber. “Seemed no more effective than chewing gum,” they said.'
		}
	},
	{
		question: 'What in the world could this be?',
		image: {
			src: 'image-14.png',
			alt: 'A white plastic cage has an unusual round shape.'
		},
		answers: [
			{ text: 'a travel tortoise carrier', correct: false },
			{ text: 'a pair of stackable colanders', correct: false },
			{ text: 'a muzzle for dangerous dogs', correct: false },
			{ text: 'a cage for a baseball cap', correct: true }
		],
		explanation: {
			image: {
				src: 'image-14-2.jpg'
			},
			text: 'This <a href="https://www.temu.com/uk/hat-washer-for-washing-machine-baseball-cap-washers-cleaning-protector-hat-washing-holder-g-601099514974838.html">hat-shaped cage</a> is meant to protect baseball caps in a dishwashing machine, so you can clean them without them losing their shape. <em>Rest of World</em>’s hat cage arrived bent out of shape, making it suitable only for more unstructured hats. Adding a caged hat to a load of dishes resulted in the headwear coming out cleaner than it had been (but not spotless) and appearing somewhat battered by the experience. If things do go awry, Temu’s got you: a search for “baseball cap” returned more than 1,000 results.'
		}
	},
	{
		question: 'And this?',
		image: {
			src: 'image-15.png',
			alt: 'A red plastic rectangle with a piece of black elastic attached to either side.'
		},
		answers: [
			{ text: 'a toy catapult', correct: false },
			{ text: 'a guide for sawing logs', correct: false },
			{ text: 'a template for shaving straight', correct: true },
			{ text: 'the world’s least effective face mask', correct: false }
		],
		explanation: {
			image: {
				src: 'image-15-2.jpg'
			},
			text: 'This template is specifically designed to help you get a straight line on the back of your neck when shaving where you can’t see. Other shaving guides are aimed at achieving the <a href="https://www.temu.com/uk/5pcs-set-beard-styling-tool-transparent-beard-goatee-shaving-template-for-men-husband-dad-gift-g-601099512652787.html">perfect goatee</a> or <a href="https://www.temu.com/uk/1pcs-adjustable-fade-guide-and-neckline-shaving-template-curved-silicone-band-great-for-creating-skin-fade-guidelines-for-diy-haircuts-fade-haircut-guide-for-hair-clippers-g-601099518827536.html">fade</a>. What could go wrong? A lot, according to <em>Rest of World</em>’s tester. “I think this may be an effective device for someone who needs to shave a very specific part of their head, in a very specific, potentially unattractive style, but otherwise I can&#8217;t recommend this to anyone,” they summarized.'
		}
	},
	{
		question: 'Do you even want to know what this is?',
		image: {
			src: 'image-16.png',
			alt: 'A set of wonky plastic teeth with bright red lips. It is grimacing.'
		},
		answers: [
			{ text: 'joke false teeth', correct: false },
			{ text: 'a pacifier for babies', correct: false },
			{ text: 'a pacifier for pets', correct: true },
			{ text: 'a novelty gum shield', correct: false }
		],
		explanation: {
			image: {
				src: 'image-16-2.jpg'
			},
			text: 'The idea is that your dog or cat will chew the pacifier-type back of <a href="https://www.temu.com/uk/1pc-pet-quirky-pacifier-toy-soother-dog-chew-toy-interactive-toy-red-lips-teeth-funny-pet-photo-props-g-601099521397147.html">this nightmare toy</a>, so that you can take a “funny” (read: horrifying) photo of them with novelty teeth. Honorary <em>Rest of World</em> team member Laszlo the dog, usually a toy-lover, was unconvinced, refusing to engage with the teeth even when taunted with “Ooh, look what I have here!” sounds. As for cats, we’re not convinced the manufacturers have ever met one.'
		}
	},
	{
		question: 'Finally, what about this?',
		image: {
			src: 'image-17.png',
			alt: 'A white plastic tool similar to a pen has a pointy metal tip at the end and a tiny brush on its side.'
		},
		answers: [
			{ text: 'a refillable fountain pen', correct: false },
			{ text: 'an AirPods cleaner', correct: true },
			{ text: 'a nail art tool', correct: false },
			{ text: 'an attachment for an electric toothbrush', correct: false }
		],
		explanation: {
			image: {
				src: 'image-17-2.jpg'
			},
			text: 'With a little brush, sponge, and pointy bit, <a href="https://www.temu.com/uk/earbuds-cleaning-brush-for-air-pods-air-pods-pro-1-2-portable-3-in-1-wireless-earphone-case-cleaning-tools-kit-cleaning-brush-g-601099513815831.html">this gizmo</a> is like a Swiss Army knife for getting that gross gunk off your wireless earbud headphones. The soft end fits inside the holes of an earbud case to clean those out, too. <em>Rest of World</em> deemed the item “shockingly useful, but not entirely revolutionary,” noting that a similar effect could be achieved with a cotton bud and a pair of tweezers. The results were less satisfying than hoped for, with the ear grime largely being pushed around rather than effectively removed.'
		}
	},
]

export default questions
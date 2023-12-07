const chats = [
	{
		config: {
			title: '',
			time: '23:33'
		},
		convo: [
			{
				messages: [
					{
						content: 'hahahahahaha',
					},
					{
						content: '<-- meme-1.jpg -->',
						alt: 'A grid of chihuaha faces and blueberry muffins, looking very much alike.'
					}
				]
			},
			{
				emoji: '🇦🇬',
				origin: 'Antiguan and Barbudan Creole',
				messages: [
					{
						content: 'awdjyt',
						note: 'Abbreviation of “ah-wa-dee-joke-ya-tall,” used when shocked or amused',
					},
				]
			},
			{
				emoji: '🌍',
				origin: 'Arabic',
				messages: [
					{
						content: 'ههههه',
						note: '“هه” sounds like “ha,” making this a close equivalent to “haha"',
					},
					{
						content: '7777',
						note: '7 looks like “ح,” which sounds similar to  “ha." Used rarely now',
					},
				]
			},
			{
				emoji: '🇧🇩',
				origin: 'Bengali',
				messages: [
					{
						content: 'হা হা',
						note: '“Haha” written in Bengali',
					},
				]
			},
			{
				emoji: '🇧🇷',
				origin: 'Brazilian Portuguese',
				messages: [
					{
						content: 'kkkk',
						note: 'An expression meant to imitate the sound of a laugh',
					},
					{
						content: 'rsrsrs',
						note: 'Repeated abbreviation of the Portuguese word for laughter, “riso”',
					},
				]
			},
			{
				emoji: '🇧🇬',
				origin: 'Bulgarian',
				messages: [
					{
						content: 'рофл',
						note: 'Cyrillic version of a now somewhat vintage expression: “rofl”',
					},
				]
			},
			{
				emoji: '🇲🇲',
				origin: 'Burmese',
				messages: [
					{
						content: 'ဟားဟား',
						note: '“Haha” written in Burmese',
					},
					{
						content: 'ဟီးဟီး',
						note: 'The Burmese version of “hehe”',
					},
				]
			},
			{
				emoji: '🇨🇳',
				origin: 'Cantonese',
				messages: [
					{
						content: '笑L死',
						note: '“Laugh to death,” but with the Cantonese curse word “L” included',
					},
				]
			},
			{
				emoji: '🇪🇪',
				origin: 'Estonian',
				messages: [
					{
						content: 'h6h6h6',
						note: 'An ironic laugh written in Estonia, where the number 6 is pronounced “oh”',
					},
				]
			},
			{
				emoji: '🇫🇷',
				origin: 'French',
				messages: [
					{
						content: 'mdr',
						note: 'An acronym for “mort de rire,” meaning “dead from laughter”',
					},
					{
						content: 'ptdr',
						note: 'An abbreviation of “pété de rire,” or “exploded from laughter”',
					},
				]
			},
			{
				emoji: '🇬🇲',
				origin: 'Gambian English',
				messages: [
					{
						content: 'hahahatie',
						note: 'An alternative way of writing “hahaha” in Gambian English',
					},
				]
			},
			{
				emoji: '🇬🇪',
				origin: 'Georgian',
				messages: [
					{
						content: ':დდდ',
						note: 'Equivalent to “:DDD” in Georgian',
					},
				]
			},
			{
				emoji: '🇬🇷',
				origin: 'Greek',
				messages: [
					{
						content: 'κλαίω',
						note: 'Meaning “I cry,” as in “Iʼm crying with laughter”',
					},
					{
						content: 'χαχαχα',
						note: '“Hahaha” written in Greek',
					},
					{
						content: 'Λoλ',
						note: '“Lol” written in Greek',
					},
				]
			},
			{
				emoji: '🇵🇾',
				origin: 'Guaraní',
				messages: [
					{
						content: 'jajaja',
						note: 'The letter "j" is pronounced the same as "h" in English, making this "hahaha"',
					},
				]
			},
			{
				emoji: '🇬🇾',
				origin: 'Guyanese Creole',
				messages: [
					{
						content: 'olawdo',
						note: 'Similar to Trinidadian Creole’s “ohlawdoi”',
					},
				]
			},
			{
				emoji: '🇮🇱',
				origin: 'Hebrew',
				messages: [
					{
						content: 'חחח',
						note: '“Hahaha” written in Hebrew script',
					},
					{
						content: 'לול',
						note: '“לול” is a way of saying “lol” in Hebrew',
					},
					{
						content: 'למאו',
						note: '“למאו” can be taken to mean “lmao” in Hebrew',
					},
				]
			},
			{
				messages: [
					{
						content: '<-- meme-2.jpg -->',
						alt: 'Alt text for meme'
					}
				]
			},
			{
				emoji: '🇮🇳',
				origin: 'Hindi',
				messages: [
					{
						content: 'हाहा',
						note: '“Haha” written in Devanagari script',
					},
					{
						content: 'laul',
						note: 'Laul, lulwa and lawl are ironic ways of saying “lol” in North Indian slang',
					},
				]
			},
			{
				emoji: '🇮🇩',
				origin: 'Indonesian',
				messages: [
					{
						content: 'wkwkwk',
						note: 'Known as "duck laugh," popular with Indonesia’s online gaming community',
					},
				]
			},
			{
				emoji: '🇮🇪',
				origin: 'Irish',
				messages: [
					{
						content: 'goa',
						note: 'An abbreviation of “gáire ós árd,” meaning “lol” in the Irish language',
					},
					{
						content: 'abmtag',
						note: 'Short for the Irish “ag briseadh mo thóin ag gáire,” meaning “lmao”',
					},
				]
			},
			{
				emoji: '🇮🇹',
				origin: 'Italian',
				messages: [
					{
						content: 'sto male',
						note: 'Meaning “I’m sick” from laughter',
					},
					{
						content: 'volo',
						note: 'Meaning “I fly,” as in “you made me laugh so hard I’m flying away”',
					},
					{
						content: 'muoio',
						note: 'Meaning “I’m dead” from laughter',
					},
				]
			},
			{
				emoji: '🇯🇲',
				origin: 'Jamaican Creole',
				messages: [
					{
						content: 'dwl',
						note: 'Short for “dead wild laugh”',
					},
				]
			},
			{
				emoji: '🇯🇵',
				origin: 'Japanese',
				messages: [
					{
						content: '笑',
						note: 'The first part of the Japanese word for “laughter,” which is “笑い” or “warau”',
					},
					{
						content: 'www',
						note: 'A repetition of the “w” sound in the first part of the word for laughter, "warau"',
					},
					{
						content: '草',
						note: 'Meaning grass, because “www” looks like blades of grass',
					},
					{
						content: '大草原',
						note: 'Taking it another step further: “giant grass field,” used to express harder laughter',
					},
				]
			},
			{
				emoji: '🇰🇷',
				origin: 'Korean',
				messages: [
					{
						content: 'ㅋㅋㅋㅋ',
						note: '“ㅋ” in Korean is pronounced “k,” so this reads as “kkkk”',
					},
					{
						content: 'ㅎㅎㅎ',
						note: 'Used similarly to "hehe" in English, itʼs not as popular as "ㅋㅋㅋㅋ"',
					},
				]
			},
			{
				emoji: '🇱🇦',
				origin: 'Lao',
				messages: [
					{
						content: 'ຮາຮາຮາ',
						note: '“Hahaha” written in Lao',
					},
					{
						content: '555',
						note: '5 is pronounced "ha" in Lao, making this "ha ha ha"',
					},
				]
			},
			{
				emoji: '🇲🇾',
				origin: 'Malay',
				messages: [
					{
						content: 'ha3',
						note: 'A shorter – if outdated – way of saying "hahaha" ',
					},
				]
			},
			{
				emoji: '🇮🇳',
				origin: 'Malayalam',
				messages: [
					{
						content: 'ഹഹ',
						note: '“Haha” written in Malayalam',
					},
				]
			},
			{
				emoji: '🇨🇳',
				origin: 'Mandarin',
				messages: [
					{
						content: '2333',
						note: 'Rarely used nowadays, this refers to a popular forumʼs laughing emoticon, numbered 233',
					},
					{
						content: '哈哈哈',
						note: '“哈” is pronounced “ha”',
					},
					{
						content: 'hhhh',
						note: 'Abbreviation of the romanized version of “哈哈哈” (“hahaha”)',
					},
					{
						content: '笑死',
						note: 'Means "laugh to death" and pronounced "xiaosi"',
					},
					{
						content: 'xs',
						note: 'A shortened, romanized version of "xiaosi," "laugh to death"',
					},
				]
			},
			{
				emoji: '🇳🇿',
				origin: 'Māori',
				messages: [
					{
						content: 'ktk',
						note: 'Short for “kaha te katakata,” meaning “to laugh with power”',
					},
				]
			},
			{
				emoji: '🇳🇵',
				origin: 'Nepali',
				messages: [
					{
						content: 'khit khit khit',
						note: 'Used to represent giggling, though not as common as “haha”',
					},
				]
			},
			{
				emoji: '🇳🇪',
				origin: 'Nigerian Pidgin',
				messages: [
					{
						content: 'lwkm',
						note: 'Short for “laugh wan kill me”',
					},
					{
						content: 'lwkmd',
						note: 'Taking it a step further: “laugh wan kill me die”',
					},
				]
			},
			{
				messages: [
					{
						content: '🚽🧻',
					},
					{
						content: '<-- meme-1.jpg -->',
						alt: 'Alt text for meme'
					}
				]
			},
			{
				emoji: '🌍',
				origin: 'Oromo',
				messages: [
					{
						content: 'kkkk',
						note: 'Used to imitate the sound of laughter',
					},
				]
			},
			{
				emoji: '🌍',
				origin: 'Persian',
				messages: [
					{
						content: 'خخخخخخ',
						note: '“خ” is pronounced “kha,” making this sound similar to “khakhakha"',
					},
					{
						content: ' لول',
						note: 'لول (and لال) are ways of saying “lol"',
					},
				]
			},
			{
				emoji: '🇮🇳',
				origin: 'Punjabi',
				messages: [
					{
						content: 'ਹਾਹਾ',
						note: '“Haha” written in Punjabi',
					},
				]
			},
			{
				emoji: '🇷🇺',
				origin: 'Russian',
				messages: [
					{
						content: 'xaxaxa',
						note: '“Hahaha” written in Cyrillic script, used in several Slavic languages',
					},
					{
						content: 'лол',
						note: 'Cyrillic version of “lol,” found in multiple Slavic languages',
					},
					{
						content: ')))',
						note: 'In certain Slavic languages, one parenthesis is a smile, so ")))" can represent laughter',
					},
				]
			},
			{
				emoji: '🇱🇰',
				origin: 'Sinhala',
				messages: [
					{
						content: 'හූ',
						note: 'Laughter written in Sinhala, pronounced “hu”',
					},
				]
			},
			{
				emoji: '🇸🇴',
				origin: 'Somali',
				messages: [
					{
						content: 'hhhh',
						note: 'Used in Somali, Kinyarwanda, and other languages to imitate the sound of laughter',
					},
				]
			},
			{
				emoji: '🇪🇸',
				origin: 'Spanish',
				messages: [
					{
						content: 'memeo',
						note: 'Meaning “I pee,” as in “Iʼm peeing from laughter”',
					},
					{
						content: 'jajaja',
						note: 'The letter "j" is pronounced the same as "h" in English, making this "hahaha"',
					},
				]
			},
			{
				emoji: '🇸🇪',
				origin: 'Swedish',
				messages: [
					{
						content: 'asg',
						note: 'Less commonly used, an abbreviation for “asgarv,” meaning “uproarious laughter”',
					},
				]
			},
			{
				emoji: '🇲🇦',
				origin: 'Tamazight',
				messages: [
					{
						content: 'ⵀⵀⵀⵀ',
						note: 'Translated into English, this can be read as “hhhh,” for the sound of laughter',
					},
				]
			},
			{
				emoji: '🇹🇭',
				origin: 'Thai',
				messages: [
					{
						content: '555',
						note: '5 is pronounced "ha" in Thai, making this "ha ha ha"',
					},
				]
			},
			{
				emoji: '🇹🇹',
				origin: 'Trinidadian Creole',
				messages: [
					{
						content: 'ways',
						note: 'Can mean surprise, excitement, or just laughing for a long time',
					},
					{
						content: 'ohlawdoi',
						note: '"Oh lord" in Trinidadian Creole, with the suffix "oi" added. Like "ways" in meaning',
					},
				]
			},
			{
				emoji: '🇹🇷',
				origin: 'Turkish',
				messages: [
					{
						content: 'asdfghjkl',
						note: 'Keyboard spam, as if the speaker is overcome by laughter and can’t type coherently',
					},
				]
			},
			{
				emoji: '🇺🇦',
				origin: 'Ukrainian',
				messages: [
					{
						content: 'гггг',
						note: 'An older Cyrillic expression representing the sound of a laugh',
					},
				]
			},
			{
				emoji: '🇵🇰',
				origin: 'Urdu',
				messages: [
					{
						content: 'ہا ہا ہا',
						note: '“Hahaha” written in Urdu',
					},
				]
			},
			{
				emoji: '🌍',
				origin: 'Wolof',
				messages: [
					{
						content: 'rtb',
						note: 'Somewhat rare, an abbreviation of “ree ba tas,” to say “laughing until tiredness”',
					},
				]
			},
			{
				emoji: '🌍',
				origin: 'Zulu',
				messages: [
					{
						content: 'kkkk',
						note: 'Used in Zulu, Xhosa, Shona, Oromo, and other languages to imitate the sound of laughter',
					},
				]
			},
		]
	}
]

export default chats
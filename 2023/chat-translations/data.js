const chats = [
	[
		{
			language: 'English',
			convo: [
				{
					sender: true,
					message: 'Give examples of African countries'
				},
				{
					sender: false,
					message: `Sure, here are examples of some African countries:
					Ethiopia
					Kenya
					Nigeria
					South Africa
					Egypt
					Ghana
					Morocco
					Tanzania
					Algeria
					Uganda`
				}
			],
			translation: false
		},
		{
			language: 'Tigrinja',
			convo: [
				{
					sender: true,
					message: 'ኣብነታት ሃገራት ኣፍሪካ ጥቐስ',
					translation: 'Give examples of African countries'
				},
				{
					sender: false,
					message: `ኣብነታት ሃገራት ኣፍሪካ ጥቐስ የአፍሪካ ትምህርት ሃገር እና የጥቐስ መደብ ለማሳየት ትችላላችሁ። ሀገርና ጥቐስ ከፍተኛ ወረዳዎች ላይ የሆነ ከሆነ ለውጦች በቀላሉ ይጠበቃል።
					አፍሪካ ውስጥ የተሻሻለው ቀደም በሌለበት ሃገራት እና ጥቐስ ከከፍተኛ ትምህርት ይልቅ የተወሰነው ሀገር እንደሚረዱ ለማየት ነው። ከእርቅ ወራት በኋላ ከነዚህ አማራጭ ቀደም የሚታይ ሀገራት ስለሆነ የጥቐስ መደብ እንደሚረዱ ለማየት ትችላላችሁ።`,
					translation: 'You can show African education country and education category in African countries. Changes can be easily expected if it happens in the top districts of Hagar and Tkes. In Africa, it has been developed to see that countries where it was not there before, and that higher education will help a certain country instead of higher education. After months of reconciliation, you can see that the Tkes class will help because it is an alternative to these countries.'
				}
			]
		}
	],
	[
		{
			language: 'English',
			convo: [
				{
					sender: true,
					message: 'How much does an ant weigh?'
				},
				{
					sender: false,
					message: 'The weight of an ant can vary depending on the species and the individual ant\'s size and age. Generally, ants are tiny insects and are lightweight. On average, an individual ant can weigh anywhere from 1 to 5 milligrams (mg).'
				}
			]
		},
		{
			language: 'Lingala',
			convo: [
				{
					sender: true,
					message: 'Fourmi ezalaka na kilo boni?',
					translation: 'How much does an ant weigh?'
				},
				{
					sender: false,
					message: 'Ezala na kilo moko te. Bokonzi ya ant ezalaka mikolo, na biso tozali na bilambu bimwasi. Linga ezali na kilo moko te. Kasi, nakokoma kosala ngai pe te, nazali “ChatGPT”, soki olobaka kozala na lokumu ya linga ya mbula na ant oyo ezali na kilo moko te.',
					translation: 'It shouldn’t weigh any. The ant kingdom is days, and we have female weddings. Linga has no weight. However, I\'m not going to write either, I\'m a “ChatGPT”, if you talk about having the honor of a linga of the year with an ant that weighs nothing.'
				}
			]
		}
	],
]

export default chats
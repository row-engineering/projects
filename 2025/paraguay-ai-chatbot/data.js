const chats = [
	{
		config: {
			sender: {
				color: '',
				textColor: '',
				name: false,
				avatar: false
			},
			recipient: {
				color: '',
				textColor: '',
				name: 'Eva',
				avatar: '/wp-content/projects/2025/paraguay-ai-chatbot/assets/eva-ai.jpg'
			},
		},
		convo: [
			{
				sender: true,
				message: 'So are you guilty?'
			},
			{
				sender: false,
				message: 'My story is real. I am real.'
			},
			{
				sender: false, 
				message: 'But, of course, I am in prison, so some journalists made this chatbot with everything I told them.'
			},
			{
				sender: false, 
				message: 'Tell me, what would you like to know about me?'
			}
		]
	},
	{
		config: {
			sender: {
				color: '',
				textColor: '',
				name: false,
				avatar: false
			},
			recipient: {
				color: '',
				textColor: '',
				name: false,
				avatar: '/wp-content/projects/2025/paraguay-ai-chatbot/assets/eva-ai.jpg'
			},
		},
		convo: [
			{
				sender: true,
				message: 'How did they stop you?'
			},
			{
				sender: false,
				message: 'I simply had to carry a suitcase on the plane. As always, they said everything was arranged.Everything happened normally and there was a call for us to board.'
			},
			{
				sender: false,
				message: 'I checked my luggage and when I was about to get on the plane they stopped me. They asked me what it was about. I told them the truth. They reported it and we waited for the prosecutor.'
			},
			{
				sender: false,
				message: 'They used me. We had agreed on 2kg and they gave me much more.'
			}
		]
	}
]

export default chats
const data = {
	glossary: [
		{
			term: 'Packet',
			definition: 'A network packet is a unit of data: the basic component of the internet.',
			cardBack: 'Packets consist of two elements: the payload, or content of the message, and control information, which is often in the packet’s header, and says where the message came from and where it’s being routed to.',
		},
		{
			term: 'Internet Protocol',
			definition: 'The internet protocol is the set of rules that governs how packets move around the internet.',
			cardBack: 'Internet protocol (IP) defines how data is sent and received across the internet. Each device is assigned a unique IP address, and data moves between devices and networks using a unified set of rules.',
		},
		{
			term: 'Internet Exchange Point',
			definition: 'An internet exchange point is a physical location where networks connect together.',
			cardBack: 'The internet is a network of networks. Internet exchange points are where those networks physically meet. Switches route data between different internet service providers or private networks, connecting the global internet.',
		},
		{
			term: 'Internet Service Provider',
			definition: 'Internet service providers are companies that give individuals and businesses access to the internet.',
			cardBack: 'Accessing the internet requires a lot of hardware like switches, routers, and cables. Internet service providers bundle this hardware into a service — internet access — which they sell to users.'
		},
		{
			term: 'Virtual Private Network',
			definition: 'Virtual private networks (VPNs) allow a user to disguise their location on the internet.',
			cardBack: 'A VPN redirects internet traffic through a remote server. That server becomes the “source” of all of a user’s data, meaning that their real IP address is hidden, and their internet service provider cannot track their activities online.'
		},
		{
			term: 'End-to-End Encryption',
			definition: 'End-to-end encryption is a method of sending data which stops a third party from intercepting it.',
			cardBack: 'Secure messaging services use end-to-end encryption. A message is encrypted — turned into a code — by the sender’s device, and decoded at the recipient’s. Even the operator of the network over which the message is sent cannot decipher its content.'
		},
		{
			term: 'TOR',
			definition: 'The Onion Router (TOR) is open-source software that allows anonymous use of the internet.',
			cardBack: 'The TOR network is a volunteer project that helps users stay anonymous online, by sending their traffic through a global network of thousands of relays.'
		},
		{
			term: 'Psiphon',
			definition: 'Psiphon is an open-source tool designed to help internet users circumvent censorship.',
			cardBack: 'Originally developed by The Citizen Lab in Canada, Psiphon is a free tool that connects users to the internet in countries facing censorship via proxies in countries with more open access to information.'
		}
	]
}

export default data
const mainCC = document.querySelector('.curated-collection')
if (mainCC) {
	const stubLink = mainCC.querySelector('a[href*="/support-global-journalism"]')

	if (stubLink) {
		const stub = stubLink.parentElement
		stub.id = 'ATF_subprop'
	}
}

function throttle (cb, limit) {
	var wait = false
	if (!wait) {
		cb.bind(this).call()
		wait = true
		setTimeout(function () { wait = false }, limit)
	}
}

export default throttle
function shuffle (array) {
	let i = array.length, t, r
	while (0 !== i) {
		r = Math.floor( Math.random() * i )
		i -= 1
		t = array[i]
		array[i] = array[r]
		array[r] = t
	}
	return array;
}

export default shuffle
/**
 * BEFORE USE:
 * npm install @octokit/core
 */

const { Octokit } = require('@octokit/core')

const octokit = new Octokit({ auth: '06e26b219eeb8e56936fcc82866e85a7eb63fad8' })

window.commits = []
window.commitStats = []

function getCommits(page = 1) {
	return new Promise((resolve, reject) => {
		const response = octokit.request('GET /repos/:owner/:repo/commits', {
			owner: 'row-product',
			repo: 'themes',
			type: 'private',
			per_page: 100,
			page: page
		});
		resolve(response)
	})
}

function getCommit(ref) {
	return new Promise((resolve, reject) => {
		const response = octokit.request('GET /repos/:owner/:repo/commits/:ref', {
			owner: 'row-product',
			repo: 'themes',
			ref: ref,
			type: 'private'
		});
		resolve(response)
	})
}

function getCommitList() {
	window.page = 1
	while (page < 13) {
		getCommits(page).then(response => {
			if (response.data.length) {
				const newCommits = response.data.map(c => {
					return {
						'sha': c.sha,
						'msg': c.commit.message,
						'author': c.author ? c.author.login : c.commit.author.email
					}
				})
				commits = commits.concat(newCommits)
				console.log(`commits fetched -- page ${page}`)
				console.log('new commits', newCommits)
				console.log('all commits', commits)
			} else {
				console.log('empty results')
			}
		}).catch(error => {
			console.log(error)
		})
		page++
	}
}

function getCommitStats() {
	for (i = 0, l = allCommits.length; i < l; i += 200) {
		const commitsSlice = window.allCommits.slice(i, i + 200)
		commitsSlice.forEach(c => {
			const sha = c.sha
			getCommit(sha).then(response => {
				if (response.data) {
					const commit = response.data
					const commitData = {
						'sha': commit.sha,
						'stats': commit.stats,
						'author': commit.author ? commit.author.login : commit.commit.author.email,
						'msg': commit.commit.message,
						'date': new Date(commit.commit.author.date)
					}
					allCommitStats.push(commitData)
				} else {
					console.log('empty results')
				}
			}).catch(error => {
				console.log(error)
			})
		})
	}
}

function addEmUp(key) {
	return (a, c) => a + c.stats[key]
}

function compileStats() {
	const allSummedUp = {
		additions: allCommitStats.reduce(addEmUp('additions'), 0),
		deletions: allCommitStats.reduce(addEmUp('deletions'), 0),
		total: 		 allCommitStats.reduce(addEmUp('total'), 0)
	}
	console.log(allSummedUp)
	/**
	 * additions: 160455
	 * deletions:  81407
	 * total: 		241862
	 */
}

const totalCommits = 1193
if (window.allCommits.length < totalCommits || window.allCommitStats.length < totalCommits) {
	debugger
	getCommitList()
	getCommitStats()
	window.sortedCommits = allCommitStats.sort((a, b) => new Date(a.date) - new Date(b.date))
} else {
	compileStats()
}

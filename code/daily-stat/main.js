import ajax from '../../shared/utils/ajax'

(function() {
  const SOTD = {
    loadData(container) {
      this.getUrlVars()
      this.container = document.getElementById(container)
      // Math creates new cache busting string every 15 minutes
      const statData = `/wp-content/projects/data/stat-of-the-day/latest.js?${Math.ceil( Math.round( Date.now() / 1000 / 60 ) / 15) * 15}`
      ajax(statData, this.parse.bind(this))
    },

    parse(data) {
      this.stats = false

      try {
        this.stats = this.tidyStats(JSON.parse(data))
      } catch(e) {
        console.log('failed to parse Stat of the Day data')
      }

      if (this.stats) {
        this.init()
      }
    },

    tidyStats(stats) {
		let s = []
		const slug = this.params['sotd'] || false;
		for (const key in stats) {
			const stat = stats[key]
			if (stat.statistic !== '' && stat.description !== '' && stat.explanation !== '') {
				if (slug === stat.slug) {
					s.unshift( stat )
				} else {
					s.push( stat )
				}
			}
		}
		return s
    },

    init() {
      this.output()
      this.addListeners()
      this.checkForQuizAnswer()
      this.idx = 0
      this.total = this.stats.length
      this.statCaro = document.querySelector('.sotd-stats')
      this.statDeets = document.querySelector('.sotd-details')
      this.statNav = document.querySelector('.sotd-nav__list')
    },

    output() {
      // TO DO: accessibility
      let statsList = ''
      let deetsList = ''
      let statNav   = ''

      this.stats.forEach((stat, idx) => {
        const source = stat['source-link'] ? `(<a href="${stat['source-link']}" target="_blank">source</a>)` : ''
        const statFont = stat.statistic.length < 5 ? 'lg' : (stat.statistic.length < 10 ? 'md' : 'sm')
        statsList += `<li class="sotd-stats__item sotd-stats__item--${statFont}"><a href="${stat.path}">${stat.statistic}</a></li>`
        deetsList += `
          <li class="sotd-details__item ${idx === 0 ? 'sotd-details__item--active' : ''}" data-idx="${idx}">
            <div class="sotd-details__item__desc">
              <a href="${stat.path}">${stat.description}</a>
            </div>
            <div class="sotd-details__item__expl">${stat.explanation} ${source}</div>
          </li>
        `
        statNav += `<li><button class="sotd-nav__list__item ${idx === 0 ? 'sotd-nav__list__item--active' : ''}" data-idx="${idx}" aria-label="navigate to stat ${idx}"></button></li>`
      })

      let nav = ''
      if (this.stats.length > 1) {
        nav = `
          <div class="sotd-nav">
            <button class="sotd-nav__btn sotd-nav__btn--prev"><</button>
            <ul class="sotd-nav__list">${statNav}</ul>
            <button class="sotd-nav__btn sotd-nav__btn--next">></button>
          </div>
        `
      }

      this.container.innerHTML += `
        <section class="sotd">
          <div id="sotd-quiz"></div>
            <header class="sotd-header">
              <a href="/2020/stat-of-the-day/">Stat of the day</a>
              <span class='sotd-link sotd-link--xl mono'><a href="/2020/stat-of-the-day/">Explore more Stats ></a></span>
            </header>
            <div class="sotd-content">
              <div class="sotd-stats__wrapper">
                <ul class="sotd-stats">${statsList}</ul>
              </div>
              <ul class="sotd-details">${deetsList}</ul>
            </div>
            ${nav}
            <span class='sotd-link sotd-link--reg mono'><a href="/2020/stat-of-the-day/">Explore more Stats ></a></span>
          </div>
        </section>
      `
    },

    addListeners() {
      this.container.querySelector('.sotd-nav__btn--prev').addEventListener('click', () => this.navigate('prev') )
      this.container.querySelector('.sotd-nav__btn--next').addEventListener('click', () => this.navigate('next') )

      const sotdNavIcons = this.container.querySelectorAll('.sotd-nav__list__item')
      for (let i = 0, l = sotdNavIcons.length; i < l; i++) {
        const btn = sotdNavIcons[i]
        btn.addEventListener('click', (e) => this.clickThrough(e))
      }
    },

    navigate(dir) {
      if (dir === 'prev') {
        this.idx = (this.idx === 0 ? this.total : this.idx) - 1
      } else {
        this.idx = this.idx < this.total - 1 ? this.idx + 1 : 0
      }

      this.update()
    },

    clickThrough(e) {
      this.idx = parseInt(e.currentTarget.dataset.idx)
      this.update()
    },

    update() {
      this.statCaro.style.transform = `translateX(${this.idx * -100}%)`

      this.statDeets.querySelector('.sotd-details__item--active').classList.remove('sotd-details__item--active')
      this.statDeets.querySelector(`.sotd-details__item[data-idx="${this.idx}"]`).classList.add('sotd-details__item--active')

      this.statNav.querySelector('.sotd-nav__list__item--active').classList.remove('sotd-nav__list__item--active')
      this.statNav.querySelector(`.sotd-nav__list__item[data-idx="${this.idx}"]`).classList.add('sotd-nav__list__item--active')
	},

	checkForQuizAnswer() {
		const answer = this.params['sotd-quiz'] || false;
		if (answer) {
			this.outputResults( answer )
		}
	},

	outputResults( answer ) {
		let html = ''
		const correct = [
			'Well done! You’re a regular quizmaster.',
			'That\'s right! Check out all these other amazing stats.',
			'Nice one. Or as they say in Japan, よくがんばったね！'
		]
		const incorrect = [
			'Almost. Check out the right answer below.',
			'So close! You’ll get it next time.',
			'&#x1F629 Sorry! Try again next week.'
		]
		if (answer === 'c') {
			html = '<h3>&#x1F3C6 ' + correct[ Math.floor(Math.random() * correct.length) ] + '</h3>'
		} else {
			html = '<h3>' + incorrect[ Math.floor(Math.random() * incorrect.length) ] + '</h3>'
		}
		document.getElementById('sotd-quiz').innerHTML = html

		setTimeout(function(){
			document.getElementById('sotd-quiz').scrollIntoView();
		}, 498)
	},

	getUrlVars () {
		let vars = {}
		const p = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,k,v) {
			vars[k] = v.split('#')[0]
		})
		this.params = vars
	}
  }

  SOTD.loadData('freeform-sotd')
}())
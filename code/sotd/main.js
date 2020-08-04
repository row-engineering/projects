/* eslint-disable */

// import './lib/jquery-3.5.1.slim.min.js'
// import './lib/draggabilly.pkgd.js'
// import './lib/modernizr.custom.js'
// import './lib/elastistack'

/* eslint-enable */

import Templates from './template'
import social from '../../shared/social'

import ajax from '../../shared/utils/ajax'
import '../../shared/utils/template'

(function() {
  const SOTD = {
    init() {
      this.socialBtns = social
      this.colors = this.shuffle(['#0043EF', '#0DCC6C', '#5FC9AF', '#A732D0', '#D231A0', '#EF7F31', '#D74E45'])

      this.updateStatVars(this.stats[0])

      this.insertHTML()
      // this.loadStackScripts()
      Sharing.customize()
      LazyLoad.observe()
      this.initStack()
      this.saveSelectors()
      this.addEventListeners()
    },

    updateStatVars(stat) {
      this.currentStat = stat
      this.tags        = this.getTags()
      this.tag         = this.tags ? this.tags[0] : false
    },

    getTags() {
      const tags = this.currentStat.tags.split(',')
      return tags[0].trim().length ? tags : false
    },

    insertHTML() {
      const stackHTML = this.stackHTML()
      const relatedHTML = this.relatedHTML()
      const markup = { stackHTML, relatedHTML }

      this.container.innerHTML = template(Templates.main, markup)
    },

    // loadStackScripts() {
    //   ajax('/wp-content/projects/vendor/modernizr/modernizr.custom.js', this.hello)
    //   ajax('/wp-content/projects/vendor/draggabilly/draggabilly.pkgd.min.js', this.hello)
    //   ajax('/wp-content/projects/vendor/elastistack/elastistack.js', this.initStack)
    // },

    initStack() {
      const opts = { onUpdateStack: this.updateCurrentStat.bind(this) }
      if (typeof ElastiStack !== 'undefined') {
        this.elastiStack = new ElastiStack( document.getElementById( 'elasticstack' ), opts )
      } else {
        const interval = setInterval(() => {
          console.log('ElastiStack defined yet?')
          if (typeof ElastiStack !== 'undefined') {
            this.elastiStack = new ElastiStack( document.getElementById( 'elasticstack' ), opts )
            clearInterval(interval)
          }
        }, 200)
      }
    },

    saveSelectors() {
      this.topCard = this.container.getElementsByClassName('top-card')
      this.tagList = this.container.querySelector('.sotd-tagged__list')
      this.tagSelect = this.container.querySelector('.sotd-tagged__header-dropdown')
      this.relatedSection = this.container.querySelector('.sotd-section--related')
    },

    addEventListeners() {
      const nextBtn = this.container.querySelector('.sotd-cards__next')
      nextBtn.addEventListener('click', () => this.flingCard())

      this.tagSelect.addEventListener('change', (e) => {
        this.tag = e.currentTarget.value
        this.updateTags(e)
      })
    },

    // called by ElastiStack
    updateCurrentStat(card) {
      const slug = card.dataset.slug;
      const matchingStat = this.stats.filter(s => s.slug === slug)
      const stat = matchingStat.length ? matchingStat[0] : false
      if (stat) {
        this.updateStatVars(stat)
        this.updateTags()
        this.updateURL(slug)

        let newTagOpts = ''
        this.tags.forEach(t => newTagOpts += `<option value="${t}">${t}</option>`)
        this.tagSelect.innerHTML = newTagOpts
      }
    },

    updateURL(slug) {
      history.pushState({}, 'Stat of the Day', `/2020/stat-of-the-day/${slug}`)
    },

    /************************************************************ stack ************************************************************/
    stackHTML() {
      const cardsData = { cards: [] }
      this.stats.forEach((c, i) => {
        const color = this.colors[i % this.colors.length]
        const isFirst = i === 0
        cardsData.cards.push(this.cardData(c, color, isFirst))
      })

      return template(Templates.stack, cardsData)
    },

    cardData(card, color, isFirst) {
      const source = card['source-link'] || false
      const date = card.date || false
      const meta = this.getMetaHTML(source, date)
      const fontSize = card.statistic.length < 5 ? 'lg' : (card.statistic.length < 10 ? 'md' : 'sm')
      const colorStyle = `--bright:${color};`

      let tags = card.tags.trim().length ? card.tags.split(',') : false
      tags = tags ? tags.map(t => { return `#${t}` }).join(' ') : ''  // tag1,tag2 => #tag1 #tag2

      return {
        source,
        date,
        meta,
        tags,
        fontSize,
        colorStyle,
        isFirst,
        slug: card.slug,
        statistic: card.statistic,
        description: card.description,
        explanation: card.explanation,
        socialBtns: this.updateSocialLinks(`${card.statistic} - ${card.description}`)
      }
    },

    getMetaHTML(source, date) {
      if (source) source = `<a href="${source}" target="_blank">source</a>`

      const meta = `(${source ? ( date ? `${source} / ${date}` : source ) : ( date ? date : '' )})`

      return meta
    },

    updateSocialLinks(headline) {
      const link = location.href + '?utm-source=sharing'
      const linkEncoded = encodeURIComponent(link)
      const headEncoded = encodeURIComponent(headline)
      const social = []

      this.socialBtns.forEach(platform => {
        let href = platform.link
        href = href.replace(/_LINK_/g, link)
        href = href.replace(/_ENCODEDLINK_/g, linkEncoded)
        href = href.replace(/_HEAD_/g, headEncoded)
        social.push({ medium: platform.medium, link: href })
      })

      return social
    },

    flingCard() {
      const transformX = this.randomPosiNegiNumber(50, 100)
      const transformY = this.randomPosiNegiNumber(50, 100)
      const rotate     = this.randomNumber(45, 270)
      const activeCard = this.topCard[0]

      activeCard.classList.add('fling')
      activeCard.style.transform = `translate3d(${transformX}vw, ${transformY}vw, 0px) rotate(${rotate}deg)`

      setTimeout(() => {
        this.elastiStack.draggie.position.x = 400
        this.elastiStack._disableDragg()
        this.elastiStack._updateStackOrder(this.elastiStack.draggie)
        this.elastiStack._onEndTransFn(this.elastiStack.draggie)
        activeCard.classList.remove('fling')
      }, 250) // length of transition
    },

    /*********************************************************** related ***********************************************************/
    relatedHTML() {
      if (!this.tags) return ''

      const relatedData = {
        selectedTag: this.tag,
        tags: this.tags,
        stats: []
      }

      const relatedStats = this.getRelatedStats()
      const colors = this.shuffle(this.colors)
      relatedStats.forEach((c, i) => relatedData.stats.push(this.relatedStatData(c, colors[i])))

      return template(Templates.related, relatedData)
    },

    getRelatedStats() {
      let related = this.stats.filter(s => {
        const isRelated = s.tags.split(',').indexOf(this.tag) > -1
        const isntTopCard = s.slug !== this.currentStat.slug
        return isRelated && isntTopCard
      })

      // provide fallback 'none found' message if there are no related stats for the tag
      if (related.length) {
        related = this.shuffle(related).slice(0,5)
      } else {
        related = [{
          statistic: '0',
          description: `<span class="no-relation">Number of other stats tagged '${this.tag}'<span>(⊙_⊙)</span></span>`
        }]
      }

      return related
    },

    relatedStatData(card, color) {
      const fontSize = card.statistic.length < 5 ? 'lg' : (card.statistic.length < 10 ? 'md' : 'sm')

      return {
        color,
        fontSize,
        statistic: card.statistic,
        description: card.description
      }
    },

    updateTags() {
      const relatedStats = this.getRelatedStats()
      const colors = this.shuffle(this.colors)

      let relatedHTML = ''
      relatedStats.forEach((c, i) => {
        const statData = this.relatedStatData(c, colors[i])
        relatedHTML += template(Templates.relatedStat, statData)
      })

      this.tagList.innerHTML = relatedHTML
    },

    /********************************************************** utilities **********************************************************/
    shuffle(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * i)
        const temp = array[i]
        array[i] = array[j]
        array[j] = temp
      }
      return array
    },

    randomNumber(min, max) {
      return Math.random() * (max - min) + min
    },

    randomPosiNegiNumber(min, max) {
      // if min = 50 & max = 100, return number between 50 & 100 or -50 & -100
      return this.randomNumber(min, max) * ( Math.random() > .5 ? -1 : 1 )
    },

    /*************************************************** loading & parsing data ***************************************************/
    loadData() {
      LazyLoad.init()

      this.container = document.getElementById('blue-sky')
      if (!this.container) return

      const statData = '/wp-content/projects/data/sotd/index.json'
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
      return stats.filter(stat => {
        return stat.publish.toUpperCase() === 'Y' 
              && stat.slug !== '' 
              && stat.statistic !== '' 
              && stat.description !== '' 
              && stat.explanation !== ''
      })
    }
  }

  SOTD.loadData()
  window.SOTD = SOTD
}())
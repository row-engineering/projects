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
        return stat.publish.toUpperCase() === 'Y' && stat.statistic !== '' && stat.description !== '' && stat.explanation !== ''
      })
    },

    init() {
      this.socialBtns = social
      this.colors = this.shuffle(['#0043EF', '#0DCC6C', '#5FC9AF', '#A732D0', '#D231A0', '#EF7F31', '#D74E45'])

      this.currentStat = this.stats[0]
      this.tags = this.getTags()
      this.tag = this.tags ? this.tags[0] : false

      this.insertHTML()
      // this.loadStackScripts()
      Sharing.customize()
      this.initStack()
      this.addEventListeners()
    },

    insertHTML() {
      const stackHTML = this.stackHTML()
      const taggedHTML = this.taggedHTML()
      const markup = { stackHTML, taggedHTML }

      this.container.innerHTML = template(Templates.main, markup)
    },

    stackHTML() {
      let stackHTML = ''
      this.stats.forEach((c, i) => {
        const color = this.colors[i % this.colors.length]
        const isFirst = i === 0
        stackHTML += this.getCardHTML(c, color, isFirst)
      })

      return `
		    <ul id="elasticstack" class="elasticstack sotd-cards">
          ${stackHTML}
        </ul>
      `
    },

    taggedHTML() {
      if (!this.tags) return ''

      let tagOptions = '<select class="sotd-tagged__header-dropdown">'
      this.tags.forEach(t => tagOptions += `<option value="${t}" ${t === this.tag ? 'selected' : ''}>${t}</option>`)
      tagOptions += '</select>'

      const taggedHTML = this.taggedListHTML()

      return `
        <div class="sotd-tagged">
          <h4 class="sotd-tagged__header">
            More stats on ${tagOptions}
          </h4>
          <ul class="sotd-tagged__list">
            ${taggedHTML}
          </ul>
        </div>
      `
    },

    taggedListHTML() {
      const taggedStats = this.getTaggedStats(this.tag)
      
      let taggedHTML = ''
      taggedStats.forEach((c, i) => taggedHTML += this.getTaggedHTML(c, this.colors[i]))

      return taggedHTML
    },

    getCardHTML(card, color, isFirst) {
      const source = card['source-link'] || false
      const date = card.date || false
      const meta = this.getMetaHTML(source, date)
      const fontSize = card.statistic.length < 5 ? 'lg' : (card.statistic.length < 10 ? 'md' : 'sm')
      const colorStyle = `--bright:${color};`

      let tags = card.tags.trim().length ? card.tags.split(',') : false
      tags = tags ? tags.map(t => { return `#${t}` }).join(' ') : ''  // tag1,tag2 => #tag1 #tag2

      const data = {
        source,
        date,
        meta,
        tags,
        fontSize,
        colorStyle,
        isFirst,
        statistic: card.statistic,
        description: card.description,
        explanation: card.explanation,
        socialBtns: this.updateSocialLinks(`${card.statistic} - ${card.description}`)
      }

      return template(Templates.card, data)
    },

    getTaggedHTML(card, color) {
      const fontSize = card.statistic.length < 5 ? 'lg' : (card.statistic.length < 10 ? 'md' : 'sm')

      return `
        <li class="sotd-tagged__list-item" style="--bright:${color};">
          <div class="sotd-tagged__list-item__stat sotd-stat sotd-tagged__list-item__stat--${fontSize}">${card.statistic}</div>
          <div class="sotd-tagged__list-item__desc sotd-desc">${card.description}</div>
        </li>
      `
    },

    getMetaHTML(source, date) {
      if (source) source = `<a href="${source}" target="_blank">source</a>`

      let meta = ''
      if (source || date) {
        meta += '('
        if (source && date) {
          meta += `${source} / ${date}`
        } else if (source) {
          meta += source
        } else if (date) {
          meta += date
        }
        meta += ')'
      }
      return meta
    },

    // loadStackScripts() {
    //   ajax('/wp-content/projects/vendor/modernizr/modernizr.custom.js', this.hello)
    //   ajax('/wp-content/projects/vendor/draggabilly/draggabilly.pkgd.min.js', this.hello)
    //   ajax('/wp-content/projects/vendor/elastistack/elastistack.js', this.initStack)
    // },

    getTags() {
      const tags = this.currentStat.tags.split(',')
      return tags[0].trim().length ? tags : false
    },

    getTaggedStats(tag) {
      let related = this.stats.filter(s => {
        const isRelated = s.tags.split(',').indexOf(tag) > -1
        const isntTopCard = s.slug !== this.stats[0].slug
        return isRelated && isntTopCard
      })
      related = this.shuffle(related).slice(0,5)

      return related
    },

    updateTags(e) {
      this.tag = e.currentTarget.value
      const tagList = document.querySelector('.sotd-tagged__list')
      tagList.innerHTML = this.taggedListHTML()
    },

    addEventListeners() {
      const nextBtn = this.container.querySelector('.sotd-cards__next')
      nextBtn.addEventListener('click', () => this.flingCard())

      const tagSelect = this.container.querySelector('.sotd-tagged__header-dropdown')
      if (tagSelect) {
        tagSelect.addEventListener('change', (e) => this.updateTags(e))
      }
    },

    initStack() {
      if (typeof ElastiStack !== 'undefined') {
        this.elastiStack = new ElastiStack( document.getElementById( 'elasticstack' ) )
      } else {
        const interval = setInterval(function() {
          console.log('ElastiStack defined?')
          if (typeof ElastiStack !== 'undefined') {
            this.elastiStack = new ElastiStack( document.getElementById( 'elasticstack' ) )
            clearInterval(interval)
          }
        }.bind(this), 200)
      }
    },

    flingCard() {
      const activeCard = this.container.querySelector('.sotd-cards__card.top-card')
      const transformX = this.randomNumber(50, 100) * ( Math.random() > .5 ? -1 : 1 )
      const transformY = this.randomNumber(50, 100) * ( Math.random() > .5 ? -1 : 1 )
      const rotate = this.randomNumber(45, 270)
      activeCard.classList.add('fling')
      activeCard.style.transform = `translate3d(${transformX}vw, ${transformY}vw, 0px) rotate(${rotate}deg)`

      setTimeout(function(){
        this.elastiStack.draggie.position.x = 400
        this.elastiStack._disableDragg()
        this.elastiStack._updateStackOrder(this.elastiStack.draggie)
        activeCard.classList.remove('fling')
      }.bind(this), 300) // length of transition
    },

    // hello() {
    //   console.log('test')
    // },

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
    }
  }

  SOTD.loadData()
}())
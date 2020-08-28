import ElastiStack from '../../vendor/elastistack/elastistack.row';
import Templates from './template'
import social from '../../shared/social'

import '../../shared/utils/template'

(function() {
  const SOTD = {
    init() {
      this.callWhenReady('LazyLoad')

      this.container = document.getElementById('blue-sky')
      if (!this.container || !window._items) return

      document.documentElement.scrollTop = 0
      this.adjustMasthead()
      this.adjustRecirc()

      this.socialBtns = social
      this.palettes = this.shuffle(['palette-10', 'palette-20', 'palette-30', 'palette-40', 'palette-50', 'palette-60', 'palette-70'])
      this.currentIdx = 0

      this.loadScripts()
      this.setStats()
      this.updateStatVars()
      this.insertHTML()
      this.saveSelectors()
      this.addEventListeners()
    },

    adjustMasthead() {
      document.body.classList.remove('masthead-state-1')
			document.body.classList.add('masthead-state-2')
			document.querySelector('.masthead').style.visibility = 'visible'
    },

    adjustRecirc() {
      const recirc = document.querySelector('.post-recirc__blocks.block--grid')
      if (recirc) {
        recirc.classList.add('mobile-view')
        const header = document.querySelector('.post-recirc__header')
        if (header) header.innerHTML = 'Recent stories'
      }
    },

    loadScripts() {
      ['draggabilly/draggabilly.pkgd.min.js', 'modernizr/modernizr.custom.js'].forEach(s => {
        const script = document.createElement('script')
        script.src = `/wp-content/projects/vendor/${s}`
        script.onerror = () => console.log('A required script failed to load')
        script.onload = () => SOTD.initStack()
        document.body.insertAdjacentElement('beforeend', script)
      })
    },

    initStack() {
      if (typeof Draggabilly !== 'undefined' && typeof Modernizr !== 'undefined') {
        const opts = {
          stackSize: 2,
          itemsClassName: 'sotd-cards__card',
          onUpdateStack: this.updateStat.bind(this)
        }
        this.elastiStack = new ElastiStack( document.getElementById( 'elasticstack' ), opts )
      }
    },

    setStats() {
      const path = location.pathname.replace(/^\/|\/$/g, '')  // trim leading & trailing slash
      const pathParts = path.split('/')                       // ['2020', 'stat-of-the-day', 'bitcoin-argentina-high']
      const theSlug = pathParts[pathParts.length - 1]

      this.isLanding = theSlug === 'stat-of-the-day'

      let stats = Object.keys(window._items).map(key => { return window._items[key] });
      if (!this.isLanding) {
        const currentStat = window._items[theSlug]
        if (currentStat) {
          stats = [currentStat]
          delete window._items[theSlug]

          const restOfStats = Object.keys(window._items).map(key => { return window._items[key] });
          stats = stats.concat(this.shuffle(restOfStats))
        }
      }
      stats = this.tidyStats(stats)

      this.stats = stats
    },

    updateStatVars() {
      this.currentStat = this.stats[this.currentIdx]
      this.tags        = this.getTags()
      this.tag         = this.tags ? this.tags[0] : false
    },

    insertHTML() {
      const header = this.isLanding ? '<h1>Stat of the day</h1>' : '<h2>Stat of the day</h2>'
      const stackHTML = this.stackHTML()
      const relatedHTML = this.relatedHTML()
      const markup = { header, stackHTML, relatedHTML }

      this.container.innerHTML = template(Templates.main, markup)

      this.callWhenReady('Sharing')
    },

    saveSelectors() {
      this.stack = this.container.querySelector('.sotd-cards')
      this.topCard = this.container.getElementsByClassName('top-card')
      this.prevCard = this.container.getElementsByClassName('prev-card')
      this.relatedSection = this.container.querySelector('.sotd-tagged')
      this.tagList = this.relatedSection.querySelector('.sotd-tagged__list')
      this.tagSelect = this.relatedSection.querySelector('.sotd-tagged__header-dropdown')
    },

    addEventListeners() {
      const nextBtn = this.container.querySelector('.sotd-cards__next')
      nextBtn.addEventListener('click', () => this.flingCard())

      const cardTags = this.stack.querySelectorAll('.sotd-cards__card-footer__tags button')
      cardTags.forEach(t => t.addEventListener('click', e => {
        location.href = '#related-list'
        this.tagSelect.value = e.currentTarget.dataset.tag
        this.updateDropdown(e.currentTarget.dataset.tag)
      }))
      this.tagSelect.addEventListener('change', e => this.updateDropdown(e.currentTarget.value))

      const explanations = this.container.querySelectorAll('.sotd-cards__card-expl')
      explanations.forEach(exp => exp.addEventListener('click', e => this.toggleExpl(e.currentTarget)))
    },

    updateStat() {
      this.currentIdx++
      if (this.currentIdx >= this.stats.length) this.currentIdx = 0

      this.updateStatVars()
      this.updateURL()
      this.updateRelatedList()
      this.sendPageView()
      this.queueNewCard()

      let newTagOpts = ''
      if (this.tags) {
        this.tags.forEach(t => newTagOpts += `<option value="${t}" ${t === this.tag ? 'selected' : ''}>${t}</option>`)
      }
      this.tagSelect.innerHTML = newTagOpts
    },

    updateURL() {
      history.pushState({}, 'Stat of the Day', `/2020/stat-of-the-day/${this.currentStat.slug}`)
    },

    sendPageView() {
      window.dataLayer.location = window.location.href.split('?')[0]
      window.dataLayer.title = this.currentStat.description
	  document.title = window.dataLayer.title + ' - Rest of World';
	  window.ga( 'set', 'page', window.dataLayer.location );
      window.ga( 'send', 'pageview', window.dataLayer );
    },

    getTags() {
      const tags = this.currentStat.tags.split(',')
      return tags[0].trim().length ? tags : false
    },

    tidyStats(stats) {
      return stats.filter(stat => {
        return stat.statistic !== '' && stat.description !== '' && stat.explanation !== ''
      })
    },

    /************************************************************ stack ************************************************************/
    stackHTML() {
      const first10 = this.stats.slice(0, 10)
      const cardsData = { cards: [] }
      first10.forEach((c, i) => {
        const palette = this.palettes[i % this.palettes.length]
        const isFirst = i === 0
        cardsData.cards.push(this.cardData(c, palette, isFirst))
      })

      return template(Templates.stack, cardsData)
    },

    cardData(card, palette, isFirst) {
      const date = card.date || false
      const source = this.getSourceHTML(card['source'], card['source-link'])
      const fontSize = card.statistic.length < 7 ? 'lg' : (card.statistic.length < 10 ? 'md' : 'sm')
      const hTag = isFirst ? (this.isLanding ? 'h2' : 'h1') : 'div'

      let tags = card.tags.trim().length ? card.tags.split(',') : []

      return {
        source,
        date,
        tags,
        fontSize,
        palette,
        isFirst,
        hTag,
        slug: card.slug,
        date: card.date,
        statistic: card.statistic,
        description: card.description,
        explanation: card.explanation,
        socialBtns: this.updateSocialLinks(card.slug, `${card.statistic} - ${card.description}`, card.explanation)
      }
    },

    getSourceHTML(source, sourceLink) {
      source = source || 'source'
      return sourceLink ? `<a href="${sourceLink}" target="_blank" rel="noopener noreferrer">${source}</a>` : ''
    },

    toggleExpl(expl) {
      expl.classList.contains('expanded') ? expl.classList.remove('expanded') : expl.classList.add('expanded')
    },

    updateSocialLinks(slug, headline, explanation) {
      const link = `${location.origin}/2020/stat-of-the-day/${slug}?utm-source=sharing`
      const linkEncoded = encodeURIComponent(link)
      const headEncoded = encodeURIComponent(headline)
      const social = []

      this.socialBtns.forEach(platform => {
        if (platform.medium === 'twitter') {
          platform.link = platform.link.replace('_HEAD_', '')
        }
        if (platform.medium === 'email') {
          const dot = (explanation.length > 280) ? '...' : ''
          platform.link = platform.link.split('&subject')[0] + '&subject=' + encodeURIComponent('Stat of the day')
          platform.link = platform.link.replace(
            /_HEAD_%0D%0A%0D%0A/g,
            '_HEAD_%0D%0A%0D%0A' + encodeURIComponent(explanation.replace(/^(.{280}[^\s]*).*/, '$1')) + dot + '%0D%0A%0D%0A'
          )
        }
        let href = platform.link
        href = href.replace(/_LINK_/g, link)
        href = href.replace(/_ENCODEDLINK_/g, linkEncoded)
        href = href.replace(/_HEAD_/g, headEncoded)
        social.push({ medium: platform.medium, link: href })
      })

      return social
    },

    // animate the card away when using the 'NEXT' button
    flingCard() {
      const transformX = this.randomPosiNegiNumber(50, 100)
      const transformY = this.randomPosiNegiNumber(50, 100)
      const rotate     = this.randomNumber(45, 270)
      const activeCard = this.topCard[0]

      activeCard.classList.add('fling')
      activeCard.style.transform = `translate3d(${transformX}vw, ${transformY}vw, 0px) rotate(${rotate}deg)`

      setTimeout(() => {
        this.elastiStack.draggie.position.x = 400
        this.elastiStack.disableDragg()
        this.elastiStack.updateStackOrder(this.elastiStack.draggie)
        this.elastiStack.onEndTransFn(this.elastiStack.draggie)
        activeCard.classList.remove('fling')
      }, 250) // length of transition
    },

    queueNewCard() {
      const nextIdxUp = this.currentIdx + 9
      const nextStatUp = nextIdxUp < this.stats.length ? this.stats[nextIdxUp] : this.stats[ Math.abs(this.stats.length - (nextIdxUp)) ]
      const palette = this.palettes[ this.currentIdx % this.palettes.length ]
      const cardData = this.cardData(nextStatUp, palette, false)
      const newCardHTML = template(Templates.card, cardData)
      setTimeout(() => {
        this.prevCard[0].insertAdjacentHTML('afterend', newCardHTML)
        this.stack.removeChild(this.prevCard[0])

        const newCard = this.stack.querySelector(`[data-slug="${cardData.slug}"]`)
        const explanation = newCard.querySelector('.sotd-cards__card-expl')
        const tags = newCard.querySelector('.sotd-cards__card-expl')
        Sharing.customize(newCard)
        explanation.addEventListener('click', (e) => this.toggleExpl(e.currentTarget))
      }, 300)
    },

    /*********************************************************** related ***********************************************************/
    // render initial markup for related section - called only on first load
    relatedHTML() {
      const relatedStats = this.getRelatedForCard()
      const palettes = this.shuffle(this.palettes)
      const relatedData = {
        selectedTag: this.tag,
        tags: this.tags,
        stats: []
      }
      relatedStats.forEach((c, i) => relatedData.stats.push(this.relatedStatData(c, palettes[i])))

      return template(Templates.related, relatedData)
    },

    // refresh the related tags when a card is flipped or a new tag is selected from the dropdown
    updateRelatedList(dropdownEvt = false) {
      let relatedHTML = ''
      if (this.tags) {
        if (!dropdownEvt) this.relatedSection.classList.remove('sotd-tagged--empty')

        const relatedStats = dropdownEvt ? this.getRelatedForTag() : this.getRelatedForCard()
        const palettes = this.shuffle(this.palettes)

        relatedStats.forEach((c, i) => {
          const statData = this.relatedStatData(c, palettes[i])
          relatedHTML += template(Templates.relatedStat, statData)
        })
      } else {
        this.relatedSection.classList.add('sotd-tagged--empty')
      }

      this.tagList.innerHTML = relatedHTML
    },

    getRelatedForCard() {
      if (!this.tags) return []

      let relatedStats = this.getRelatedForTag()

      // if the first listed tag has no related stats, check the other tags
      if (relatedStats[0].empty && this.tags.length > 1) {
        for (let i = 1, l = this.tags.length; i < l; i++) {
          const getRelated = this.getRelatedForTag(this.tags[i])
          if (!getRelated[0].empty) {
            if (relatedStats[0].empty || getRelated.length > relatedStats.length) {
              this.tag = this.tags[i]
              relatedStats = getRelated
            }
          }
        }
      }

      return relatedStats
    },

    getRelatedForTag(tag = this.tag) {
      let related = this.stats.filter(s => {
        const isRelated = s.tags.split(',').indexOf(tag) > -1
        const isntTopCard = s.slug !== this.currentStat.slug
        return isRelated && isntTopCard
      })

      // provide fallback 'none found' message if there are no related stats for the tag
      if (related.length) {
        related = this.shuffle(related).slice(0,5)
      } else {
        related = [{
          statistic: '0',
          description: `<span class="no-relation">Number of other stats tagged '${this.tag}'<span>(⊙_⊙)</span></span>`,
          date: '',
          empty: true
        }]
      }

      return related
    },

    relatedStatData(card, palette) {
      const fontSize = card.statistic.length < 5 ? 'lg' : (card.statistic.length < 10 ? 'md' : 'sm')

      return {
        palette,
        fontSize,
        date: card.date,
        slug: card.slug,
        statistic: card.statistic,
        description: card.description
      }
    },

    updateDropdown(value) {
      this.tag = value
      this.updateRelatedList(true)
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

    callWhenReady(lateToTheParty) {
      const interval = setInterval(() => {
        let success = true
        try {
          switch (lateToTheParty) {
            case 'LazyLoad':
              LazyLoad.observe()
            case 'Sharing':
              Sharing.customize()
          }
        } catch(e) {
          success = false
        }
        if (success) {
          clearInterval(interval)
        }
      }, 200)
    }
  }

  SOTD.init()
  window.SOTD = SOTD
}())
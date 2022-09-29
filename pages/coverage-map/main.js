(function() {
  const CoverageMap = {
    init() {
      window.CoverageMap = this

      this.insertContainer()

      if (window.d3) {
        this.loadData()
      } else {
        let count = 0
        const interval = setInterval(() => {
					if (window.d3) {
						this.loadData()
						clearInterval(interval)
					} else {
            count++
            if (count > 10) {
              console.error('Failed to load D3')
              clearInterval(interval)
            }
          }
				}, 300)
      }
    },

    insertContainer() {
      const pageContent = document.querySelector('.page-content')
      if (pageContent) {
        this.width = innerWidth <= 1440 ? innerWidth - 40 : 1440
        this.height = parseInt(this.width * .6667)
        pageContent.insertAdjacentHTML('beforeend', `<svg id="coverage-map" width="${this.width}" height="${this.height}" viewBox="0 0 ${this.width} ${this.height}"></svg>`)
      }
    },

    loadData() {
      const dataPath = '/feed/coverage/json'
      const mapPath = '/wp-content/projects/pages/coverage-map/data/world-pretty.geojson'

      d3.json(mapPath).then(
        (data, error) => {
          if (error || (data && !data.features)) {
            if (error) {
              console.error('Failed to load map geojson', error)
            } else {
              console.error('Map geojson missing [features] key')
            }
          } else {
            CoverageMap.mapJSON = data.features
            d3.json(dataPath).then(
              (data, error) => {
                if (error || (data && !data.items)) {
                  if (error) {
                    console.error('Failed to load coverage data', error)
                  } else {
                    console.error('Coverage json missing [items] key')
                  }
                } else {
                  CoverageMap.coverageData = data.items
                  CoverageMap.drawMap()
                }
              }
            )
          }
        }
      )
    },

    drawMap() {
      this.canvas = d3.select('#coverage-map')

      const countriesCoverageData = this.coverageData.countries

      // scale data
      const countryCounts = Object.values(countriesCoverageData)
      const min = d3.min(countryCounts)
      const max = d3.max(countryCounts)
      const opacityScale = d3.scaleQuantize()
        .domain([min, max])
        .range([.5, .6, .7, .8, .9, 1]);

      // map size
      const width = this.width
      const height = this.height
      const projection = d3.geoMercator()
        .scale(120)
        .center([0,0])
        .translate([width / 2, height / 2])
      // const projection = d3.geoIdentity().fitSize([width, height], this.mapJSON)

      // draw map
      this.canvas.append('g')
        .selectAll('path')
        .data(this.mapJSON)
        .enter()
        .append('path')
          // draw each country
          .attr('d', d3.geoPath().projection(projection))
          // .attr('d', projection)
          // set the color of each country
          .attr('fill', (countryMapItem) => {
            const country = countryMapItem.properties.name
            const articleCount = countriesCoverageData[country]
            return articleCount ? 'var(--bright)' : 'var(--accent)'
          })
          .attr('fill-opacity', (countryMapItem) => {
            const country = countryMapItem.properties.name
            const articleCount = countriesCoverageData[country]
            return articleCount ? opacityScale(articleCount) : 1
          })
    }
  }

  CoverageMap.init()
}())
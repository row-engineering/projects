(function () {
  const InternetCables = {
    init() {
      const script = document.createElement('script')
      script.src = 'https://api.tiles.mapbox.com/mapbox-gl-js/v2.6.1/mapbox-gl.js'
      script.addEventListener('load', this.loadMap)
      document.body.appendChild(script)
    },
    loadMap() {
      document.querySelector('p:nth-of-type(8)').insertAdjacentHTML('afterend', `<figure><div id="map" style="height: ${r.isMobile() ? 625 : 600}px"></div><figcaption class="figcaption" itemprop="caption description"><span class="figcaption__caption">Undersea cable landing points on the African continent.</span></figcaption></figure>`)
      mapboxgl.accessToken = 'pk.eyJ1IjoicmVzdG9md29ybGQiLCJhIjoiY2tpaG5sbmlxMDVuZDJ4bW80OXNwcWQ4OSJ9.SShrq0MLPihhifsXxu0x1Q';
      const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/restofworld/cl0ve58zz000d14qpq0l0clmp',
        center: [15, 0],
        zoom: r.isMobile() ? 1.5 : 2.3,
        maxBounds: [[-25, -50], [60, 50]]
      });

      map.on('click', 'landing-point-geo', (event) => {
        map.getCanvas().style.cursor = 'pointer'
        const features = map.queryRenderedFeatures(event.point, {
          layers: ['landing-point-geo']
        });
        if (!features.length) {
          return;
        }
        const feature = features[0];
        const popup = new mapboxgl.Popup({ offset: [0, 1] })
          .setLngLat(feature.geometry.coordinates)
          .setHTML(
            `${feature.properties.name}`
          )
          .addTo(map);
      });
      map.on('mouseenter', 'landing-point-geo', () => {
        map.getCanvas().style.cursor = 'pointer'
      })
      map.on('mouseleave', 'landing-point-geo', () => {
        map.getCanvas().style.cursor = ''
      })
    }
  }
  InternetCables.init()
}())
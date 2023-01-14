// TO DO: update dependencies to latest D3, remove jQuery, etc

(function() {
  const ClusterMap = {
    init() {
      window.ClusterMap = this

      if (window.d3 && typeof d3.select === 'function') {
				this.run()
      } else {
        let count = 0
        const interval = setInterval(() => {
					if (window.d3 && typeof d3.select === 'function') {
						this.run()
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

		run() {
			this.insertContainer()
			this.buildMap()
		},

		insertContainer() {
			var pageContent = document.querySelector('.page-content')
			pageContent.insertAdjacentHTML('afterbegin', '<div id="map"></div>')
		},

		buildMap() {
			var width = 1000,
				height = 600;

			// create the <svg> element
			var svg = d3.select('#map').append('svg')
				.attr('viewBox', `0 0 ${width} ${height}`)

			// create a new <g> group element
			var g = svg.append('g');

			// create, scale & translate the map projection
			var projection = d3.geo.albers()
					.scale(1200)
					.translate([450, 300]);

			// Create a path generator.
			var path = d3.geo.path()
					.projection(projection);

			d3.json('/wp-content/projects/code/cluster-map/shipwrecks-geo.json', (error, geoData) => {
				// debugger;
				if (error) return console.error(error);

				var points = geoData.points
				var states = geoData.states

				// create the states
				g.selectAll('.state')
					.data(states.features)
					.enter().append('path')
					.attr('class', function (d) { return `state state-${d.properties.NAME}`; })
					.attr('d', path);

				var pointsRaw = points.features.map(function (d, i) {
					var point = path.centroid(d);
					point.push(d.properties.name);
					return point;
				});

				var quadtree = d3.geom.quadtree()(pointsRaw);

				// Find the nodes within the specified rectangle.
				function search(quadtree, x0, y0, x3, y3) {
					var existingPoints = 0;
					var validData = [];
					quadtree.visit(function (node, x1, y1, x2, y2) {
						var p = node.point;
						if (p) {
							existingPoints++
							p.selected = (p[0] >= x0) && (p[0] < x3) && (p[1] >= y0) && (p[1] < y3);
							if (p.selected) {
								validData.push(p);
							}
						}
						return x1 >= x3 || y1 >= y3 || x2 < x0 || y2 < y0;
					});
					return validData;
				}

				var clusterPoints = [];
				var clusterRange = 25;

				for (var x = 0; x <= width; x += clusterRange) {
					for (var y = 0; y <= height; y += clusterRange) {

						var searched = search(quadtree, x, y, x + clusterRange, y + clusterRange);

						var centerPoint = searched.reduce(function (prev, current) {
							return [prev[0] + current[0], prev[1] + current[1]];
						}, [0, 0]);

						centerPoint[0] = centerPoint[0] / searched.length;
						centerPoint[1] = centerPoint[1] / searched.length;
						centerPoint.push(searched);

						if (centerPoint[0] && centerPoint[1]) {
							clusterPoints.push(centerPoint);
						}
					}
				}

				var pointSizeScale = d3.scale.linear()
					.domain([
						d3.min(clusterPoints, function (d) { return d[2].length; }),
						d3.max(clusterPoints, function (d) { return d[2].length; })
					])
					.rangeRound([1, 75]);

				// create <g> with .point class for each cluster point
				var point = g.selectAll('.point')
					.data(clusterPoints)
					.enter().append('g')
					.attr('class', function (d) { return 'point'; })
					
				// append a scaled circle
				point.append('circle')
					.attr('cx', function (d) { return d[0]; })
					.attr('cy', function (d) { return d[1]; })
					.attr('r', function (d, i) { return pointSizeScale(d[2].length); })
					.on('click', function (d, i) {
						var clusterCount = d[2].length
						console.log(clusterCount);
					})

				// append text conditionally showing the cluster count of each point
				point.append('text')
					.attr('x', function (d) { return d[0]; })
					.attr('y', function (d) { return d[1]; })
					.attr('dy', function (d) { return '.3em'; })
					.text(function (d) { return d[2].length > 100 ? d[2].length : '' })
			});
		},
	}

	ClusterMap.init()
}())

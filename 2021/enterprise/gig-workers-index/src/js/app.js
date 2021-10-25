/**
 * To watch/compile:
 *  - cd into 2021/enterprise/gig-workers-index
 *  - run `make`
 */

// NPM modules
const _ = {};

const d3 = require('d3');
const data = require('./data-index');


let isMobile = window.innerWidth < 500 ? true : false;

let scales = {
  fi_sa: d3.scaleLinear().domain(d3.extent(data.map(d=> d.fi_sa))),
  emo: d3.scaleLinear().domain(d3.extent(data.map(d=> d.emo))),
  prospect: d3.scaleLinear().domain(d3.extent(data.map(d=> d.prospect)))
};




function init() {
  if (window.innerHeight > 0) {
    run()
  } else {
    let count = 0
    const interval = setInterval(() => {
      if (window.innerHeight > 0 || count > 10) {
        clearInterval(interval)
        if (window.innerHeight > 0) {
          run()
        }
      }
      count++
    }, 100)
  }
}

function run() {
  drawCountryCharts();

  addEvents();
  onResize();
  window.addEventListener("resize", onResize, true);
}

function addEvents(){}

function drawBaseChart(container, w){
  let svg = container.append('svg')
    .attr('width', w).attr('height', w)
    .append('g')
    .attr('transform', container.classed('main') ? 'translate(' + w/2 + ',' + w/2 + ')' : 'translate(' + w/2 + ',' + w/3*1.8 + ')');

  // draw base rectangle
  const basePts = [[0, scales.fi_sa.range()[1]*-1],
  [ Math.cos(Math.PI/180*30) * scales.emo.range()[1], Math.sin(Math.PI/180*30) * scales.emo.range()[1]],
  [ Math.cos(Math.PI/180*30) * scales.prospect.range()[1] * -1, Math.sin(Math.PI/180*30) * scales.prospect.range()[1]]]

  drawThreeRectangles(basePts[0], basePts[1], basePts[2],svg, 'base');


  if (container.classed('main')) {
      var arrow = svg.append('defs')
      .append('marker')
      .attr('id','arrow')
      .attr('markerUnits', 'strokeWidth')
      .attr('markerWidth', 12)
      .attr('markerHeight', 12)
      .attr('viewBox', '0 0 12 12')
      .attr('refX', 6)
      .attr('refY', 6)
      .attr("orient","auto")

      arrow
        .append('path')
        .attr('d', 'M2,2 L10,6 L2,10 L6,6 L2,2')
        .attr('class','arrowhead')


      svg.append('line')
        .attr('class','arrow-line')
        .attr('y2', basePts[0][1])
        .attr("marker-end","url(#arrow)");

      svg.append('line')
        .attr('class','arrow-line')
        .attr('x2',basePts[1][0])
        .attr('y2', basePts[1][1])
        .attr("marker-end","url(#arrow)");

      svg.append('line')
        .attr('class','arrow-line')
        .attr('x2',basePts[2][0])
        .attr('y2', basePts[2][1])
        .attr("marker-end","url(#arrow)");
  }


  // draw overall rectangle
  const baseDt = data.filter(d=> d.cty == 'overall')[0];
  let pt_fi_sa = [0, scales.fi_sa(baseDt['fi_sa'])*-1];
  let pt_emo = [ Math.cos(Math.PI/180*30) * scales.emo(baseDt['emo']),
                Math.sin(Math.PI/180*30) * scales.emo(baseDt['emo'])];
  let pt_prospect = [ Math.cos(Math.PI/180*30) * scales.prospect(baseDt['prospect'])*-1,
                    Math.sin(Math.PI/180*30) * scales.prospect(baseDt['prospect'])];

  drawThreeRectangles(pt_fi_sa, pt_emo, pt_prospect, svg, 'overall');

  if (container.classed('main')) {

      // append overall circle
      svg.append('circle')
        .attr('cx', pt_fi_sa[0])
        .attr('cy', pt_fi_sa[1])
        .attr('r',3)
        .style('fill','#F3FFF9')
        .style('stroke','#444')

      svg.append('circle')
        .attr('cx', pt_emo[0])
        .attr('cy', pt_emo[1])
        .attr('r',3)
        .style('fill','#F3FFF9')
        .style('stroke','#444')

      svg.append('circle')
        .attr('cx', pt_prospect[0])
        .attr('cy', pt_prospect[1])
        .attr('r',3)
        .style('fill','#F3FFF9')
        .style('stroke','#444')

      // wrap label text
      let textWidth = 100;
      svg.append('text').attr('class','label-text')
        .attr('x', basePts[0][0]).attr('y', isMobile ? basePts[0][1]-25: basePts[0][1]-30)
        .text('Does it make good money?')
        .style('text-anchor', 'middle')
        .attr('dy',0)
        .call(wrap, textWidth)
          .selectAll('tspan')
          .attr('x', basePts[0][0])

      svg.append('text').attr('class','label-text')
        .attr('x', basePts[1][0]).attr('y', basePts[1][1])
        .text('Does it make you happy?')
        .style('text-anchor', isMobile? 'middle': 'start')
        .attr('dy',1)
        .call(wrap, textWidth)
          .selectAll('tspan')
          .attr('x', basePts[1][0])

      svg.append('text').attr('class','label-text')
        .attr('x', basePts[2][0]).attr('y', basePts[2][1])
        .style('text-anchor', isMobile? 'middle': 'end')
        .text('Is it lasting?')
        .attr('dy',1)
        .call(wrap, textWidth)
          .selectAll('tspan')
          .attr('x', basePts[2][0]-4)

      const annotations = svg.append('g').attr('class','annotations')
        .attr('transform','translate('+ (basePts[2][0]-10)+ ',' + (basePts[0][1]+basePts[2][1])/2 + ')');

      annotations.append('text')
        .attr('class','annotation')
        .attr('dy',0)
        .text('The average gig worker')
        .call(wrap, 80);


      const annArrow = annotations.append('g')
        .attr('class','ann-arrow')
        .attr('transform',window.innerWidth<400 ? 'translate(40,0)scale(0.6)': 'translate(40,0)')
      annArrow.append('path')
        .attr('d','M69.3,19.2c-2.8,2-1.3,5-1.3,5l-5.3-2.3')
      annArrow.append('path')
        .attr('d','M1.7,10.6C24.6-4.6,47.4-0.4,67.3,23')




  } else {
      // wrap label text
      svg.append('text').attr('class','annotation-text country fi_sa')
        .attr('x', basePts[0][0]).attr('y', basePts[0][1])
        .text('Finance')
        .style('text-anchor', 'middle')
        .attr('dy',-2)

      svg.append('text').attr('class','annotation-text country emo')
        .attr('x', basePts[1][0]+10).attr('y', basePts[1][1])
        .text('Emotion')
        .style('text-anchor', 'end')
        .attr('dy',10)

      svg.append('text').attr('class','annotation-text country prospect')
        .attr('x', basePts[2][0]-10).attr('y', basePts[2][1])
        .style('text-anchor', 'start')
        .text('Job security')
        .attr('dy',10)
  }


}

function drawThreeRectangles(pt1,pt2,pt3, container, layerName) {

  container.append('polygon').attr('class', layerName)
  .attr("points", [pt1, pt2, [0,0]].join(' '))

  container.append('polygon').attr('class', layerName)
  .attr("points", [pt3, pt2, [0,0]].join(' '))

  container.append('polygon').attr('class', layerName)
  .attr("points", [pt1, pt3, [0,0]].join(' '))

}

function drawCountryCharts() {

  const countryContainers = d3.select('.graphic.countries')
    .selectAll('.country')
    .data(data.filter(d=>d.cty!=='overall'))
    .enter().append('div')
    .attr('class',d=> 'country '+ d.cty);

  countryContainers.append('h4')
    .attr('class','country-label')
    .html(d=>d.cty);

  let w = d3.select('.graphic.countries .country.Russia').node().getBoundingClientRect().width;

  countryContainers.each((d,i, x)=>{

    scales.fi_sa.range([0,w/2]);
    scales.emo.range([0,w/2]);
    scales.prospect.range([0,w/2]);

    let container = d3.select(x[i]);
    drawBaseChart(container, w);

    let svg = container.select('svg g');
    drawCountryTriangle(svg, d);

    container
      .on('mouseover',()=>{
        container.selectAll('.annotation-text.country').classed('visible',true);
        container.selectAll('.annotations circle').classed('visible',true);
      })
      .on('mouseout', ()=>{
        container.selectAll('.annotation-text.country').classed('visible', false);
        container.selectAll('.annotations circle').classed('visible',false);
      })

  })

}

function drawCountryTriangle(svg, countryDt){

  let pt_fi_sa = [0, scales.fi_sa(countryDt['fi_sa'])*-1];
  let pt_emo = [ Math.cos(Math.PI/180*30) * scales.emo(countryDt['emo']),
                Math.sin(Math.PI/180*30) * scales.emo(countryDt['emo'])];
  let pt_prospect = [ Math.cos(Math.PI/180*30) * scales.prospect(countryDt['prospect'])*-1,
                    Math.sin(Math.PI/180*30) * scales.prospect(countryDt['prospect'])];

  drawThreeRectangles(pt_fi_sa, pt_emo, pt_prospect, svg, 'country');


  var annotation1 = svg.append('g').attr('class','annotations')
    .attr('transform','translate(' + pt_fi_sa[0]+ ',' + pt_fi_sa[1] + ')');

  annotation1
    .append('circle')
    .attr('class','annotation-circle')
    .attr('r',3)

  var annotation2 = svg.append('g').attr('class','annotations')
    .attr('transform','translate(' + pt_emo[0]+ ',' + pt_emo[1] + ')');

  annotation2
    .append('circle')
    .attr('class','annotation-circle')
    .attr('r',3)

  var annotation3 = svg.append('g').attr('class','annotations')
    .attr('transform','translate(' + pt_prospect[0]+ ',' + pt_prospect[1] + ')');

  annotation3
    .append('circle')
    .attr('class','annotation-circle')
    .attr('r',3)

  scales.fi_sa.range([0,1]);
  scales.emo.range([0,1]);
  scales.prospect.range([0,1]);

  svg.select('text.fi_sa').text('Finance: ' + Math.round(scales.fi_sa(countryDt['fi_sa'])*100)/100)
  svg.select('text.emo').text('Emotion: ' + Math.round(scales.emo(countryDt['emo'])*100)/100)
  svg.select('text.prospect').text('Security: ' + Math.round(scales.prospect(countryDt['prospect'])*100)/100)

}


function wrap(text, width) {
  text.each(function() {
    var text = d3.select(this),
        words = text.text().split(/\s+/).reverse(),
        word,
        line = [],
        lineNumber = 0,
        lineHeight = 1.1, // ems
        y = text.attr("y"),
        dy = parseFloat(text.attr("dy")),
        tspan = text.text(null).append("tspan").attr("x", 0).attr("y", y).attr("dy", dy + "em");
    while (word = words.pop()) {
      line.push(word);
      tspan.text(line.join(" "));
      if (tspan.node().getComputedTextLength() > width) {
        line.pop();
        tspan.text(line.join(" "));
        line = [word];
        tspan = text.append("tspan").attr("x", 0).attr("y", y).attr("dy", ++lineNumber * lineHeight + dy + "em").text(word);
      }
    }
  });
}

function onResize(){
  const message = {
    type: 'height',
    content: document.body.clientHeight
  }
  window.parent.postMessage(JSON.stringify(message), location.origin)
}

// Bind on-load handler
document.addEventListener("DOMContentLoaded", () => {
  init();
});
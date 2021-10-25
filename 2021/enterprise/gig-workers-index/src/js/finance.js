/**
 * To watch/compile:
 *  - cd into 2021/enterprise/gig-workers-index
 *  - run `make`
 */

const d3 = require('d3');
let data = require('./data-finance');

let isMobile = window.innerWidth < 500 ? true : false;
let chartContainer = d3.select('.finance .graphic');


function init() {

    data = d3.nest().key(d=> d.cty).entries(data);
    onResize()
    window.addEventListener("resize", onResize, true);
}

function drawCharts(){

    let chartW = chartContainer.node().getBoundingClientRect().width - 110;
    let chartH = 30, margin = 10;
    let xScale = d3.scaleLinear().domain([-1, 3.3]).range([0, chartW - 2*margin]);

    let countries = chartContainer.selectAll('div.country')
        .data(data).enter().append('div').attr('class','country');

    countries.append('div').attr('class','country-label').html(d=> d.key);

    let chart = countries.append('svg')
        .attr('width', chartW)
        .attr('height', d=> d.key == 'Ukraine' ? (chartH+40) : chartH)
        .append('g')
        .attr('transform','translate(' + margin + ',0)');

    chart.append('line')
        .attr('class','gridline')
        .attr('x2', chartW)
        .attr('y1', chartH/2)
        .attr('y2', chartH/2)

    chart.selectAll('line.vertical')
        .data([-1,0,1,2])
        .enter().append('line')
        .attr('class',(d)=> d == 0 ? 'vertical gridline zero':'vertical gridline')
        .attr('x1', d=> xScale(d))
        .attr('x2', d=> xScale(d))
        .attr('y2', chartH)

    let occs = chart
        .selectAll('g.occupation')
        .data(d=> d.values)
        .enter().append('g')
        .attr('class',d=> 'occupation ' + d.occ.split(' ').join('_'))
        .attr('transform',d=> 'translate(' + xScale(d.diff) + ',' + chartH/2 + ')')
        .on('mouseover', (d,i,x)=>{
            
            d3.selectAll('g.occupation.' + d.occ.split(' ').join('_')).classed('visible', true).raise();
        })
        .on('mouseout', ()=>{
            d3.selectAll('g.occupation.visible').classed('visible',false)
        })

    occs.append('circle')
        .attr("r", isMobile ? 5 : 6)

    occs.append('text')
        .attr('class','background')
        .attr('x', d=> (xScale(d.diff) > (chartW - 2*margin - 120)) ? -8 : 8)
        .attr('dy', 3)
        .text((d,i)=> {
            return d.cty == 'Argentina' ? (Math.abs(Math.round(d.diff*100)/100) + 'x minimum wage') : (Math.abs(Math.round(d.diff*100)/100) + 'x');
        })
        .style('text-anchor', (d,i) => {
            return (xScale(d.diff) > (chartW - 2*margin - 120)) ? 'end' : 'start';
        })

    occs.append('text')
        .attr('x', d=> (xScale(d.diff) > (chartW - 2*margin - 120)) ? -8 : 8)
        .attr('dy', 3)
        .text((d,i)=> {
            return d.cty == 'Argentina' ? (Math.abs(Math.round(d.diff*100)/100) + 'x minimum wage') : (Math.abs(Math.round(d.diff*100)/100) + 'x');
        })
        .style('text-anchor', (d,i) => {
            return (xScale(d.diff) > (chartW - 2*margin - 120)) ? 'end' : 'start';
        })
    
    const textWidth = xScale(1) - xScale(0);
    chart.filter(d=> d.key == 'Ukraine')
        .selectAll('text.grid-label')
        .data([-1,0,1,2])
        .enter().append('text')
        .attr('class','grid-label')
        .attr('x', d=> xScale(d))
        .attr('y', chartH)
        .attr('dy',1)
        .text(d=> {
            if (d == 0) {return '1x minimum wage'}
            else if (d==1) {return "2x"}
            else if (d==2) {return "3x"}
            return 0;})
        .call(wrap, textWidth)
        .selectAll('tspan')
        .attr('x', d=> xScale(d))
  

    
    chartContainer.append('svg')
        .style('margin-left',110)
        .attr('height',20).attr('width', chartW)
        .append('text')
        .attr('class', 'grid-label')
        .attr('x', chartW/2)
        .attr('y', 10)
        .text(isMobile ? 'Salary vs. Minimum wage' : 'Salary compared to minimum wage')
    

    
    
    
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
    chartContainer.html('');
    drawCharts();
    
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
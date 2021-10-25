/**
 * To watch/compile:
 *  - cd into 2021/enterprise/gig-workers-index
 *  - run `make`
 */

// NPM modules
const _ = {};
_.assign = require('lodash.assign');

const d3 = require('d3');
// _.assign({},
//   require("d3-selection"),
//   require('d3-scale'),
//   // require("d3-request"),
//   require('d3-collection')
// );

const data = require('./data-emotions');

const colorData = {
  worry: ['#99C7FF','#B2D4FF', '#CCE3FF','#E5F1FF'],
  angry: ['#EFB8B5','#F3CAC7','#F7DCDA','#FBEDEC'],
  happy: ['#FFC200','#FFD759','#FFEDB2','#FFF9E5'],
  sad: ['#9EEBC4','#B6F0D3','#CFF5E2','#E6FAF0'],
  tired: ['#FDD499','#FDDEB2','#FEE9CC','#FEF4E5'],
  unsafe: ['#DF99FF','#E7B2FF','#EFCCFF','#F7E5FF']
}

const occText = {
  'all': 'How workers feel at work depend on the occupation and the country they live in. Many gig workers say they are often happy at work, but that is tempered by frequent feelings of insecurity and anger.',
  'Driver': "Driving is a relatively stressful job in most countries, but particularly in South Asia. Drivers in India and Pakistan felt more unsafe and more tired than in most other countries.",
  'Delivery worker': "Delivery work is the most stressful type of platform work covered by our survey.  Workers were most likely to report feeling unsafe, tired, worried, and angry at work.",
  'Care provider': "Care workers on platforms generally felt safer and less worried than those on delivery and ride-hailing services. In most countries, except Turkey, they reported a reasonable degree of happiness.",
  'Domestic worker': "Domestic workers worldwide reported feeling happy more frequently than any other emotion. Relatively few said they felt worried frequently at work, except in Brazil."
}

let pymChild;
let dt, emotionDt;
let currentOcc = 'all';
let emotionInfoBox = d3.select('.emotion-box');
let isMobile = window.innerWidth < 500 ? true : false;

function init() {
  dt = d3.nest().key(d=>d.cty).key(d=>d.occ)
    .entries(data);

  emotionDt = d3.nest()
    .key(d=>d.emo)
    .key(d=>d.occ)
    .sortValues((a,b)=> b.frequency - a.frequency)
    .map(data);

  addGraphicForEmotions();


  let graphWidth = Math.min(250,Math.max(window.innerWidth/4.1,200)),
      margin = 35,
      xScale = d3.scaleLinear().domain([2.5,5]).range([margin, graphWidth/2-margin/2]);

  if (isMobile) {
    graphWidth = Math.min(250,Math.max(window.innerWidth/4.1,170));
    xScale = d3.scaleLinear().domain([2.5,5]).range([margin, graphWidth/2-margin/3*2]);
  }

  const countryContainers = d3.select("#content #graphic").selectAll('div.country')
    .data(dt).enter().append('figure')
    .attr('class',d=> 'country '+d.key)
    .append('svg')
    .attr('viewBox', `0 0 ${graphWidth} ${graphWidth}`)
    .append('g')
    .attr('transform','translate(' + graphWidth/2 + ',' + graphWidth/2 + ')')

  // draw background arcs
  let arcContainer = countryContainers.selectAll('.arc')
    .data(d3.keys(colorData))
    .enter().append('g')
    .attr('class',d => d + ' arc')
    .attr('transform',(d,i)=> 'rotate(' + (i) * (360/6) + ')');

  arcContainer
    .each(function(d,i, x){
      let cty = d3.select(this.parentNode).data()[0].key;

      d3.select(this)
        .on('mouseover', ()=> {
          emotionInfoBox.classed('visible',true);
          d3.selectAll('.arc.'+d).classed('highlighted',true);
          rearrangeEmoGraph(d,cty);
          showEmoInfo(d, cty);
        })
        .on('mousemove', ()=>{
            let position = d3.mouse(d3.select('#graphic').node());
            let xPos = position[0] > window.innerWidth - 130 ? position[0] - 260 : (position[0] > 130 ? position[0]-130 : position[0]) ,
                yPos = position[1] - 190;
              if (isMobile) {
                emotionInfoBox.style('left','10px').style('top', yPos + 'px');
              } else {
                emotionInfoBox.style('left', xPos + 'px').style('top', yPos + 'px');

              }

        })
        .on('mouseout',()=>{
          emotionInfoBox.classed('visible',false);
          d3.selectAll('.arc.highlighted').classed('highlighted',false);
        })
    })



  arcContainer.selectAll('.subarc')
    .data(d=> colorData[d]).enter().append('path')
    .attr("d", (d,i)=> {
      const arc = d3.arc().innerRadius(0).outerRadius(xScale(4.5-i*0.5)).startAngle(0).endAngle(Math.PI/3);
      return arc();
    })
    .style('fill', (d,i)=>d)


  const occupationContainers = countryContainers.selectAll('g.occupation')
    .data(d=> d.values).enter().append('g')
    .attr('class',d=>'occupation ' + (d.key).split(' ').join('_'))

  const emoContainers = occupationContainers.selectAll('g.emotion')
    .data(d=>d.values).enter().append('g')
    .attr('class',d=> 'emotion ' + d.emo);

  emoContainers.append('line')
  .attr('x2', (d,i)=> Math.cos(Math.PI/3*i) * graphWidth/2)
  .attr('y2', (d,i)=> Math.sin(Math.PI/3*i) * graphWidth/2)
  .attr('class','gridline')


  emoContainers.append('text')
    .attr('x', (d,i)=> Math.cos(Math.PI/3*i) * (graphWidth/3+10))
    .attr('y', (d,i)=> Math.sin(Math.PI/3*i) * (graphWidth/3+10))
    .text(d=> d.emo == 'worry'? 'worried' : d.emo)
    .attr('dy',4)
    .attr('class','emo-label')

  emoContainers.each((d,i)=>{
    d.x = Math.cos(Math.PI/3*i) * xScale(d.frequency);
    d.y = Math.sin(Math.PI/3*i) * xScale(d.frequency);
  })

  emoContainers.append("line")
  .attr('class',d=> 'line '+d.emo)
  .attr('x1', d =>d.x)
  .attr('y1', d=> d.y)
  .attr('x2', (d,i,x)=>{
    if (i>0) {
      let prevPt = d3.select(x[i-1]).data()[0];
      return prevPt.x;
    } else {
      let prevPt = d3.select(x[x.length-1]).data()[0];
      return prevPt.x;
    }
  })
  .attr('y2', (d,i,x)=>{
    if (i>0) {
      let prevPt = d3.select(x[i-1]).data()[0];
      return prevPt.y;
    } else {
      let prevPt = d3.select(x[x.length-1]).data()[0];
      return prevPt.y;
    }
  })

  emoContainers.append('circle')
    .attr('cx', d=>d.x)
    .attr('cy', d=>d.y)
    .attr('r',3);

  countryContainers.append('text')
    .attr('dy',4)
    .attr('class','country-label')
    .text(d=> d.key);


  addEvents();
  onResize();
  window.addEventListener("resize", onResize, true);
}

function rearrangeEmoGraph(emotion, cty) {

  emotionInfoBox.selectAll('circle.selected').classed('selected',false);

  let scale = d3.scaleLinear()
    .domain([2,4.3])
    .range([0,200]);

  let circles = emotionInfoBox.selectAll('circle')
    .data(emotionDt.get(emotion).get(currentOcc))

  circles
  .attr('cx', d=> scale(d.frequency))

  circles.filter(d=>d.cty == cty).classed('selected',true).raise();


}

function addGraphicForEmotions(){
  let container = emotionInfoBox.select('.graph')
    .append('svg').attr('width',200).attr('height', 30)
    .append('g').attr('transform','translate(0,5)');

  let scale = d3.scaleLinear()
    .domain([2,4.3])
    .range([0,200]);


  container.append('line').attr('x2', 200);
  container.selectAll('.label')
    .data([2,3,4]).enter().append('text')
    .attr('x', d=> scale(d))
    .attr('y', 14)
    .attr('dy',4)
    .text((d)=>{
      if (d == 2) {return 'Rarely';}
      else if (d == 3) {return 'Sometimes';}
      else {return 'Often';}
    })
    .style('text-anchor',(d)=>{
      if (d == 2) {return 'start';}
      else if (d == 3) {return 'middle';}
      else {return 'middle';}
    })

  container.selectAll('circle')
    .data(emotionDt.get('angry').get('all'))
    .enter().append('circle')
    .attr('cx', d=> scale(d.frequency))
    .attr('cy',0)
    .attr('r',4)

}


function addEvents(){
  d3.selectAll('#selectors button')
    .on('click', (d,i, x) => {
      showOccupation(x[i].innerHTML);
    })
}

function showEmoInfo(emotion, cty) {

  let relatedVals = emotionDt.get(emotion).get(currentOcc);
  let rank = relatedVals.map(d=>d.cty).indexOf(cty);
  let name = currentOcc == 'all' ? 'Gig workers' : currentOcc + 's';
  let em  = emotion == 'worry'? 'worried' : emotion;
  let cmp = rank > 6 ? 'less' : 'more';
  emotionInfoBox.select('p')
    .html('<span class="name">' + name + "</span> in <span class='cty'>" + cty
      + '</span> feel <span>'  + em + '</span> at work <span>' + cmp + ' frequently </span>'
      + 'than those in other countries.');

}

function showOccupation(cls){

  const id = cls.split(' ').join('_');
  if (id == 'all') {
    resetOccupation();
  } else {
    d3.selectAll('.occupation.selected').classed('selected', false);
    d3.selectAll('.occupation.all').classed('hidden', true);
    d3.selectAll('.occupation.'+ id)
    .classed('selected',true);

  }

  d3.select('#selectors .selected').classed('selected',false);
  d3.select('#selectors .'+id).classed('selected',true);
  currentOcc = cls;

  updateOccupationText(occText[currentOcc]);
}

function resetOccupation(){
  d3.selectAll('.occupation.selected').classed('selected', false);
  d3.selectAll('.occupation.all').classed('hidden', false);
  currentOcc= 'all';
  updateOccupationText(occText[currentOcc]);
}

function updateOccupationText(){
  const message = {
    type: 'text',
    selector: '.occupation-emotion-text',
    content: occText[currentOcc]
  }
  window.parent.postMessage(JSON.stringify(message), location.origin)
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
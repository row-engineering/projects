// Check for dark mode via URL parameter
function checkDarkMode() {
  const params = new URLSearchParams(location.search);
  if (params.get('dark') === '1') {
    document.body.classList.add('dark-mode');
    console.log("✓ Dark mode enabled");
  }
}

checkDarkMode();

const tooltip = d3.select(".tooltip");
let activeTouchTarget = null;
let currentWidth = window.innerWidth;
let isLoading = false;

console.log("Script loaded, tooltip:", tooltip);

function clearContainer(container) {
  if (typeof container === 'string') {
    container = document.getElementById(container);
  }
  while (container && container.firstChild) {
    container.removeChild(container.firstChild);
  }
}

function addInteractivity(svgFileName) {
  if (isLoading) return;
  isLoading = true;
  
  console.log(`Loading ${svgFileName}...`);

  const container = document.getElementById('viz-container');
  
  // Clear the container completely before loading new content
  clearContainer(container);

  d3.xml(svgFileName).then(xml => {
    console.log(`✓ ${svgFileName} loaded successfully`);

    container.appendChild(xml.documentElement);

    const svg = d3.select('#viz-container svg');
    svg
      .attr("width", "100%")
      .attr("height", null)
      .attr("preserveAspectRatio", "xMinYMin meet")
      .style("pointer-events", "auto")
      .style("display", "block");

    const style = document.createElement("style");
    style.textContent = `
      #viz-container path.flow {
        transition: opacity 0.2s ease;
      }
    `;
    document.head.appendChild(style);

    d3.csv("sankey-final.csv").then(data => {
      console.log(`✓ CSV loaded with ${data.length} rows`, data[0]);

      let matchCount = 0;

      data.forEach(d => {
        const selectorSource = d.SatState.trim().replace(/\./g, "").replace(/\s+/g, "_");
const selectorTarget = d.LVState.trim().replace(/\./g, "").replace(/\s+/g, "_");
const encodedLinkId = `${selectorSource}_${selectorTarget}`;

        const link = svg.select(`#${encodedLinkId}`);
        if (!link.empty()) {
          matchCount++;

          link.classed("flow", true)
            .style("opacity", 0.7)
            .style("cursor", "pointer")
            .style("pointer-events", "all")
            .on("mouseenter", event => {
              svg.selectAll("path.flow").style("opacity", 0.5);
              d3.select(event.currentTarget).style("opacity", 1);
              tooltip
                .style("opacity", 1)
                .html(`<strong>${d.SatState} → ${d.LVState}</strong><br>${d.Count} launches`)
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 20) + "px");
            })
            .on("mouseleave", () => {
              svg.selectAll("path.flow").style("opacity", 0.7);
              tooltip.style("opacity", 0);
            })
            .on("touchstart", event => {
              event.preventDefault();
              const touch = event.touches[0];
              svg.selectAll("path.flow").style("opacity", 0.7);
              d3.select(event.currentTarget).style("opacity", 1);

              if (activeTouchTarget && activeTouchTarget !== event.currentTarget) {
                tooltip.style("opacity", 0);
              }

              activeTouchTarget = event.currentTarget;

              tooltip
                .style("opacity", 1)
                .html(`<strong>${d.SatState} → ${d.LVState}</strong><br>${d.Count} launches`)
                .style("left", (touch.pageX + 10) + "px")
                .style("top", (touch.pageY - 20) + "px");
            });
        }

        const node = svg.select(`#${selectorSource}`);
        if (!node.empty()) {
          matchCount++;
          node
            .style("cursor", "pointer")
            .style("pointer-events", "all")
            .on("mouseenter", event => {
              tooltip
                .style("opacity", 1)
                .html(`<strong>${d.SatState}</strong><br>${d.Count} launches`)
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 20) + "px");
            })
            .on("mousemove", event => {
              tooltip
                .style("left", (event.pageX + 10) + "px")
                .style("top", (event.pageY - 20) + "px");
            })
            .on("mouseleave", () => {
              tooltip.style("opacity", 0);
            });
        }
      });

      console.log(`✓ Total matches: ${matchCount}`);
      
      isLoading = false;
      
      // Send height after content loads and SVG renders
      setTimeout(sendSize, 100);
    }).catch(err => {
      console.error(`✗ Error loading CSV:`, err);
      isLoading = false;
    });
  }).catch(err => {
    console.error(`✗ Error loading ${svgFileName}:`, err);
    isLoading = false;
  });
}

// Height communication for iframe embedding
function sendSize() {
  const container = document.getElementById('viz-container');
  const svg = container.querySelector('svg');
  
  if (svg) {
    // Get the actual rendered height of the SVG
    const bbox = svg.getBBox();
    const viewBox = svg.getAttribute('viewBox');
    
    let height;
    if (viewBox) {
      const vbValues = viewBox.split(' ');
      height = parseFloat(vbValues[3]);
    } else {
      height = bbox.height;
    }
    
    // Add some padding
    const totalHeight = Math.ceil(height) + 0;
    
    const data = {
      type: 'height',
      content: totalHeight
    };
    
    console.log('Sending height:', totalHeight);
    window.parent.postMessage(JSON.stringify(data), '*');
  }
}

// Hide tooltip on scroll
window.addEventListener("scroll", () => {
  tooltip.style("opacity", 0);
  activeTouchTarget = null;
});

function loadResponsiveSankey() {
  const width = window.innerWidth;

  console.log("Window width:", width);
  console.log("Loading:", width <= 500 ? "mobile" : "desktop");

  // Only reload if we're actually switching between mobile/desktop
  const wasMobile = currentWidth <= 500;
  const isMobile = width <= 500;
  
  if (wasMobile !== isMobile || !document.querySelector('#viz-container svg')) {
    currentWidth = width;
    
    if (isMobile) {
      addInteractivity("assets/viz-final-mobile.svg?13");
    } else {
      addInteractivity("assets/viz-final-desktop.svg?13");
    }
  }
}

// Initial load
loadResponsiveSankey();

// Debounce resize to prevent multiple rapid reloads
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    loadResponsiveSankey();
  }, 250);
});
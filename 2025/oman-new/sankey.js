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

console.log("Script loaded, tooltip:", tooltip);

function clearContainer(id) {
  const container = document.getElementById(id);
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
}

function addInteractivity(containerId, svgFileName) {
  console.log(`Loading ${svgFileName} into ${containerId}...`);

  const container = document.getElementById(containerId);
  console.log(`Container ${containerId} visibility:`, getComputedStyle(container).display);

  // Always clear the container before appending new SVG
  clearContainer(containerId);

  d3.xml(svgFileName).then(xml => {
    console.log(`✓ ${svgFileName} loaded successfully`);

    container.appendChild(xml.documentElement);

    const svg = d3.select(`#${containerId} svg`);
    svg
      .attr("width", "100%")
      .attr("height", null)
      .attr("preserveAspectRatio", "xMinYMin meet")
      .style("pointer-events", "auto");

    const style = document.createElement("style");
    style.textContent = `
      #${containerId} path.flow {
        transition: opacity 0.2s ease;
      }
    `;
    document.head.appendChild(style);

    d3.csv("sankey-final.csv").then(data => {
      console.log(`✓ CSV loaded with ${data.length} rows`, data[0]);

      let matchCount = 0;

      data.forEach(d => {
        const selectorSource = d.SatState.trim().replace(/\s+/g, "_");
        const selectorTarget = d.LVState.trim().replace(/\s+/g, "_");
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
      
      // Height communication for iframe embedding
      const data = {
        type: 'height',
        content: document.body.clientHeight
      };
      window.parent.postMessage(JSON.stringify(data), location.origin);
    }).catch(err => console.error(`✗ Error loading CSV:`, err));
  }).catch(err => console.error(`✗ Error loading ${svgFileName}:`, err));
}

// Hide tooltip on scroll
window.addEventListener("scroll", () => {
  tooltip.style("opacity", 0);
  activeTouchTarget = null;
});

function loadResponsiveSankey() {
  const width = window.innerWidth;
  const desktop = document.getElementById("viz-desktop");
  const mobile = document.getElementById("viz-mobile");

  console.log("Window width:", width);
  console.log("Active container:", width <= 600 ? "mobile" : "desktop");

  if (width <= 400) {
    // Clear desktop and ensure mobile is loaded
    clearContainer("viz-desktop");
    if (!mobile.querySelector("svg")) {
      addInteractivity("viz-mobile", "viz-final-mobile.svg");
    }
  } else {
    // Clear mobile and ensure desktop is loaded
    clearContainer("viz-mobile");
    if (!desktop.querySelector("svg")) {
      addInteractivity("viz-desktop", "viz-final-desktop.svg");
    }
  }
}

loadResponsiveSankey();
window.addEventListener("resize", () => {
  loadResponsiveSankey();
  
  // Update height on resize
  const data = {
    type: 'height',
    content: document.body.clientHeight
  };
  window.parent.postMessage(JSON.stringify(data), location.origin);
});
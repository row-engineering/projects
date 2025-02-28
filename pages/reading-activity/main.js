
    const STORAGE_KEY = "row.article_history";
    const pageContent = document.querySelector("div.page-content");
    
    // Create container and button elements
    const historyContainer = document.createElement("div");
    historyContainer.id = "history-container";
    
    const resetButton = document.createElement("button");
    resetButton.id = "reset-history";
    resetButton.className = "button";
    resetButton.textContent = "Clear History";
    
    // Append elements to page content
    pageContent.appendChild(historyContainer);
    pageContent.appendChild(resetButton);
    
    function formatDate(timestamp) {
        return new Date(timestamp).toLocaleDateString();
    }
    
    function renderHistory() {
        const historyData = localStorage.getItem(STORAGE_KEY);
        if (!historyData) {
            historyContainer.innerHTML = "<p>No article history found.</p>";
            return;
        }
        
        const data = JSON.parse(historyData);
        let html = '';//`<h3>Your Reading History</h3>`;
        html += `<p><strong>Total Articles Read:</strong> ${data.count}</p>`;
        
        // html += `<h4>Weekly Activity</h4><ul class="history-list">`;
        html += `<h4>Activity By Week</h4><ul class="history-list">`;
        data.days.forEach(day => {
            html += `<li><strong>${formatDate(day.day)}</strong>: ${day.count} articles</li>`;
        });
        html += `</ul>`;
        
        html += `<h4>Weekly Topics</h4><ul class="history-list">`;
        data.weeks.forEach(week => {
            const series = Object.keys(week.series).join(", ") || "None";
            const regions = Object.keys(week.regions).join(", ") || "None";
            html += `<li><strong>${formatDate(week.week)}</strong> - Topics: ${series}, Regions: ${regions}</li>`;
        });
        html += `</ul>`;
        
        historyContainer.innerHTML = html;
    }
    
    resetButton.addEventListener("click", function () {
        localStorage.removeItem(STORAGE_KEY);
        renderHistory();
    });
    
    renderHistory();

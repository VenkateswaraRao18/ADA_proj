document.addEventListener("DOMContentLoaded", () => {
  if (typeof Chart === "undefined") return;

  Chart.defaults.color = "#dbe6ff";
  Chart.defaults.font.family = "Inter";
  Chart.defaults.plugins.legend.labels.usePointStyle = true;

  const barEl = document.getElementById("priceChart");
  const pieEl = document.getElementById("categoryChart");
  const lineEl = document.getElementById("salesChart");

  if (barEl) {
    new Chart(barEl, {
      type: "bar",
      data: {
        labels: ["Studio", "1BHK", "2BHK", "3BHK", "Penthouse"],
        datasets: [{
          label: "Avg Monthly Price ($)",
          data: [1200, 1550, 1950, 2450, 3400],
          backgroundColor: ["#4f46e5", "#6366f1", "#06b6d4", "#3b82f6", "#8b5cf6"],
          borderRadius: 10
        }]
      },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  if (pieEl) {
    new Chart(pieEl, {
      type: "pie",
      data: {
        labels: ["Residential", "Co-living", "Student Housing", "Luxury"],
        datasets: [{
          data: [46, 21, 18, 15],
          backgroundColor: ["#4f46e5", "#06b6d4", "#14b8a6", "#8b5cf6"],
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true
      }
    });
  }

  if (lineEl) {
    new Chart(lineEl, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: "Qualified Leads",
          data: [180, 220, 260, 300, 360, 420],
          borderColor: "#06b6d4",
          backgroundColor: "rgba(6, 182, 212, 0.2)",
          fill: true,
          tension: 0.35
        }]
      },
      options: {
        responsive: true,
        interaction: { mode: "index", intersect: false }
      }
    });
  }
});

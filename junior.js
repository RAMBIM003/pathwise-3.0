// junior.js — KICD & CBC Aligned Evaluation

const SUBJECTS = [
  "Mathematics", "English", "Kiswahili", "Science", "Social Studies",
  "Agriculture", "Religious Education", "Music", "Art & Craft",
  "Home Science", "Business Studies", "Computer Studies", "French",
  "PE / Sports", "CRE / IRE"
];

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("kjseaForm");
  const toggle = document.getElementById("evalToggleBtn");
  const section = document.getElementById("juniorEvalSection");

  // Toggle form visibility
  toggle.addEventListener("click", () => section.classList.toggle("hidden"));

  // Generate subject rows dynamically
  SUBJECTS.forEach(subject => {
    const row = document.createElement("div");
    row.className = "subject-row";
    row.innerHTML = `
      <label><input type="checkbox" value="${subject}" /> ${subject}</label>
      <select disabled>
        <option value="">—</option>
        ${Array.from({ length: 5 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("")}
      </select>
    `;
    form.appendChild(row);
  });

  // Restrict to 10 selections
  form.querySelectorAll("input[type='checkbox']").forEach(cb => {
    cb.addEventListener("change", () => {
      const selected = form.querySelectorAll("input[type='checkbox']:checked");
      if (selected.length > 10 && cb.checked) {
        cb.checked = false;
        alert("You can only select up to 10 subjects.");
        return;
      }
      cb.closest(".subject-row").querySelector("select").disabled = !cb.checked;
    });
  });
});

function calculateJuniorScores() {
  const form = document.getElementById("kjseaForm");
  const selected = Array.from(form.querySelectorAll("input[type='checkbox']:checked"));
  if (!selected.length) return alert("Please select subjects and rate them first.");

  const pathways = { STEM: 0, Social: 0, Arts: 0 };
  let total = 0;

  selected.forEach(cb => {
    const subject = cb.value;
    const score = Number(cb.closest(".subject-row").querySelector("select").value);
    if (!score) return alert(`Please rate ${subject}.`);
    total += score;

    if (["Mathematics", "Science", "Computer Studies", "Agriculture"].includes(subject))
      pathways.STEM += score;
    else if (["English", "Kiswahili", "Social Studies", "CRE / IRE", "Business Studies"].includes(subject))
      pathways.Social += score;
    else
      pathways.Arts += score;
  });

  const totalField = Object.values(pathways).reduce((a, b) => a + b, 0);
  const results = Object.entries(pathways).map(([f, v]) => ({
    f, p: ((v / totalField) * 100).toFixed(1)
  }));

  // Display results in table
  const display = document.getElementById("careerResultsDisplay");
  const area = document.getElementById("careerResultsArea");
  area.classList.remove("hidden");

  display.innerHTML = `
    <table>
      <thead><tr><th>Pathway</th><th>Strength (%)</th></tr></thead>
      <tbody>${results.map(r => `<tr><td>${r.f}</td><td>${r.p}%</td></tr>`).join("")}</tbody>
    </table>
  `;

  // Render Chart.js
  const ctx = document.getElementById("careerChart").getContext("2d");
  if (window.pathChart) window.pathChart.destroy();

  window.pathChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: results.map(r => r.f),
      datasets: [{
        label: "Strength Distribution (%)",
        data: results.map(r => r.p),
        backgroundColor: ["#2563eb", "#f59e0b", "#10b981"]
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true, max: 100 }
      }
    }
  });
}







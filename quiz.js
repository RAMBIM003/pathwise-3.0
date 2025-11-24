// =====================================================
// === PATHWISE EVALUATION: FULL JS (KCSE + KJSEA + TESTS)
// =====================================================

// === Global Constants ===
const allFields = [
  "Music & Drama / Performing Arts",
  "Hospitality / Tourism / Events",
  "Health / Medicine / Life Sciences",
  "Business / Commerce / Management",
  "Media / Communication / Journalism",
  "Education / Teaching / Training",
  "Tech & Science"
];

// === UI Navigation ===
function showGradeSection() {
  document.getElementById("welcomeSection").style.display = "none";
  document.getElementById("buttonWrapper").style.display = "none";
  document.getElementById("testWrapper").style.display = "flex";
  document.getElementById("gradeSection").style.display = "block";
  document.getElementById("aptitudeSection").style.display = "none";
}

function showAptitudeSection() {
  document.getElementById("welcomeSection").style.display = "none";
  document.getElementById("buttonWrapper").style.display = "none";
  document.getElementById("testWrapper").style.display = "flex";
  document.getElementById("gradeSection").style.display = "none";
  document.getElementById("aptitudeSection").style.display = "block";
}

// =====================================================
// === KCSE DATA ===
const kcseSubjects = {
  "Group II: Sciences": {
    231: "Biology",
    232: "Physics",
    233: "Chemistry",
    237: "General Science"
  },
  "Group III: Humanities": {
    311: "History & Govt",
    312: "Geography",
    313: "CRE",
    314: "IRE"
  },
  "Group IV: Technical / Applied": {
    441: "Home Science",
    442: "Art & Design",
    443: "Agriculture",
    451: "Computer Studies"
  },
  "Group V: Languages & Others": {
    501: "French",
    511: "Music",
    565: "Business Studies"
  }
};

function initKcseForm() {
  const form = document.getElementById("kcseForm");
  let html = "";
  const subjectOptions = Object.entries(kcseSubjects)
    .map(([group, subs]) => {
      return `<optgroup label="${group}">
        ${Object.entries(subs)
          .map(([code, name]) => `<option value="${code}">${name}</option>`)
          .join("")}
      </optgroup>`;
    })
    .join("");

  for (let i = 0; i < 7; i++) {
    html += `
      <div class="input-group">
        <label>Subject ${i + 1}:</label>
        <select id="subject${i + 1}" required>
          <option value="">-- Select --</option>${subjectOptions}
        </select>
        <label style="flex:0.5;margin-left:20px;">Score (1–10):</label>
        <input type="number" id="score${i + 1}" min="1" max="10" required style="flex:0.5;">
      </div>`;
  }
  form.innerHTML = html;
}

// =====================================================
// === KJSEA DATA ===
const kjseaSubjects = [
  "English",
  "Kiswahili / KSL",
  "Mathematics",
  "Integrated Science",
  "Health Education",
  "Pre-Technical & Pre-Career Education",
  "Social Studies",
  "Religious Education",
  "Business Studies",
  "Agriculture",
  "Life Skills Education",
  "Sports & Physical Education",
  "Visual Arts",
  "Performing Arts",
  "Home Science",
  "Computer Science",
  "Foreign Language",
  "Kenyan Sign Language",
  "Indigenous Language"
];

function initKjseaForm() {
  const form = document.getElementById("kjseaForm");
  let html = "";
  kjseaSubjects.forEach((subj, i) => {
    html += `
      <div class="input-group">
        <label>
          <input type="checkbox" id="kjseaCheck_${i}" onchange="limitKjseaSelection()"> ${subj}
        </label>
        <input type="number" id="kjseaScore_${i}" min="1" max="10" placeholder="Score" disabled>
      </div>`;
  });
  form.innerHTML = html;
}

function limitKjseaSelection() {
  const checks = document.querySelectorAll('[id^="kjseaCheck_"]');
  const selected = Array.from(checks).filter(c => c.checked);
  if (selected.length > 10) {
    alert("You can only select a maximum of 10 subjects.");
    event.target.checked = false;
  }
  checks.forEach((chk, i) => {
    document.getElementById(`kjseaScore_${i}`).disabled = !chk.checked;
  });
}

// =====================================================
// === KCSE FIELD WEIGHTS ===
const fieldWeights = {
  231: { "Health / Medicine / Life Sciences": 0.4, "Education / Teaching / Training": 0.3, "Tech & Science": 0.3 },
  232: { "Tech & Science": 0.5, "Business / Commerce / Management": 0.25, "Education / Teaching / Training": 0.25 },
  233: { "Health / Medicine / Life Sciences": 0.4, "Tech & Science": 0.6 },
  237: { "Tech & Science": 0.5, "Education / Teaching / Training": 0.5 },
  311: { "Education / Teaching / Training": 0.4, "Media / Communication / Journalism": 0.3, "Business / Commerce / Management": 0.3 },
  312: { "Tech & Science": 0.3, "Education / Teaching / Training": 0.3, "Hospitality / Tourism / Events": 0.4 },
  313: { "Education / Teaching / Training": 0.4, "Health / Medicine / Life Sciences": 0.3, "Hospitality / Tourism / Events": 0.3 },
  314: { "Education / Teaching / Training": 0.5, "Hospitality / Tourism / Events": 0.5 },
  441: { "Hospitality / Tourism / Events": 0.5, "Health / Medicine / Life Sciences": 0.3, "Education / Teaching / Training": 0.2 },
  442: { "Music & Drama / Performing Arts": 0.4, "Media / Communication / Journalism": 0.4, "Education / Teaching / Training": 0.2 },
  443: { "Tech & Science": 0.4, "Business / Commerce / Management": 0.4, "Health / Medicine / Life Sciences": 0.2 },
  451: { "Tech & Science": 0.5, "Business / Commerce / Management": 0.3, "Education / Teaching / Training": 0.2 },
  501: { "Hospitality / Tourism / Events": 0.5, "Media / Communication / Journalism": 0.3, "Education / Teaching / Training": 0.2 },
  511: { "Music & Drama / Performing Arts": 0.5, "Media / Communication / Journalism": 0.3, "Education / Teaching / Training": 0.2 },
  565: { "Business / Commerce / Management": 0.6, "Tech & Science": 0.2, "Education / Teaching / Training": 0.2 }
};

// =====================================================
// === ACADEMIC STRENGTH CALCULATION ===
function calculateAcademicStrengths() {
  const kcseForm = document.getElementById("kcseForm");
  if (!kcseForm.checkValidity()) {
    alert("Please fill in all 7 KCSE subjects.");
    return;
  }

  const fieldScores = allFields.reduce((acc, f) => ({ ...acc, [f]: 0 }), {});
  for (let i = 0; i < 7; i++) {
    const code = document.getElementById(`subject${i + 1}`).value;
    const val = parseFloat(document.getElementById(`score${i + 1}`).value);
    const weights = fieldWeights[code] || {};
    for (const f in weights) fieldScores[f] += val * weights[f];
  }

  const kjseaScores = allFields.reduce((acc, f) => ({ ...acc, [f]: 0 }), {});
  kjseaSubjects.forEach((s, i) => {
    const checked = document.getElementById(`kjseaCheck_${i}`).checked;
    if (!checked) return;
    const val = parseFloat(document.getElementById(`kjseaScore_${i}`).value) || 0;

    if (["English", "Kiswahili / KSL", "Social Studies", "Religious Education"].includes(s))
      kjseaScores["Education / Teaching / Training"] += val;
    else if (["Mathematics", "Computer Science", "Pre-Technical & Pre-Career Education"].includes(s))
      kjseaScores["Tech & Science"] += val;
    else if (["Integrated Science", "Health Education"].includes(s))
      kjseaScores["Health / Medicine / Life Sciences"] += val;
    else if (["Business Studies"].includes(s))
      kjseaScores["Business / Commerce / Management"] += val;
    else if (["Visual Arts", "Performing Arts"].includes(s))
      kjseaScores["Music & Drama / Performing Arts"] += val;
    else if (["Agriculture", "Home Science", "Sports & Physical Education"].includes(s))
      kjseaScores["Hospitality / Tourism / Events"] += val;
    else kjseaScores["Education / Teaching / Training"] += val;
  });

  const combined = {};
  allFields.forEach(f => {
    combined[f] = (fieldScores[f] || 0) + (kjseaScores[f] || 0);
  });

  const total = Object.values(combined).reduce((a, b) => a + b, 0);
  const percentages = {};
  allFields.forEach(f => (percentages[f] = ((combined[f] / total) * 100).toFixed(1)));

  let html = `<table><thead><tr><th>Field</th><th>Strength (%)</th><th>Visual</th></tr></thead><tbody>`;
  allFields.forEach(f => {
    html += `
      <tr><td>${f}</td><td>${percentages[f]}%</td>
      <td><div class="score-bar"><div class="score-fill" style="width:${percentages[f]}%;"></div></div></td></tr>`;
  });
  html += "</tbody></table>";
  document.getElementById("careerResultsDisplay").innerHTML = html;
  document.getElementById("careerResultsArea").style.display = "block";
}

// =====================================================
// === 4 TESTS (Aptitude, Interest, Personality, Situational)
// =====================================================

// --- Test Data ---
const aptitudeQuestions = [
  { id: 'apt1', question: 'When working in a team, I usually...', options: [
    { text: 'Offer creative input', fields: ['Music & Drama / Performing Arts', 'Media / Communication / Journalism'] },
    { text: 'Organize and delegate tasks', fields: ['Business / Commerce / Management', 'Hospitality / Tourism / Events'] },
    { text: 'Research and test ideas', fields: ['Tech & Science'] },
    { text: 'Support others emotionally', fields: ['Health / Medicine / Life Sciences', 'Education / Teaching / Training'] }
  ]},
  { id: 'apt2', question: "I'm best at...", options: [
    { text: 'Expressing ideas through sound or art', fields: ['Music & Drama / Performing Arts', 'Media / Communication / Journalism'] },
    { text: 'Managing operations or schedules', fields: ['Business / Commerce / Management', 'Hospitality / Tourism / Events'] },
    { text: 'Understanding complex systems', fields: ['Tech & Science'] },
    { text: 'Presenting and communicating clearly', fields: ['Education / Teaching / Training', 'Media / Communication / Journalism'] }
  ]}
];

const interestQuestions = [
  { id: 'int1', statement: 'I love understanding how music or art connects with emotions.', fields: ['Music & Drama / Performing Arts', 'Media / Communication / Journalism'] },
  { id: 'int2', statement: 'I enjoy making people feel comfortable and cared for.', fields: ['Hospitality / Tourism / Events', 'Health / Medicine / Life Sciences'] },
  { id: 'int3', statement: 'I often think about how to improve business ideas or processes.', fields: ['Business / Commerce / Management', 'Tech & Science'] },
  { id: 'int4', statement: 'I feel fulfilled when helping others learn something new.', fields: ['Education / Teaching / Training'] },
  { id: 'int5', statement: 'I follow the latest trends in science, innovation, or research.', fields: ['Tech & Science'] },
];

const personalityQuestions = [
  { id: 'per1', question: 'A project deadline is near — what’s your focus?', options: [
    { text: 'Finishing efficiently (Business/Tech)', fields: ['Business / Commerce / Management', 'Tech & Science'] },
    { text: 'Perfecting quality (Health/Med)', fields: ['Health / Medicine / Life Sciences', 'Education / Teaching / Training'] },
    { text: 'Keeping the team calm (Hospitality)', fields: ['Hospitality / Tourism / Events'] },
    { text: 'Adding creative flair (Music/Media)', fields: ['Music & Drama / Performing Arts', 'Media / Communication / Journalism'] }
  ]},
  { id: 'per2', question: 'People describe you as...', options: [
    { text: 'Practical / Analytical', fields: ['Tech & Science', 'Business / Commerce / Management'] },
    { text: 'Empathetic / Nurturing', fields: ['Health / Medicine / Life Sciences', 'Education / Teaching / Training'] },
    { text: 'Imaginative / Expressive', fields: ['Music & Drama / Performing Arts', 'Media / Communication / Journalism'] },
    { text: 'Resourceful / Collaborative', fields: ['Hospitality / Tourism / Events', 'Business / Commerce / Management'] }
  ]}
];

const situationalQuestions = [
  { id: 'sit1', question: 'A teammate is struggling with their workload. You:', options: [
    { text: 'Help them reorganize their schedule.', fields: ['Business / Commerce / Management'] },
    { text: 'Offer emotional support and listen to their concerns.', fields: ['Health / Medicine / Life Sciences', 'Education / Teaching / Training'] },
    { text: 'Suggest creative solutions to simplify the task.', fields: ['Media / Communication / Journalism', 'Music & Drama / Performing Arts'] },
    { text: 'Step in and lead the completion of their part.', fields: ['Hospitality / Tourism / Events'] }
  ]},
  { id: 'sit2', question: 'You need to pitch a new idea to a panel. Your focus is on:', options: [
    { text: 'Building a strong visual presentation with clear data.', fields: ['Media / Communication / Journalism', 'Business / Commerce / Management'] },
    { text: 'Focusing on the data, methodology, and long-term research potential.', fields: ['Tech & Science'] },
    { text: 'Sharing the emotional impact and human benefit.', fields: ['Music & Drama / Performing Arts', 'Health / Medicine / Life Sciences'] },
    { text: 'Emphasizing the learning process and curriculum integration.', fields: ['Education / Teaching / Training'] }
  ]}
];

// --- Render Tests ---
function renderAllTests() {
  const container = document.getElementById("assessmentContainer");
  container.innerHTML = `
    ${renderTest("Test 1: Aptitude & Skills", aptitudeQuestions, "radio")}
    ${renderTest("Test 2: Interest & Motivation", interestQuestions, "rating")}
    ${renderTest("Test 3: Personality Alignment", personalityQuestions, "radio")}
    ${renderTest("Test 4: Situational Judgment", situationalQuestions, "radio")}
  `;
}

function renderTest(title, questions, type) {
  let html = `<div class="assessment-block"><h3>${title}</h3>`;
  questions.forEach((q, i) => {
    html += `<div class="question"><p>${i + 1}. ${q.question || q.statement}</p>`;
    if (type === "radio") {
      html += q.options.map(
        (opt) => `<label><input type="radio" name="${q.id}" value="${opt.fields.join(",")}"> ${opt.text}</label><br>`
      ).join("");
    } else {
      html += [1,2,3,4,5].map(
        (n) => `<label><input type="radio" name="${q.id}" value="${n}" data-fields="${q.fields.join(",")}"> ${n}</label>`
      ).join(" ");
    }
    html += `</div>`;
  });
  return html + `</div>`;
}

// --- Submit & Calculate ---
function submitSurvey() {
  if (document.querySelectorAll('input[type="radio"]:checked').length === 0) {
    alert("Please complete all questions before submitting.");
    return;
  }

  const scores = allFields.reduce((acc, f) => ({ ...acc, [f]: 0 }), {});
  document.querySelectorAll('input[type="radio"]:checked').forEach(input => {
    const fields = (input.dataset.fields || input.value).split(",");
    const val = parseInt(input.value) || 1;
    fields.forEach(f => { if (scores[f] !== undefined) scores[f] += val; });
  });

  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const percentages = {};
  allFields.forEach(f => percentages[f] = ((scores[f] / total) * 100).toFixed(1));

  let html = `<table><thead><tr><th>Field</th><th>Strength (%)</th><th>Visual</th></tr></thead><tbody>`;
  allFields.forEach(f => {
    html += `<tr><td>${f}</td><td>${percentages[f]}%</td>
      <td><div class="score-bar"><div class="score-fill" style="width:${percentages[f]}%;"></div></div></td></tr>`;
  });
  html += "</tbody></table>";

  document.getElementById("finalDisplay").innerHTML = html;
  document.getElementById("finalResultsArea").style.display = "block";
}

// --- Initialize ---
document.addEventListener("DOMContentLoaded", () => {
  initKcseForm();
  initKjseaForm();
  renderAllTests();
});

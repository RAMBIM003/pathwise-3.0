// recommendations.js
// Client-side logic to compute field fit and show recommended courses.
// Drop this file alongside the HTML and CSS.

const FIELDS = [
  { key:'music', label:'Music & Drama' },
  { key:'hospitality', label:'Hospitality' },
  { key:'health', label:'Health & Medicine' },
  { key:'business', label:'Business' },
  { key:'media', label:'Media' },
  { key:'education', label:'Education' },
  { key:'tech', label:'Tech & Science' },
];

// --- 🆕 Build Evaluation Test Percentage Section ---
function buildEvalTable() {
  const tbody = document.getElementById('evalBody');
  if (!tbody) return; // safety check
  tbody.innerHTML = '';

  FIELDS.forEach(f => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${f.label}</strong></td>
      <td><input type="number" name="eval_${f.key}" min="0" max="100" placeholder="%" required></td>
    `;
    tbody.appendChild(tr);
  });

  // live total tracking
  const inputs = tbody.querySelectorAll('input[type="number"]');
  const totalDisplay = document.getElementById('evalTotal');
  const warning = document.getElementById('evalWarning');

  function updateTotal() {
    let sum = 0;
    inputs.forEach(inp => sum += Number(inp.value) || 0);
    totalDisplay.textContent = `${sum}%`;
    if (sum !== 100) {
      warning.classList.remove('hidden');
    } else {
      warning.classList.add('hidden');
    }
  }

  inputs.forEach(inp => inp.addEventListener('input', updateTotal));
}

// --- Courses ---
const COURSES = {
  music: [
    "Bachelor of Arts in Music (B.A. Music)",
    "Bachelor of Arts in Drama & Theatre Studies (B.A. Drama & Theatre)",
    "Bachelor of Music (B.Mus)",
    "Bachelor of Fine Arts in Performing Arts (B.F.A. Performing Arts)",
    "Bachelor of Arts in Music Technology (B.A. Music Technology)",
    "Bachelor of Arts in Music Composition (B.A. Music Composition)",
    "Bachelor of Arts in Musical Theatre (B.A. Musical Theatre)",
    "Bachelor of Arts in Sound Design & Production (B.A. Sound Design)",
    "Diploma in Music Performance",
    "Diploma in Theatre Arts"
  ],
  hospitality: [
    "Bachelor of Science in Hospitality Management (B.Sc. Hospitality Management)",
    "Bachelor of Hospitality & Tourism Management (B.H.T.M)",
    "Bachelor of Arts in Hotel & Resort Management",
    "Bachelor of Science in Tourism Management (B.Sc. Tourism Management)",
    "Bachelor of Science in Event Management",
    "Bachelor of Science in Culinary Arts Management",
    "Diploma in Hospitality Management",
    "Diploma in Event Management",
    "Certificate in Hotel Operations",
    "Master of Science in Hospitality Management (M.Sc. Hospitality)"
  ],
  health: [
    "Bachelor of Medicine & Bachelor of Surgery (MBChB / MBBCh)",
    "Bachelor of Science in Nursing (B.Sc. Nursing)",
    "Bachelor of Science in Public Health (B.Sc. Public Health)",
    "Bachelor of Science in Medical Laboratory Science (B.Sc. Med Lab Science)",
    "Bachelor of Science in Pharmacy (B.Pharm)",
    "Bachelor of Science in Physiotherapy (B.Sc. Physiotherapy)",
    "Bachelor of Science in Radiography & Imaging (B.Sc. Radiography)",
    "Bachelor of Science in Biomedical Science (B.Sc. Biomedical Science)",
    "Diploma in Clinical Medicine & Surgery",
    "Master of Public Health (M.P.H)"
  ],
  business: [
    "Bachelor of Commerce (B.Com)",
    "Bachelor of Business Administration (B.B.A)",
    "Bachelor of Science in Management (B.Sc. Management)",
    "Bachelor of Science in Finance (B.Sc. Finance)",
    "Bachelor of Science in Accounting (B.Sc. Accounting)",
    "Bachelor of Science in Marketing (B.Sc. Marketing)",
    "Bachelor of Science in International Business (B.Sc. International Business)",
    "Diploma in Business Management",
    "Certificate in Digital Marketing",
    "Master of Business Administration (MBA)"
  ],
  media: [
    "Bachelor of Arts in Mass Communication (B.A. Mass Communication)",
    "Bachelor of Arts in Journalism & Media Studies",
    "Bachelor of Arts in Film & Television Production",
    "Bachelor of Arts in Digital Media & Communication",
    "Bachelor of Arts in Public Relations & Advertising",
    "Bachelor of Science in Multimedia Technology",
    "Diploma in Journalism",
    "Certificate in Social Media Marketing & Content Creation",
    "Master of Arts in Media & Communication",
    "Bachelor of Arts in Broadcasting & Media Production"
  ],
  education: [
    "Bachelor of Education (Arts) (B.Ed. Arts)",
    "Bachelor of Education (Science) (B.Ed. Science)",
    "Bachelor of Education in Early Childhood Studies",
    "Bachelor of Education in Special Needs Education",
    "Bachelor of Arts in Curriculum & Instruction",
    "Diploma in Primary Education",
    "Certificate in Teacher Training / Pedagogy",
    "Master of Education (M.Ed)",
    "Postgraduate Diploma in e-Learning & Instructional Design",
    "Bachelor of Science in Education Technology (B.Sc. EdTech)"
  ],
  tech: [
    "Bachelor of Science in Computer Science (B.Sc. Computer Science)",
    "Bachelor of Engineering in Software Engineering",
    "Bachelor of Science in Information Technology (B.Sc. IT)",
    "Bachelor of Science in Data Science",
    "Bachelor of Science in Artificial Intelligence & Machine Learning",
    "Bachelor of Science in Cybersecurity",
    "Bachelor of Science in Software Engineering",
    "Diploma in Information Technology",
    "Diploma in Software Development",
    "Bachelor of Science in Electrical & Electronic Engineering"
  ]
};

// --- Personality Mapping ---
const PERS_MAP = {
  p_perf: {music:0.9, media:0.4},
  p_help: {health:0.9, education:0.6, hospitality:0.4},
  p_logic: {tech:0.9, business:0.5},
  p_creative: {music:0.8, media:0.7, education:0.3},
  p_manage: {business:0.7, hospitality:0.6, education:0.4},
  p_tech: {tech:0.95, business:0.4},
  p_teach: {education:0.95, media:0.3}
};

// --- Build Field Interests & Aptitude Table ---
function buildFieldsTable(){
  const tbody = document.getElementById('fieldsBody');
  tbody.innerHTML = '';
  FIELDS.forEach(f=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${f.label}</strong></td>
      <td>
        <select name="interest_${f.key}" required>
          <option value="">—</option>
          <option value="1">1</option><option value="2">2</option>
          <option value="3">3</option><option value="4">4</option>
          <option value="5">5</option>
        </select>
      </td>
      <td><input name="apt_${f.key}" type="number" min="0" max="100" placeholder="e.g. 20" required></td>
    `;
    tbody.appendChild(tr);
  });
}

// --- Compute Personality Scores ---
function computePersonalityScores(form){
  const scores = {};
  FIELDS.forEach(f=> scores[f.key]=0);
  Object.keys(PERS_MAP).forEach(q=>{
    const val = parseInt(form[q]);
    if(!val || isNaN(val)) return;
    const mapped = PERS_MAP[q];
    Object.keys(mapped).forEach(fieldKey=>{
      scores[fieldKey] += (val/5)*100 * mapped[fieldKey];
    });
  });
  const max = Math.max(...Object.values(scores),1);
  Object.keys(scores).forEach(k=>{
    scores[k] = Math.round((scores[k] / max) * 100);
  });
  return scores;
}

// --- Compute Recommendations ---
function computeRecommendations(formEl){
  const form = Object.fromEntries(new FormData(formEl).entries());

  const required = ['fullname','dob','gender','institution','level','grade','favs'];
  for(const r of required){
    if(!form[r] || form[r].trim()===''){ throw new Error('Please complete all required personal & academic fields.'); }
  }

  // ✅ Include Evaluation Test Percentages
  let evalTotal = 0;
  const evalData = {};
  FIELDS.forEach(f=>{
    const val = Number(form['eval_'+f.key]) || 0;
    evalData[f.key] = val;
    evalTotal += val;
  });
  if (evalTotal !== 100) {
    throw new Error('Evaluation Test Percentages must total 100%.');
  }

  const fieldData = FIELDS.map(f=>{
    const interest = Number(form['interest_'+f.key]) || 0;
    const aptitude = Number(form['apt_'+f.key]) || 0;
    const evalScore = Number(form['eval_'+f.key]) || 0;
    return { key:f.key, label:f.label, interest, aptitude, evalScore };
  });

  const persScores = computePersonalityScores(form);

  // Updated formula: 40% aptitude + 25% interest + 20% personality + 15% evaluation %
  fieldData.forEach(fd=>{
    const interestPct = (fd.interest/5)*100;
    const personality = persScores[fd.key] || 0;
    fd.personality = personality;
    fd.score = Math.round(0.4*fd.aptitude + 0.25*interestPct + 0.2*personality + 0.15*fd.evalScore);
  });

  fieldData.sort((a,b)=>b.score - a.score);

  const topFields = fieldData.slice(0,3);
  const courses = [];
  topFields.forEach(tf=>{
    const list = COURSES[tf.key] || [];
    list.forEach(c=>{ if(!courses.includes(c)) courses.push(c); });
  });

  return { fieldData, topFields, courses };
}

// --- Render Results ---
function renderResults(results){
  document.getElementById('resultCard').classList.remove('hidden');
  const summary = document.getElementById('summary');
  summary.innerHTML = `
    <p class="top-field">Top recommendations: <strong>${results.topFields.map(f=>f.label).join(' › ')}</strong></p>
    <p>We combined your evaluation percentages, aptitude scores, interest ratings, and personality assessment to calculate field fit.</p>
  `;

  const fs = document.getElementById('fieldScores');
  let html = `<h3>Field Scores</h3><table><thead><tr><th>Field</th><th>Evaluation (%)</th><th>Aptitude (%)</th><th>Interest (1–5)</th><th>Personality</th><th>Final Score</th></tr></thead><tbody>`;
  results.fieldData.forEach(f=>{
    html += `<tr>
      <td>${f.label}</td>
      <td>${f.evalScore}%</td>
      <td>${f.aptitude}%</td>
      <td>${f.interest}</td>
      <td>${f.personality}</td>
      <td><strong>${f.score}</strong></td>
    </tr>`;
  });
  html += `</tbody></table>`;
  fs.innerHTML = html;

  const cl = document.getElementById('courseList');
  let ch = `<h3>Suggested Courses (top ${Math.min(10, results.courses.length)})</h3><div class="course-list">`;
  results.courses.slice(0,10).forEach(c=>{
    // Removed: <div style="font-size:12px;color:#4b5563;margin-top:6px;"><button data-course="${c}" class="addCourseBtn">Add to Basket</button></div>
    ch += `<div class="course-item">${c}</div>`;
  });
  ch += `</div>`;
  cl.innerHTML = ch;

  // Removed the entire event listener section for 'Add to Basket' buttons
  // document.querySelectorAll('.addCourseBtn').forEach(btn=>{
  //   btn.addEventListener('click', ()=>{
  //     const c = btn.dataset.course;
  //     const basket = JSON.parse(localStorage.getItem('pw_basket')||'[]');
  //     if(!basket.includes(c)){ basket.push(c); localStorage.setItem('pw_basket', JSON.stringify(basket)); alert('Added to basket'); }
  //     else alert('Already in basket');
  //   });
  // });
}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', ()=>{
  buildEvalTable();
  buildFieldsTable();

  const form = document.getElementById('recForm');
  const submit = document.getElementById('submitBtn');
  const save = document.getElementById('saveBtn');
  const reset = document.getElementById('resetBtn');

  submit.addEventListener('click', ()=>{
    try{
      const results = computeRecommendations(form);
      renderResults(results);
      document.getElementById('resultCard').scrollIntoView({behavior:'smooth'});
    }catch(err){
      alert(err.message || 'Please fix errors in the form.');
    }
  });

  save.addEventListener('click', ()=>{
    try{
      const formData = Object.fromEntries(new FormData(form).entries());
      const results = computeRecommendations(form);
      const payload = { timestamp: new Date().toISOString(), formData, results };
      const stored = JSON.parse(localStorage.getItem('pathwise_recommendations')||'[]');
      stored.push(payload);
      localStorage.setItem('pathwise_recommendations', JSON.stringify(stored));
      alert('Saved locally.');
    }catch(err){
      alert('Please complete the form before saving.');
    }
  });

  reset.addEventListener('click', ()=>{
    if(confirm('Reset the entire form?')){
      form.reset();
      document.getElementById('resultCard').classList.add('hidden');
      buildEvalTable(); // rebuild fresh table
    }
  });
});


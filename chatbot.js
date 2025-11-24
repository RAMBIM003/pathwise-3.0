// File: chatbot.js - Full Version with Interactive Study Plan Flow

// ------------------------------------------------------------
// 1. CONFIGURATION: MOTIVATION, STUDY PLAN, CAREER ADVICE DATA
// ------------------------------------------------------------

const RESPONSES = {
    motivation: [
        "💪 Don't wait for inspiration, be the inspiration! Your effort today creates your success tomorrow. What small thing can you conquer right now?",
        "🎉 Remember why you started! Every small step is progress. Keep pushing, you're closer than you think. You've got this!",
        "🌟 You have the power to change your story. Take a deep breath, focus on the present task, and achieve it!",
        "🚀 Consistency beats perfection. Just show up and give it your best shot today. That's all that matters.",
        "🏆 The expert in anything was once a beginner. Embrace the learning curve and enjoy the journey to mastery.",
        "💡 The future belongs to those who believe in the beauty of their dreams. Fuel your dreams with effort!",
        "🧭 Success is the sum of small efforts repeated day in and day out. What small effort will you make in the next 15 minutes?",
        "✨ Don't measure your progress using someone else's ruler. Compete only with your past self. You're doing great!"
    ],

    study_plan: [
        {
            question: "🗓️ Which subject feels most challenging right now?",
            advice: [
                "• Prioritize high-impact topics first—tackle the ones that matter most or are prerequisites.",
                "• Specify the exact sub-topic causing trouble for targeted learning.",
                "• Allocate 50% more time to weak areas and use spaced repetition."
            ]
        },
        {
            question: "⏰ What exam or deadline are you preparing for?",
            advice: [
                "• Work backward from the date to create weekly and daily milestones.",
                "• Complete core studying 1 week early; reserve the final week for mock tests and review.",
                "• Set a clear target score to match your study intensity."
            ]
        },
        {
            question: "🧠 How many hours can you realistically commit each weekday?",
            advice: [
                "• Be realistic to avoid burnout—consistency beats overloading.",
                "• Track a typical weekday to find actual free time.",
                "• Apply the 45/15 focus/break rule to maximize efficiency."
            ]
        },
        {
            question: "📝 Do you prefer short bursts or long focused sessions?",
            advice: [
                "• Use short bursts for challenging topics and practice questions.",
                "• Use long sessions for deep reading or big projects.",
                "• Include 5–10 min transitions when switching session types."
            ]
        },
        {
            question: "📚 What resources do you have available?",
            advice: [
                "• Prioritize practice questions and past papers—they reveal exam patterns.",
                "• Use videos only to clarify conceptual gaps.",
                "• Turn textbook reading into concise, high-yield notes."
            ]
        },
        {
            question: "🚦 How do you track your progress?",
            advice: [
                "• Visualize deadlines with a calendar (physical or digital).",
                "• Use daily checklists for motivation and completion satisfaction.",
                "• Track hours spent per subject to identify ineffective methods."
            ]
        },
        {
            question: "🧘 What fun activity will you use as a break today?",
            advice: [
                "• Schedule enjoyable activities first—they motivate study sessions.",
                "• Step away from your desk for a complete mental reset.",
                "• Use rewards as incentives: complete a task → earn the break."
            ]
        },
        {
            question: "🤔 What time of day are you most alert?",
            advice: [
                "• Schedule hardest subjects during peak alertness periods.",
                "• Use low-energy times for passive review or light tasks.",
                "• Experiment for a week to discover your optimal study rhythm."
            ]
        }
    ],

    career_advices: {
        "MUSIC & DRAMA / PERFORMING ARTS": [
            "🎭 Diversify Your Skills — Learn stagecraft, sound engineering, production, and arts administration.",
            "🎤 Network & Collaborate — Attend workshops and work with other artists to build your creative community.",
            "💼 Treat It Like a Business — Understand marketing, contracts, and how to manage your artistic career.",
            "🧘 Continuous Training — Commit to ongoing practice, coaching, and masterclasses.",
            "🌐 Build a Digital Portfolio — Keep updated showreels, recordings, and online profiles."
        ],
        "HOSPITALITY / TOURISM / EVENTS": [
            "🏨 Master Customer Service — Develop empathy, communication, and problem‑solving skills.",
            "🧳 Gain Practical Experience — Internships and part‑time roles matter more than theory.",
            "🌍 Learn a Second Language — Boosts chances in international tourism and hospitality.",
            "💻 Embrace Technology — Know booking systems, event management tools, and digital trends.",
            "🌱 Understand Sustainability — Learn modern ethical and eco‑friendly tourism standards."
        ],
        "BUSINESS / COMMERCE / MANAGEMENT": [
            "📈 Develop Financial Literacy — Understand budgeting, accounting, and financial statements.",
            "🤝 Build Leadership & Emotional Intelligence — Management is about people first.",
            "📊 Become Data‑Driven — Learn analytics and decision‑making using real data.",
            "⚙️ Adapt to Digital Transformation — AI, cloud computing, and e‑commerce matter.",
            "🌍 Build a Global Perspective — Learn international markets and business cultures."
        ],
        "TECH & SCIENCE": [
            "💻 Specialize but Stay Broad — Choose a niche while keeping cross‑disciplinary knowledge.",
            "🧠 Master Problem‑Solving — Break down problems systematically.",
            "🧪 Learn to Code — Python, R, or relevant languages are essential.",
            "⚙️ Commit to Continuous Learning — Tech and science evolve rapidly.",
            "📡 Communicate Clearly — Explain technical points to non‑technical audiences."
        ],
        "MEDIA / COMMUNICATION / JOURNALISM": [
            "📰 Become Multi‑Platform Skilled — Writing, video, audio, editing, and social media.",
            "✔️ Prioritize Accuracy & Ethics — Fact‑check and follow journalism standards.",
            "📊 Know Your Audience — Use analytics for content decisions.",
            "🌟 Build a Personal Brand — Maintain a strong online portfolio.",
            "🤝 Network — Meet industry professionals for opportunities and collaborations."
        ],
        "HEALTH / MEDICINE / LIFE SCIENCES": [
            "⚕️ Build Strong Scientific Foundations — Biology, chemistry, physiology.",
            "💗 Cultivate Empathy — Patient‑centered care is crucial.",
            "📘 Use Evidence‑Based Practice — Base decisions on the latest research.",
            "🤝 Teamwork Is Essential — Collaborate with diverse medical professionals.",
            "🔬 Embrace Technology — From diagnostics to telemedicine and AI tools."
        ],
        "EDUCATION / TEACHING / TRAINING": [
            "📚 Master Pedagogy — Understand how people learn, not just what to teach.",
            "🎯 Use Differentiated Instruction — Meet the needs of all learner types.",
            "💻 Become Tech‑Savvy — Use LMS platforms and digital learning tools.",
            "🤝 Build Relationships — Create safe, engaging student environments.",
            "🔎 Practice Reflection — Improve by reviewing what works and what doesn't."
        ]
    }
};

// ------------------------------------------------------------
// 2. STUDY PLAN STATE VARIABLES
// ------------------------------------------------------------
let studyPlanStep = 0;
let inStudyPlanFlow = false;
let waitingForAnswer = false;

// ------------------------------------------------------------
// 3. FUNCTION TO SHOW STUDY PLAN QUESTION OR ADVICE
// ------------------------------------------------------------
function showStudyPlanStep(showAdvice = false) {
    if (studyPlanStep >= RESPONSES.study_plan.length) {
        appendMessage("🎉 You've completed the full study plan! Review all advice above.", "bot");
        studyPlanStep = 0;
        inStudyPlanFlow = false;
        waitingForAnswer = false;
        return;
    }

    const step = RESPONSES.study_plan[studyPlanStep];

    if (!showAdvice) {
        appendMessage(step.question, "bot");
        waitingForAnswer = true;
    } else {
        step.advice.forEach(line => appendMessage(line, "bot"));
        studyPlanStep++;
        waitingForAnswer = false;
    }
}

// ------------------------------------------------------------
// 4. CREATE CAREER FIELD BUTTONS
// ------------------------------------------------------------
function createCareerFieldButtons() {
    const container = document.createElement("div");
    container.classList.add("career-buttons-container");

    const fields = Object.keys(RESPONSES.career_advices);

    fields.forEach(field => {
        const btn = document.createElement("button");
        btn.classList.add("career-field-btn");
        btn.textContent = field;

        btn.addEventListener("click", () => {
            processLocalMessage(`FIELD:${field}`);
        });

        container.appendChild(btn);
    });

    return container;
}

// ------------------------------------------------------------
// 5. UI & MESSAGE HANDLING
// ------------------------------------------------------------
const chatWindow = document.getElementById("chat");
const composerForm = document.getElementById("composer");
const messageInput = document.getElementById("msg");
const intentButtons = document.querySelectorAll(".cb-intent-chips button");

function appendMessage(content, sender) {
    const messageEl = document.createElement("div");
    messageEl.classList.add("cb-msg", sender);

    const formattedContent = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    messageEl.innerHTML = `
        <div class="avatar">${sender === "bot" ? "🤖" : "👤"}</div>
        <div class="cb-bubble">${formattedContent.replace(/\n/g, '<br>')}</div>
    `;

    chatWindow.appendChild(messageEl);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// ------------------------------------------------------------
// 6. CAREER ADVICE HANDLER
// ------------------------------------------------------------
function generateCareerAdvice(field) {
    const advices = RESPONSES.career_advices[field];
    const adviceLines = advices.map(a => `${a}`).join("\n");
    return `🎯 Great choice! Here are 5 pieces of advice for <strong>${field}</strong>:\n\n${adviceLines}`;
}

function getCareerStarter() {
    const starter = `🧭 To give you tailored career advice, choose a field below:`;
    appendMessage(starter, "bot");
    chatWindow.appendChild(createCareerFieldButtons());
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// ------------------------------------------------------------
// 7. MAIN MESSAGE PROCESSING
// ------------------------------------------------------------
async function processLocalMessage(userText) {
    if (!userText.trim()) return;

    appendMessage(userText, "user");
    messageInput.value = "";

    await new Promise(r => setTimeout(r, 500));

    const t = userText.toLowerCase();

    // START STUDY PLAN FLOW
    if (t.includes("study plan") || t.includes("plan")) {
        if (!inStudyPlanFlow) {
            inStudyPlanFlow = true;
            studyPlanStep = 0;
            appendMessage("📝 Let's go step by step through your study plan. Type any answer to see advice.", "bot");
        }
        showStudyPlanStep(false);
        return;
    }

    // HANDLE STUDY PLAN QUESTION ANSWER
    if (inStudyPlanFlow && waitingForAnswer) {
        showStudyPlanStep(true); // show advice for the current question
        return;
    }

    // CAREER ADVICE
    if (t.startsWith("field:")) {
        const field = userText.replace("FIELD:", "").trim();
        const response = generateCareerAdvice(field);
        appendMessage(response, "bot");
        return;
    }

    if (t.includes("career")) return getCareerStarter();

    // MOTIVATION
    if (t.includes("motivation")) {
        const reply = RESPONSES.motivation[Math.floor(Math.random() * RESPONSES.motivation.length)];
        appendMessage(reply, "bot");
        return;
    }

    // DEFAULT
    appendMessage("I'm here to help! Ask me for motivation, a study plan, or career advice.", "bot");
}

----------------------------------------
composerForm.addEventListener("submit", e => {
    e.preventDefault();
    const text = messageInput.value;
    processLocalMessage(text);
});

intentButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        processLocalMessage(btn.textContent.trim());
    });
});


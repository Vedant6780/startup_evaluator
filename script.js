// script.js - small interactive logic (no backend)
const agentConfigs = {
  "idea-evaluator": {
    title: "Idea Evaluator",
    tagline: "Evaluate originality, demand, risks and improvements.",
    welcome: "Share your idea briefly and I will evaluate originality, key risks, and suggest improvements. (Example: 'An app that connects tutors with students for live 1-on-1 sessions')"
  },
  "market-analyst": {
    title: "Market Analyst",
    tagline: "Audience size, competitors, pricing and entry advice.",
    welcome: "Give the product/service details and I'll suggest target audience, competitors, pricing ideas and market entry options."
  },
  "business-mentor": {
    title: "Business Mentor",
    tagline: "Strategy, funding, growth and mistakes to avoid.",
    welcome: "Tell me your current stage or problem and I'll propose an action plan (3 next steps) and mentor tips."
  },
  "tech-feasibility": {
    title: "Technical Feasibility",
    tagline: "Tech stack, complexity, time & cost estimate.",
    welcome: "Describe the product or feature and I'll recommend a tech stack, complexity level, rough timeline & major implementation challenges."
  }
};

const openButtons = document.querySelectorAll('.open-agent-btn');
const chatPanel = document.getElementById('chatPanel');
const agentTitle = document.getElementById('agentTitle');
const agentTagline = document.getElementById('agentTagline');
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const closeBtn = document.getElementById('closeBtn');

let currentAgent = null;

openButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const agentId = btn.getAttribute('data-agent');
    openAgent(agentId);
  });
});

closeBtn.addEventListener('click', () => {
  closeChat();
});

function openAgent(agentId) {
  const cfg = agentConfigs[agentId];
  if(!cfg) return;
  currentAgent = agentId;
  agentTitle.textContent = cfg.title;
  agentTagline.textContent = cfg.tagline;
  chatMessages.innerHTML = '';
  appendAgentMsg(cfg.welcome);
  document.body.classList.add('overflow-hidden'); // optional lock background scroll
  chatPanel.classList.remove('translate-x-full');
  userInput.value = '';
  userInput.focus();
}

/* Close function */
function closeChat() {
  chatPanel.classList.add('translate-x-full');
  document.body.classList.remove('overflow-hidden');
  currentAgent = null;
}

/* Append messages */
function appendAgentMsg(text) {
  const el = document.createElement('div');
  el.className = 'msg agent rounded-xl p-3 mb-3';
  el.textContent = text;
  chatMessages.appendChild(el);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendUserMsg(text) {
  const el = document.createElement('div');
  el.className = 'msg user rounded-xl p-3 mb-3';
  el.textContent = text;
  chatMessages.appendChild(el);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener('click', onSend);
userInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    onSend();
  }
});

function onSend() {
  const txt = userInput.value.trim();
  if(!txt) return;
  appendUserMsg(txt);
  userInput.value = '';
  // show typing indicator
  const typing = document.createElement('div');
  typing.className = 'msg agent rounded-xl p-3 mb-3 text-sm text-gray-500';
  typing.textContent = 'Analyzing...';
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate response - replace this with real API call to your server
  setTimeout(() => {
    chatMessages.removeChild(typing);
    const reply = generateMockResponse(currentAgent, txt);
    appendAgentMsg(reply);
  }, 800 + Math.random() * 800);
}

/* Simple simulated replies - good for demo */
function generateMockResponse(agentId, userText) {
  if(!agentId) return "Please open an agent first.";
  switch(agentId) {
    case 'idea-evaluator':
      return `Quick summary: Your idea seems clear. Strengths: addresses a real problem; Weaknesses: competition & distribution. Score: Market potential 7/10. Suggestions: narrow target audience (age/location), create MVP focusing on core feature, validate with 10 early users.`;
    case 'market-analyst':
      return `Target audience: 1–2 segments suggested. Competitors: 3-5 types to research (local players, niche startups, bigger incumbents). Pricing hint: freemium + paid premium feature. Entry: pilot in one city, collect metrics, then expand.`;
    case 'business-mentor':
      return `Current stage advice: Focus on customer discovery first. 3 next steps: 1) Talk to 20 potential customers, 2) Build a 1-page MVP + landing page, 3) Run small paid ads to validate. Avoid overbuilding before validation.`;
    case 'tech-feasibility':
      return `Tech overview: Use React (frontend), Node/Express (backend), PostgreSQL (db) or Firebase for faster build. Complexity: Medium. Rough timeline: 6–10 weeks for MVP with 2 devs. Key challenges: real-time features & authentication scaling.`;
    default:
      return `I can help with idea, market, mentorship or technical feasibility — pick an agent.`;
  }
}

/* OPTIONAL: click outside to close (mobile) */
document.addEventListener('click', (e) => {
  if (!chatPanel.classList.contains('translate-x-full')) {
    const panelRect = chatPanel.getBoundingClientRect();
    const clickX = e.clientX;
    // if click was outside panel on small screens, close it
    if (window.innerWidth < 640 && clickX < (window.innerWidth - panelRect.width)) {
      closeChat();
    }
  }
});

(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  const form = document.getElementById('ask-form');
  if (!form) return;
  const input = document.getElementById('ask-input');
  const answer = document.getElementById('answer');
  const chips = Array.from(document.querySelectorAll('.chip'));
  const knowledge = [
    {
      keys: ['what do you build', 'what do you do', 'summary', 'who are you'],
      section: 'Professional summary',
      text: 'I build LLM-powered applications, RAG systems and Python services that stay grounded in real context. I am a B.Sc. Computer Science student specializing in AI and machine learning.'
    },
    {
      keys: ['tool', 'stack', 'langchain', 'which ai', 'what ai', 'vector', 'embedding'],
      section: 'Technical skills',
      text: 'I work with Python, REST APIs, LangChain, prompt engineering, embeddings, OpenAI API, Chroma, FAISS, Hugging Face, NumPy, Pandas and scikit-learn.'
    },
    {
      keys: ['shop nova', 'shopnova', 'chatbot', 'customer support'],
      section: 'Project: Customer Support Chatbot (Shop Nova)',
      text: 'Shop Nova is a customer-support chatbot built with Python, an LLM, RAG and LangChain. It gives context-aware answers and integrates AI functionality through an API workflow, with core interaction flows tested.'
    },
    {
      keys: ['jarvis', 'mobile', 'assistant'],
      section: 'Project: Jarvis Mobile Application',
      text: 'Jarvis is a mobile personal AI assistant in progress. It uses LLM and API integration concepts for conversational interaction and task assistance, with features being extended and tested.'
    },
    {
      keys: ['misttea', 'website', 'web'],
      section: 'Project: Misttea Cafe Website',
      text: 'Misttea Cafe Website is a responsive site that presents cafe offerings and supports customer engagement, with structured content and straightforward navigation on desktop and mobile.'
    },
    {
      keys: ['study', 'education', 'college', 'university', 'where did you'],
      section: 'Education',
      text: 'I am pursuing a B.Sc. in Computer Science with a specialization in AI & ML at Nallamuthu Gounder Mahalingam College, Bharathiar University, Coimbatore (2023–present). Before that I completed HSC at Government Higher Secondary School, Anaimalai (2022–2023).'
    },
    {
      keys: ['certification', 'course', 'ibm', 'python for data', 'activity'],
      section: 'Certifications & activities',
      text: 'My resume lists Practical Approach for Statistical Problem Solving using AI & ML (Apr 2025), Python for Data Science (Nov 2024), IBM: Communicating with Impact (Sep 2025), IIC active membership (Mar 2025) and a start-up competition participation (Aug 2025).'
    },
    {
      keys: ['contact', 'email', 'phone', 'linkedin', 'github', 'reach'],
      section: 'Contact',
      text: 'Email krishnaprasath2230l@gmail.com, phone +91 95665 99574. I am based in Anaimalai, Tamil Nadu, and open to full-time AI Engineer roles in India.'
    },
    {
      keys: ['role', 'job', 'hire', 'looking', 'intern'],
      section: 'Contact',
      text: 'I am looking for a full-time AI Engineer role in India, preferably where Python, retrieval and backend services matter.'
    }
  ];
  const normalise = s => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  function respond(raw) {
    const q = normalise(raw);
    let best = null, score = -1;
    for (const item of knowledge) {
      let s = 0;
      for (const key of item.keys) if (q.includes(normalise(key))) s += key.length;
      if (s > score) { score = s; best = item; }
    }
    if (!best || score === 0) {
      answer.innerHTML = '<p>I could not find that in my resume. Try asking about my projects, skills, education, certifications or contact details.</p><div class="sources"><span class="source">resume index</span></div>';
      return;
    }
    answer.innerHTML = '<p>' + best.text + '</p><div class="sources"><span class="source">' + best.section + '</span></div>';
  }
  form.addEventListener('submit', e => { e.preventDefault(); respond(input.value); });
  chips.forEach(chip => chip.addEventListener('click', () => { input.value = chip.textContent; respond(chip.textContent); input.focus(); }));
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      e.preventDefault(); input.focus();
    }
  });
})();

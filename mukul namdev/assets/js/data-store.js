/**
 * Mukul Namdev — Portfolio Central Data Store
 * Handles persistence with LocalStorage, data hydration, authentication, and defaults.
 */

const STORAGE_KEY = 'mukul_portfolio_data_v5';
const MESSAGES_KEY = 'mukul_contact_messages_v3';
const REVIEWS_KEY = 'mukul_customer_reviews_v4';
const AUTH_KEY = 'mukul_admin_auth_v3';
const SESSION_KEY = 'mukul_admin_session_v3';

const DEFAULT_AUTH = {
  username: "mukul",
  password: "mukul@admin2026",
  isSetup: true,
  lastModified: new Date().toISOString()
};

const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: "Mukul Namdev",
    role: "Prompt Engineer & Generative AI Architect",
    badge: "Available for Prompt Engineering & AI Workflows",
    headline: "Prompt Engineer",
    subtitle: "Bridging human conceptual vision and generative AI architecture with mathematical precision and iterative optimization.",
    intro: "I design, test, and optimize prompts to get powerful, reliable, and creative results from AI tools.",
    heroPhotoUrl: "assets/images/mukul-namdev.jpg",
    aboutPhotoUrl: "assets/images/mukul-namdev.jpg",
    cvUrl: "assets/docs/mukul-namdev-cv.doc",
    cvFilename: "Mukul-Namdev-CV.doc",
    location: "Jodhpur, Rajasthan, India (GMT+5:30)",
    email: "mnbluecity@gmail.com",
    phone: "+91 95090 11612",
    availability: "Open for Consulting, Enterprise Chains & Contracts",
    responseTime: "Guaranteed Response within 24 Hours",
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      youtube: "https://youtube.com",
      twitter: "https://x.com",
      whatsapp: "https://wa.me/919509011612",
      instagram: "https://instagram.com"
    },
    about: {
      lead: "Hello, I'm Mukul Namdev, a specialized Prompt Engineer and Generative AI architect based in Jodhpur, India.",
      storyP1: "My journey began with theoretical computer applications and digital logic. When modern Large Language Models arrived, I realized raw model power without calibrated prompt architecture led to inconsistent outputs, high token wastage, and cognitive drift.",
      storyP2: "I dedicated myself to decoding how model attention mechanisms respond to contextual anchors, structured XML data, recursive thinking prompts, and temperature modulation. Today, I engineer production-tested prompt architectures that transform probabilistic AI models into deterministic enterprise engines.",
      quote: "Generative AI isn't magic; it is an amplifier of clear thinking, structured constraints, and semantic empathy."
    }
  },
  statsBar: [
    { icon: "</>", value: "15+", label: "Projects Completed" },
    { icon: "🛒", value: "5+", label: "E-Commerce Websites" },
    { icon: "💻", value: "2+", label: "MERN Projects" },
    { icon: "🎓", value: "BCA", label: "JNVU Student" }
  ],
  expertise: [
    {
      id: "exp-1",
      number: "01",
      title: "Prompt Design",
      lead: "Craft effective, goal-driven prompts.",
      body: "Developing structured system directives, role definitions, XML encapsulation, and context-anchored constraints that transform unpredictable model generations into production-grade assets.",
      tags: ["Role Definition", "Few-Shot In-Context", "Context Framing"]
    },
    {
      id: "exp-2",
      number: "02",
      title: "Prompt Optimization",
      lead: "Improve accuracy and output quality.",
      body: "Compressing token payloads, benchmarking hallucination thresholds, refining Chain-of-Thought (CoT) pathways, and conducting rigorous A/B evaluations for cost and precision efficiency.",
      tags: ["Token Compression", "Anti-Hallucination", "Eval Benchmarking"]
    },
    {
      id: "exp-3",
      number: "03",
      title: "AI Workflow Design",
      lead: "Build practical AI-powered solutions.",
      body: "Chaining sequential LLM pipelines, autonomous tool-use protocols, multi-agent debates, and human-in-the-loop validation checkpoints that scale business processes reliably.",
      tags: ["Multi-Agent Chains", "Autonomous RAG", "Tool-Calling Protocols"]
    },
    {
      id: "exp-4",
      number: "04",
      title: "Tool Expertise",
      lead: "ChatGPT, Claude, Gemini, Midjourney & more.",
      body: "Deep, model-specific mastery over model temperaments: system instructions for Claude Artifacts, OpenAI function calling, Gemini multimodal tokens, and Midjourney camera parameter syntax.",
      tags: ["ChatGPT / o1", "Claude 3.5", "Gemini Pro", "Midjourney v6"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "LPT Store",
      tech: "PHP & MySQL",
      link: "https://github.com",
      thumbnailUrl: "assets/images/projects/lpt-store.svg"
    },
    {
      id: "proj-2",
      title: "Blinkit",
      tech: "PHP & MySQL",
      link: "https://github.com",
      thumbnailUrl: "assets/images/projects/blinkit.svg"
    },
    {
      id: "proj-3",
      title: "Travel",
      tech: "PHP & MySQL",
      link: "https://github.com",
      thumbnailUrl: "assets/images/projects/travel.svg"
    },
    {
      id: "proj-4",
      title: "Jewellery",
      tech: "PHP & MySQL",
      link: "https://github.com",
      thumbnailUrl: "assets/images/projects/jewellery.svg"
    },
    {
      id: "proj-5",
      title: "Catering",
      tech: "PHP & MySQL",
      link: "https://github.com",
      thumbnailUrl: "assets/images/projects/catering.svg"
    }
  ],
  skills: [
    { name: "Prompt Engineering", category: "core", level: "Specialist", summary: "Advanced system directives, XML modularization, negative constraint framing, and Few-Shot demonstrations.", tags: ["CoT / ToT", "XML Formatting", "Context Framing"] },
    { name: "Generative AI", category: "core", level: "Advanced", summary: "Cross-modality applications spanning text generation, image synthesis, code refactoring, and multimodal pipelines.", tags: ["Multimodal", "Diffusion Logic", "Vision Anchors"] },
    { name: "LLMs Architecture", category: "core", level: "Architect", summary: "Attention mechanisms, temperature & top-p tuning, context degradation prevention, and token-cost optimization.", tags: ["Attention Bounds", "Token Economy", "Safety Guardrails"] },
    { name: "Python", category: "tech", level: "Proficient", summary: "Writing automated prompt benchmark scripts, API payload construction, regex cleaning, and JSON schema validation.", tags: ["API Integrations", "JSON Schemas", "Scripting & Testing"] },
    { name: "AI Automation", category: "tech", level: "Production", summary: "Building multi-step autonomous pipelines, webhook triggers, document summarization queues, and CRM enrichment.", tags: ["Webhooks", "Pipeline Chaining", "Data Extraction"] },
    { name: "Workflow Optimization", category: "tech", level: "Advanced", summary: "Eliminating latency bottlenecks, minimizing repetitive API calls, and maximizing output yield per dollar spent.", tags: ["Latency Reduction", "Cost Efficiency", "A/B Tuning"] },
    { name: "ChatGPT & OpenAI", category: "models", level: "Mastery", summary: "Custom GPTs, GPT-4o function calling, JSON mode enforcement, and o1 multi-step reasoning prompt strategies.", tags: ["GPT-4o", "o1 Series", "Custom GPTs"] },
    { name: "Claude (Anthropic)", category: "models", level: "Mastery", summary: "Claude 3.5 Sonnet & Haiku system prompts, long-context caching, artifact creation, and high-integrity synthesis.", tags: ["Claude 3.5 Sonnet", "Prompt Caching", "Artifacts"] },
    { name: "Google Gemini", category: "models", level: "Advanced", summary: "2M+ context window ingestion, multimodal video/audio parsing, grounding with Google Search, and structured JSON output.", tags: ["Gemini 1.5/2.0", "Multimodal Video", "Massive Context"] },
    { name: "Midjourney", category: "models", level: "Specialist", summary: "v6.1 prompt syntax, camera lens focal lengths, volumetric ray-tracing styles, negative weighting (--no), and chaos parameters.", tags: ["v6.1 Syntax", "Camera Optics", "Weight Balance"] }
  ],
  blogs: [
    {
      id: "reasoning",
      badge: "Prompt Architecture",
      date: "Nov 2026 • 6 min read",
      title: "Mastering Few-Shot Prompting for Complex Multi-Step Reasoning",
      excerpt: "Why zero-shot often fails on non-linear logic, and how carefully curated input-output demonstrations anchor the model's latent attention space.",
      body: "<p>Large Language Models are probabilistic token predictors. When we ask them a complex multi-step question in a zero-shot setting, they jump from query to conclusion without intermediate calculation, leading to cognitive errors.</p><h4>The Power of Exemplar Anchoring</h4><p>By providing 2–3 meticulously structured Few-Shot examples demonstrating the intermediate reasoning chain, we guide the model's attention heads into predictable reasoning pathways.</p>"
    },
    {
      id: "hallucination",
      badge: "Anti-Hallucination",
      date: "Oct 2026 • 8 min read",
      title: "Eliminating Hallucinations in Claude 3.5 Sonnet & GPT-4o",
      excerpt: "A comprehensive guide to epistemic calibration, strict fallback protocols, and citation-forced reasoning prompts that cut hallucinations by up to 87%.",
      body: "<p>Hallucination is not an error in LLMs; it is generative completion without boundary constraints. By enforcing epistemic guardrails and mandatory negative constraints, false claims can be eliminated almost entirely.</p>"
    },
    {
      id: "midjourney",
      badge: "Diffusion Artistry",
      date: "Sep 2026 • 5 min read",
      title: "Midjourney v6.1: Lighting, Textures & Camera Angles Mastery",
      excerpt: "How real-world cinematography language (anamorphic glass, key-to-fill ratios, Kelvin color temperatures) produces true photorealism in modern diffusion engines.",
      body: "<p>Replacing video-game buzzwords with optical photography descriptors (85mm anamorphic, 3200K tungsten key light) unlocks authentic, tactile photorealism in modern diffusion models.</p>"
    }
  ]
};

// Data Store API
const DataStore = {
  get: function() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!parsed.statsBar || parsed.statsBar.length === 0) {
          parsed.statsBar = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA.statsBar));
        }
        if (!parsed.projects || parsed.projects.length === 0) {
          parsed.projects = JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA.projects));
        }
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse stored portfolio data:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
  },

  save: function(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Failed to save portfolio data:', e);
      return false;
    }
  },

  reset: function() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
    } catch (e) {
      console.error('Failed to reset portfolio data:', e);
      return DEFAULT_PORTFOLIO_DATA;
    }
  },

  getMessages: function() {
    try {
      const stored = localStorage.getItem(MESSAGES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  },

  addMessage: function(msg) {
    try {
      const list = this.getMessages();
      list.unshift({
        id: 'msg_' + Date.now(),
        date: new Date().toLocaleString(),
        ...msg
      });
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  },

  deleteMessage: function(id) {
    try {
      let list = this.getMessages();
      list = list.filter(m => m.id !== id);
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  },

  clearAllMessages: function() {
    try {
      localStorage.removeItem(MESSAGES_KEY);
      return true;
    } catch (e) {
      return false;
    }
  },

  /* ==================== CUSTOMER REVIEWS API ==================== */
  getReviews: function() {
    try {
      const stored = localStorage.getItem(REVIEWS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  },

  addReview: function(review) {
    try {
      const list = this.getReviews();
      const newReview = {
        id: 'rev_' + Date.now(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        rating: review.rating || 5,
        name: review.name || 'Anonymous Client',
        role: review.role || 'Verified Client',
        message: review.message || '',
        createdAt: new Date().toISOString()
      };
      list.unshift(newReview);
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(list));
      return newReview;
    } catch (e) {
      console.error('Failed to add review:', e);
      return null;
    }
  },

  deleteReview: function(id) {
    try {
      let list = this.getReviews();
      list = list.filter(r => r.id !== id);
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  },

  clearAllReviews: function() {
    try {
      localStorage.removeItem(REVIEWS_KEY);
      return true;
    } catch (e) {
      return false;
    }
  },

  /* ==================== AUTHENTICATION API ==================== */
  getAuth: function() {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to read auth:', e);
    }
    return { ...DEFAULT_AUTH };
  },

  setAuth: function(username, password) {
    try {
      const auth = {
        username: username.trim(),
        password: password.trim(),
        isSetup: true,
        lastModified: new Date().toISOString()
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      return true;
    } catch (e) {
      return false;
    }
  },

  isLoggedIn: function() {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'authenticated';
    } catch (e) {
      return false;
    }
  },

  login: function(username, password) {
    const auth = this.getAuth();
    if (username.trim() === auth.username && password.trim() === auth.password) {
      sessionStorage.setItem(SESSION_KEY, 'authenticated');
      return true;
    }
    return false;
  },

  logout: function() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }
};

window.DataStore = DataStore;

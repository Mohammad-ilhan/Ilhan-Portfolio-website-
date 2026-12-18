/**
 * Inbuilt Smart Portfolio AI Assistant (100% Client-Side, Zero Subscription)
 * Features:
 * - Conversational In-Chat Call / Free Audit Booking (collects Name, Email/Phone, Project Details & submits)
 * - Direct Portfolio Page link when asked to show projects, plus specific project lookup
 * - Deep Knowledge Base covering Mohammad Ilhan's site, 11 projects, HPE/Columbia credentials,
 *   and detailed explanations of AI, Automation, RAG, LLMs, Full-Stack, Cloud & Web technologies.
 */

(function () {
  'use strict';

  const PROFILE = {
    name: 'Mohammad Ilhan',
    role: 'AI & Machine Learning Engineer • Full-Stack Web Developer',
    email: 'mohammadilhan345@gmail.com',
    location: 'Kota, Rajasthan, India (Serving Global & Dubai Clients)',
    education: 'B.Tech in Computer Science & Engineering — JECRC University',
    certification: 'Machine Learning I — Columbia+ (Columbia University), Credential ID: 158329704',
    hpe: 'Competitively selected by Hewlett Packard Enterprise (HPE) to architect an Enterprise AI Personal Chatbot & Knowledge Engine (dual-model RAG integrating DeepSeek & Mistral).'
  };

  const PROJECTS = [
    {
      name: 'Bio Vriksh',
      category: 'EdTech & Medical Prep',
      url: 'https://biovriksh.com',
      summary: 'Full-stack NEET medical preparation platform with interactive biology modules, practice engines, and a centralized admin control panel.',
      keywords: ['bio', 'vriksh', 'biovriksh', 'neet', 'medical', 'biology', 'edtech', 'admin']
    },
    {
      name: 'Rajasthan Trading & Manufactures',
      category: 'B2B Spice Export & Trade',
      url: 'https://rtmexports.com/',
      summary: 'Enterprise B2B export portal for a leading spice manufacturer and global exporter based in Ramganj Mandi, Rajasthan.',
      keywords: ['rajasthan', 'trading', 'manufactures', 'rtm', 'rtmexports', 'ramganj', 'mandi', 'spice', 'spices', 'masala', 'export']
    },
    {
      name: 'Vajreshwari Enterprises',
      category: 'Fleet & Logistics (Since 2009)',
      url: 'https://varjeshwarienterprises.vajreshwari-enterprises2009.workers.dev/',
      summary: 'Corporate transport and fleet logistics portal serving since 2009, trusted by organizations including ISRO.',
      keywords: ['vajreshwari', 'enterprises', 'transport', 'fleet', 'logistics', 'vehicle', 'isro', '2009']
    },
    {
      name: 'Love Details',
      category: 'Luxury Weddings (Dubai)',
      url: 'https://lovedetails-three.vercel.app/',
      summary: 'Bespoke luxury wedding planning platform for a premier Dubai agency with 10+ years of experience.',
      keywords: ['love', 'details', 'lovedetails', 'wedding', 'planner', 'planners', 'events']
    },
    {
      name: 'webuild4u',
      category: 'Home Management (Dubai)',
      url: 'https://www.webuild4udxb.com/',
      summary: 'Comprehensive home management and property maintenance platform built for Dubai residents.',
      keywords: ['webuild4u', 'webuild4udxb', 'home', 'house', 'maintenance', 'renovation', 'property']
    },
    {
      name: 'Toofit Tailors',
      category: 'Bespoke Tailoring (Since 1969)',
      url: 'https://toofit-luxary-design.vercel.app/',
      summary: 'Luxury storefront for one of Kota, Rajasthan’s oldest and largest bespoke tailoring houses serving since 1969.',
      keywords: ['toofit', 'tailor', 'tailors', 'kota', 'suit', 'bespoke', '1969']
    },
    {
      name: 'Bla-Bla Fashion',
      category: 'E-Commerce & Fashion',
      url: 'https://bla-blaa.vercel.app/',
      summary: 'Full-stack fashion e-commerce platform for apparel inventory management and online clothing sales.',
      keywords: ['bla', 'blabla', 'bla-bla', 'fashion', 'clothes', 'clothing', 'apparel']
    },
    {
      name: 'Dr. Aliza Fatima',
      category: 'Healthcare & Ayurveda',
      url: 'https://aliza-fatima.vercel.app/',
      summary: 'Full-stack Ayurvedic clinic platform featuring online appointment booking and patient consultation scheduling.',
      keywords: ['aliza', 'fatima', 'doctor', 'dr', 'ayurveda', 'ayurvedic', 'clinic', 'booking', 'appointment']
    },
    {
      name: 'Kanaka',
      category: 'Luxury Fine Jewelry',
      url: 'https://linea-glide-one.mohammadilhan345.workers.dev/',
      summary: 'Bespoke luxury fine jewelry storefront showcasing handcrafted gold and heritage bridal collections.',
      keywords: ['kanaka', 'jewelry', 'jewellery', 'gold', 'bridal', 'necklace']
    },
    {
      name: 'Saniya Calligraphy',
      category: 'Art & Custom Calligraphy',
      url: 'https://saniya-calligraphy.vercel.app/',
      summary: 'Bespoke e-commerce gallery and storefront for handcrafted calligraphy artworks and custom commissions.',
      keywords: ['saniya', 'calligraphy', 'art', 'artwork', 'gallery']
    },
    {
      name: 'Interactive Birthday Celebration',
      category: 'Interactive Web Experience',
      url: 'https://birthday-cake-gf.vercel.app/',
      summary: 'Interactive birthday greeting web template with animated candle interactions and celebratory UI.',
      keywords: ['birthday', 'cake', 'celebration', 'template', 'gift']
    }
  ];

  // Deep Knowledge Base for Website + Tech / AI / Engineering Questions
  const TECH_TOPICS = [
    {
      keys: ['automation', 'automate', 'workflow', 'workflows', 'autopilot', 'zapier', 'n8n', 'make', 'webhook', 'crm', 'pipeline'],
      answer: '<strong>What is Workflow Automation?</strong><br><br>Workflow automation connects your website, CRM, emails, WhatsApp, and databases using APIs and webhooks so repetitive manual tasks run automatically 24/7.<br><br><strong>How Ilhan uses it:</strong><br>• Auto-capturing website leads into your CRM<br>• Instant automated client replies &amp; appointment booking<br>• Connecting AI chatbots &amp; voice agents directly to your business pipeline — saving teams hours every day.'
    },
    {
      keys: ['rag', 'retrieval', 'augmented', 'vector', 'embedding', 'embeddings', 'knowledge', 'hallucination'],
      answer: '<strong>What is RAG (Retrieval-Augmented Generation)?</strong><br><br>RAG connects an AI language model to your private documents, PDFs, or database. Before answering, the system searches and retrieves the exact relevant facts so the AI gives grounded, accurate answers instead of guessing.<br><br><strong>Ilhan\'s RAG Experience:</strong><br>• Built a <strong>Dual-Model RAG Chatbot (DeepSeek &amp; Mistral)</strong> competitively selected by <strong>Hewlett Packard Enterprise (HPE)</strong><br>• Built an <strong>AI Lawyer Chatbot</strong> with multi-file legal document RAG.'
    },
    {
      keys: ['ai', 'artificial', 'intelligence', 'ml', 'machine', 'learning', 'deep', 'neural', 'model', 'models'],
      answer: '<strong>AI &amp; Machine Learning</strong><br><br>Artificial Intelligence &amp; Machine Learning allow software to recognize patterns, understand natural language, and make smart decisions from data.<br><br><strong>Ilhan\'s AI Background:</strong><br>• <strong>Columbia+ (Columbia University)</strong> Certified in Machine Learning I<br>• <strong>HPE Selected AI Project</strong> (Enterprise RAG Knowledge Engine)<br>• Built <strong>AI Family Scam Alert</strong> (ML phishing/scam detection) &amp; <strong>AI Calling Agents</strong>.'
    },
    {
      keys: ['voice', 'calling', 'agent', 'agents', 'agentic', 'chatbot', 'bot'],
      answer: '<strong>What are AI Agents &amp; Voice Calling Agents?</strong><br><br>Unlike basic scripted bots, <strong>AI Agents</strong> understand intent, reason through steps, and take real actions—like qualifying leads, answering FAQs, or booking appointments.<br><br>Ilhan engineers <strong>AI Calling Agents &amp; Voice Automation</strong> as well as custom website chatbots that handle up to 70% of repetitive inquiries on autopilot.'
    },
    {
      keys: ['deepseek', 'mistral', 'llm', 'llms', 'gpt', 'llama', 'gemini', 'claude'],
      answer: '<strong>What are LLMs (Large Language Models)?</strong><br><br>LLMs (like <strong>DeepSeek, Mistral, Llama, and GPT</strong>) are AI models trained on massive text and code datasets to understand and generate human-like language.<br><br>In his <strong>HPE-selected project</strong>, Ilhan integrated both <strong>DeepSeek and Mistral</strong> in a dual-model architecture to balance deep reasoning with fast response speed.'
    },
    {
      keys: ['fullstack', 'full-stack', 'full stack', 'backend', 'frontend', 'admin', 'panel', 'database', 'api', 'apis', 'rest'],
      answer: '<strong>What is Full-Stack Web Engineering?</strong><br><br>Full-stack development covers both:<br>• <strong>Frontend:</strong> The fast, responsive user interface visitors see and interact with.<br>• <strong>Backend &amp; Database:</strong> Server logic, APIs, authentication, bookings, and <strong>Admin Control Panels</strong>.<br><br>For example, Ilhan built <strong>Bio Vriksh</strong> (with a full admin panel to control the entire website) and <strong>Dr. Aliza Fatima</strong> (with full-stack appointment booking).'
    },
    {
      keys: ['three', 'threejs', 'webgl', '3d', 'robot', 'canvas'],
      answer: '<strong>3D WebGL &amp; Interactive Hero Robot</strong><br><br>The 3D Tactical Scout Robot on the Home page is built procedurally using <strong>Three.js (WebGL)</strong>—with zero external 3D model downloads so it loads instantly:<br>• Real-time cursor &amp; scroll gaze tracking<br>• Entrance "Hii!" greeting wave (click the robot to replay)<br>• 360° drag-to-rotate pedestal.'
    },
    {
      keys: ['cloud', 'vercel', 'cloudflare', 'workers', 'hosting', 'deploy', 'edge', 'speed', 'performance'],
      answer: '<strong>Cloud &amp; Edge Deployment (Vercel &amp; Cloudflare Workers)</strong><br><br>Edge platforms like <strong>Vercel</strong> and <strong>Cloudflare Workers</strong> deploy websites across global servers close to users, delivering sub-second load times, automatic SSL, and high reliability.<br><br>Ilhan uses both Vercel and Cloudflare Workers across live client platforms like <em>Love Details</em>, <em>Bla-Bla Fashion</em>, <em>Vajreshwari Enterprises</em>, and <em>Kanaka</em>.'
    },
    {
      keys: ['ecommerce', 'e-commerce', 'shopify', 'wordpress', 'store', 'shop', 'payment', 'checkout'],
      answer: '<strong>E-Commerce &amp; Online Storefronts</strong><br><br>Ilhan builds high-converting e-commerce websites—whether custom full-stack (like <strong>Bla-Bla Fashion</strong> and <strong>Saniya Calligraphy</strong>), luxury brand stores (<strong>Kanaka</strong>), or <strong>Shopify / WordPress</strong> builds—with product catalogs, inventory control, and fast checkout flows.'
    },
    {
      keys: ['ui', 'ux', 'design', 'seo', 'marketing', 'ads', 'conversion'],
      answer: '<strong>UI/UX Design, SEO &amp; Growth</strong><br><br>Great engineering only converts when paired with clean UI/UX architecture. Ilhan designs luxury, clutter-free interfaces built for mobile responsiveness, fast Core Web Vitals, SEO structure, and clear call-to-action funnels.'
    },
    {
      keys: ['cost', 'price', 'pricing', 'budget', 'charge', 'charges', 'fees', 'kitna', 'paise', 'time', 'timeline', 'days'],
      answer: '<strong>Pricing &amp; Project Timeline</strong><br><br>Every project is scoped based on features (landing page vs. full-stack admin panel, e-commerce, or AI/automation integration). Typical websites launch in <strong>1–3 weeks</strong>.<br><br>If you\'d like an exact quote or timeline, just say <strong>"Book a call"</strong> and I\'ll submit your request directly to Ilhan!'
    }
  ];

  // Clean 3 Starter Options ONLY on first message
  const STARTER_CHIPS = [
    'View Projects',
    'Book a Call / Free Audit',
    'What is Automation & AI?'
  ];

  // ── Helper Functions ──
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ── Booking State Machine ──
  // null | 'ask_name' | 'ask_email' | 'ask_details'
  let bookingStep = null;
  let bookingData = { name: '', email: '', details: '' };

  function isBookingTrigger(q) {
    return /(book\s*(a)?\s*(call|audit|meeting|session|appointment)|schedule\s*(a)?\s*(call|meeting)|free\s*audit|call\s*book|baat\s*karni|hire\s*ilhan|contact\s*ilhan|request\s*call|get\s*in\s*touch)/i.test(q);
  }

  function submitBookingToBackend(data) {
    try {
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'e16b8a18-b90c-49a7-9a65-0c07ffad19cd',
          name: data.name,
          email: data.email,
          subject: '[Ilhan Portfolio] AI Assistant Call / Free Audit Request',
          from_name: data.name + ' (AI Assistant)',
          message: 'Contact: ' + data.email + '\n\nRequirement:\n' + data.details
        })
      }).catch(function () {
        // Ignore network errors
      });

      const saved = JSON.parse(localStorage.getItem('ilhan_booking_requests') || '[]');
      saved.push({
        name: data.name,
        email: data.email,
        details: data.details,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('ilhan_booking_requests', JSON.stringify(saved));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function handleBookingFlow(rawText) {
    const q = rawText.trim();

    if (/^(cancel|stop|exit|nevermind|nahi|chhodo)$/i.test(q)) {
      bookingStep = null;
      bookingData = { name: '', email: '', details: '' };
      return {
        html: 'No problem! I\'ve cancelled the booking flow. Feel free to ask anything else about Ilhan\'s work or technologies.'
      };
    }

    if (bookingStep === 'ask_name') {
      if (q.length < 2) {
        return { html: 'Please enter your <strong>full name</strong> so Ilhan knows who to address.' };
      }
      bookingData.name = q;
      bookingStep = 'ask_email';
      return {
        html: 'Nice to meet you, <strong>' + escapeHtml(bookingData.name) + '</strong>! What is your <strong>email address or WhatsApp/phone number</strong> so Ilhan can reach you?'
      };
    }

    if (bookingStep === 'ask_email') {
      if (q.length < 5 || (!/@/.test(q) && !/\d{7,}/.test(q.replace(/\s+/g, '')))) {
        return { html: 'Please enter a valid <strong>email address</strong> (e.g. name@company.com) or <strong>phone number</strong>.' };
      }
      bookingData.email = q;
      bookingStep = 'ask_details';
      return {
        html: 'Got it! Lastly, briefly tell me <strong>what you\'d like to discuss or build</strong> (e.g., Website, E-Commerce, AI Chatbot, Automation, or Free Audit).'
      };
    }

    if (bookingStep === 'ask_details') {
      if (q.length < 3) {
        return { html: 'Please share a quick line about your requirement or project.' };
      }
      bookingData.details = q;
      submitBookingToBackend(bookingData);

      const summaryHtml =
        '<strong>Done! Your request has been submitted.</strong> ✅<br><br>' +
        'Here is your booking summary:<br>' +
        '• <strong>Name:</strong> ' + escapeHtml(bookingData.name) + '<br>' +
        '• <strong>Contact:</strong> ' + escapeHtml(bookingData.email) + '<br>' +
        '• <strong>Requirement:</strong> ' + escapeHtml(bookingData.details) + '<br><br>' +
        'Mohammad Ilhan will review this and get back to you shortly!';

      bookingStep = null;
      bookingData = { name: '', email: '', details: '' };
      return { html: summaryHtml };
    }

    return null;
  }

  // ── Main Response Generator ──
  function generateResponse(rawQuery) {
    const q = (rawQuery || '').toLowerCase().trim();
    const words = q.replace(/[^\w\s-]/g, ' ').split(/\s+/).filter(Boolean);

    // 0. If currently inside in-chat booking flow
    if (bookingStep !== null) {
      return handleBookingFlow(rawQuery);
    }

    // 1. Trigger In-Chat Call / Audit Booking (NO link!)
    if (isBookingTrigger(q)) {
      bookingStep = 'ask_name';
      bookingData = { name: '', email: '', details: '' };
      return {
        html: 'I\'d be happy to book a call / free audit with Mohammad Ilhan right here!<br><br>To start, what is your <strong>full name</strong>?'
      };
    }

    // 2. Greetings
    if (/^(hi|hii|hello|hey|namaste|salam|assalam|yo|hola|sup|good\s*(morning|afternoon|evening))[\s!?.]*$/i.test(q)) {
      return {
        html: 'Hey! 👋 Ask me anything about Mohammad Ilhan\'s work, live projects, AI &amp; web technologies, or say <strong>"Book a call"</strong> to schedule directly here.'
      };
    }

    // 3. Direct Specific Project Lookup (if user names a specific project)
    let bestProject = null;
    let bestScore = 0;
    PROJECTS.forEach(function (p) {
      let score = 0;
      if (q.indexOf(p.name.toLowerCase()) !== -1) score += 12;
      p.keywords.forEach(function (kw) {
        if (words.indexOf(kw) !== -1) score += 4;
        else if (kw.length > 3 && q.indexOf(kw) !== -1) score += 2;
      });
      if (score > bestScore) {
        bestScore = score;
        bestProject = p;
      }
    });

    // Dubai filter query
    if (/(dubai|uae|dxb)/.test(q) && !/love details|webuild4u/.test(q)) {
      return {
        html: 'Ilhan has built platforms for Dubai-based clients including <strong>Love Details</strong> (luxury wedding planners, 10+ yrs exp) and <strong>webuild4u</strong> (home &amp; property management).<br><br><a href="portfolio.html" class="ai-mini-link">View on Portfolio Page <i class="bi bi-arrow-right"></i></a>'
      };
    }

    if (bestProject && bestScore >= 4 && !/(all|sab|saare|show projects|view projects|portfolio)/.test(q)) {
      return {
        html: '<strong>' + escapeHtml(bestProject.name) + '</strong> (' + escapeHtml(bestProject.category) + ')<br><br>' +
          escapeHtml(bestProject.summary) + '<br><br>' +
          '<a href="' + escapeHtml(bestProject.url) + '" target="_blank" rel="noopener noreferrer" class="ai-mini-link">Visit Website <i class="bi bi-arrow-up-right"></i></a>'
      };
    }

    // 4. General "Show Projects" -> Clean summary + direct Portfolio Page link (no extra clutter!)
    if (/(view projects|show projects|projects|project|portfolio|dikhao|kaam|work)/.test(q) && !/(what is|kya hota|explain)/.test(q)) {
      return {
        html: 'Mohammad Ilhan has shipped <strong>80+ projects</strong>, including <strong>11 featured platforms</strong> across EdTech (<em>Bio Vriksh</em>), B2B Export (<em>Rajasthan Trading</em>), Logistics (<em>Vajreshwari Enterprises</em>), Dubai Luxury &amp; Services (<em>Love Details</em>, <em>webuild4u</em>), Healthcare (<em>Dr. Aliza Fatima</em>), and E-Commerce (<em>Bla-Bla Fashion</em>, <em>Kanaka</em>, <em>Toofit Tailors</em>, <em>Saniya Calligraphy</em>).<br><br>' +
          '<a href="portfolio.html" class="ai-mini-link">Explore Full Portfolio <i class="bi bi-arrow-right"></i></a>'
      };
    }

    // 5. About Ilhan / HPE / Columbia / Resume
    if (/(hpe|hewlett|packard|columbia|education|college|jecrc|btech|b\.tech|certif|about|ilhan|who is|kaun|experience|resume|cv)/.test(q)) {
      return {
        html: '<strong>' + PROFILE.name + '</strong> — <em>' + PROFILE.role + '</em><br><br>' +
          '• <strong>Enterprise AI:</strong> ' + PROFILE.hpe + '<br>' +
          '• <strong>Certification:</strong> ' + PROFILE.certification + '<br>' +
          '• <strong>Education:</strong> ' + PROFILE.education + '<br>' +
          '• <strong>Location:</strong> ' + PROFILE.location
      };
    }

    // 6. Services Overview
    if (/(service|services|offer|kya karte|kya krte|what can ilhan|build for me|solutions)/.test(q)) {
      return {
        html: 'Ilhan specializes in <strong>6 core areas</strong>:<br><br>' +
          '• <strong>AI Calling Agents &amp; Voice Automation</strong><br>' +
          '• <strong>Full-Stack Web &amp; Cloud Engineering</strong> (with custom Admin Panels)<br>' +
          '• <strong>Workflow Automation &amp; RAG AI Integrations</strong><br>' +
          '• <strong>E-Commerce, Shopify &amp; WordPress</strong><br>' +
          '• <strong>UI/UX Design &amp; Interactive 3D Web</strong><br>' +
          '• <strong>Performance Ads &amp; Growth Marketing</strong><br><br>' +
          '<a href="services.html" class="ai-mini-link">View Services Page <i class="bi bi-arrow-right"></i></a>'
      };
    }

    // 7. Tech & Knowledge Questions (What is automation, RAG, AI, LLM, Full-stack, etc.)
    let bestTech = null;
    let bestTechScore = 0;
    TECH_TOPICS.forEach(function (topic) {
      let score = 0;
      topic.keys.forEach(function (k) {
        if (words.indexOf(k) !== -1) score += 4;
        else if (q.indexOf(k) !== -1) score += 2;
      });
      if (score > bestTechScore) {
        bestTechScore = score;
        bestTech = topic;
      }
    });

    if (bestTech && bestTechScore >= 2) {
      return { html: bestTech.answer };
    }

    // 8. Email / Direct contact info query
    if (/(email|gmail|mail|location|where|kaha|city)/.test(q)) {
      return {
        html: 'You can reach Mohammad Ilhan at <a href="mailto:' + PROFILE.email + '">' + PROFILE.email + '</a> (based in ' + PROFILE.location + '), or just say <strong>"Book a call"</strong> and I\'ll submit your request right here!'
      };
    }

    // 9. Clean fallback
    return {
      html: 'I can help you explore <strong>Mohammad Ilhan\'s projects</strong>, explain <strong>AI, Automation, RAG &amp; Web technologies</strong>, or <strong>book a call</strong> right here in chat. What would you like to know?'
    };
  }

  // ── ElectricBorder Canvas Renderer (Vanilla JS port of ElectricBorder) ──
  function attachElectricBorder(targetEl, opts) {
    if (!targetEl) return;
    const cfg = Object.assign({
      color: '#7df9ff',
      speed: 1,
      chaos: 0.5,
      spread: 0.6,
      strands: 3,
      thickness: 1.5,
      borderRadius: 24,
      padding: 18
    }, opts || {});

    const canvas = document.createElement('canvas');
    canvas.className = 'electric-border-canvas';
    canvas.style.left = '-' + cfg.padding + 'px';
    canvas.style.top = '-' + cfg.padding + 'px';
    targetEl.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = targetEl.offsetWidth || 0;
      height = targetEl.offsetHeight || 0;
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = width + cfg.padding * 2;
      const ch = height + cfg.padding * 2;
      canvas.style.width = cw + 'px';
      canvas.style.height = ch + 'px';
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize).observe(targetEl);
    }
    window.addEventListener('resize', resize);
    resize();

    function getRoundedRectPoint(t, w, h, r) {
      const radius = Math.min(r, w / 2, h / 2);
      const straightW = Math.max(0, w - 2 * radius);
      const straightH = Math.max(0, h - 2 * radius);
      const arcLen = (Math.PI / 2) * radius;
      const perimeter = 2 * straightW + 2 * straightH + 4 * arcLen;
      let d = ((t % 1) + 1) % 1 * perimeter;

      // Top edge
      if (d < straightW) return { x: radius + d, y: 0, nx: 0, ny: -1 };
      d -= straightW;
      // Top-right corner
      if (d < arcLen) {
        const a = -Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
        return { x: w - radius + Math.cos(a) * radius, y: radius + Math.sin(a) * radius, nx: Math.cos(a), ny: Math.sin(a) };
      }
      d -= arcLen;
      // Right edge
      if (d < straightH) return { x: w, y: radius + d, nx: 1, ny: 0 };
      d -= straightH;
      // Bottom-right corner
      if (d < arcLen) {
        const a = (d / arcLen) * (Math.PI / 2);
        return { x: w - radius + Math.cos(a) * radius, y: h - radius + Math.sin(a) * radius, nx: Math.cos(a), ny: Math.sin(a) };
      }
      d -= arcLen;
      // Bottom edge
      if (d < straightW) return { x: w - radius - d, y: h, nx: 0, ny: 1 };
      d -= straightW;
      // Bottom-left corner
      if (d < arcLen) {
        const a = Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
        return { x: radius + Math.cos(a) * radius, y: h - radius + Math.sin(a) * radius, nx: Math.cos(a), ny: Math.sin(a) };
      }
      d -= arcLen;
      // Left edge
      if (d < straightH) return { x: 0, y: h - radius - d, nx: -1, ny: 0 };
      d -= straightH;
      // Top-left corner
      const a = Math.PI + (d / Math.max(arcLen, 0.001)) * (Math.PI / 2);
      return { x: radius + Math.cos(a) * radius, y: radius + Math.sin(a) * radius, nx: Math.cos(a), ny: Math.sin(a) };
    }

    function noise(x, t) {
      return (
        Math.sin(x * 13.7 + t * 3.1) * 0.5 +
        Math.sin(x * 29.3 - t * 5.7) * 0.3 +
        Math.cos(x * 53.1 + t * 8.3) * 0.2
      );
    }

    let startTime = performance.now();
    function renderFrame(now) {
      requestAnimationFrame(renderFrame);
      if (!width || !height) {
        resize();
        return;
      }
      const style = window.getComputedStyle(targetEl);
      if (style.opacity === '0' || style.visibility === 'hidden') return;

      const t = ((now - startTime) / 1000) * cfg.speed;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width + cfg.padding * 2, height + cfg.padding * 2);

      const samples = Math.max(110, Math.round((width + height) * 0.36));
      const amp = cfg.chaos * cfg.spread * 12;

      for (let s = 0; s < cfg.strands; s++) {
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const frac = i / samples;
          const pt = getRoundedRectPoint(frac, width, height, cfg.borderRadius);
          const n = noise(frac * 15 + s * 4.7, t + s * 1.9);
          // Bias outward so lightning hugs the outer 24px border cleanly without cutting inside content
          const offset = 0.5 + Math.abs(n) * amp;
          const px = cfg.padding + pt.x + pt.nx * offset;
          const py = cfg.padding + pt.y + pt.ny * offset;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = cfg.color;
        ctx.lineWidth = s === 0 ? cfg.thickness : cfg.thickness * 0.75;
        ctx.globalAlpha = s === 0 ? 0.98 : 0.52;
        ctx.shadowColor = cfg.color;
        ctx.shadowBlur = s === 0 ? 12 : 6;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(renderFrame);
  }

  // ── UI Initialization ──
  function initAssistantUI() {
    if (document.getElementById('ilhan-ai-root')) return;

    const root = document.createElement('div');
    root.id = 'ilhan-ai-root';
    root.innerHTML =
      '<button id="ilhan-ai-fab" class="ilhan-ai-fab" type="button" aria-label="Open Ilhan AI Assistant" title="Ask Ilhan\'s AI (Ctrl + K)">' +
        '<i class="bi bi-stars"></i>' +
        '<span class="ai-fab-label">Ask AI</span>' +
      '</button>' +

      '<div id="ilhan-ai-drawer" class="ilhan-ai-drawer" role="dialog" aria-label="Ilhan AI Assistant" aria-hidden="true">' +
        '<div class="ai-drawer-inner">' +
          '<div class="ai-drawer-header">' +
            '<div class="ai-header-info">' +
              '<div class="ai-header-avatar"><i class="bi bi-cpu-fill"></i><span class="ai-online-dot"></span></div>' +
              '<div>' +
                '<h6>Ilhan\'s AI Assistant</h6>' +
                '<span>Portfolio &amp; Tech Guide &bull; <kbd>Ctrl+K</kbd></span>' +
              '</div>' +
            '</div>' +
            '<div class="ai-header-actions">' +
              '<button id="ai-clear-btn" type="button" title="Reset Chat" aria-label="Reset Chat"><i class="bi bi-arrow-clockwise"></i></button>' +
              '<button id="ai-close-btn" type="button" title="Close (Esc)" aria-label="Close"><i class="bi bi-x-lg"></i></button>' +
            '</div>' +
          '</div>' +

          '<div id="ai-messages-box" class="ai-drawer-body"></div>' +

          '<form id="ai-chat-form" class="ai-drawer-footer">' +
            '<input id="ai-chat-input" type="text" placeholder="Ask a question or say Book a call..." autocomplete="off" />' +
            '<button type="submit" aria-label="Send message"><i class="bi bi-send-fill"></i></button>' +
          '</form>' +
        '</div>' +
      '</div>';

    document.body.appendChild(root);

    const fab = document.getElementById('ilhan-ai-fab');
    const drawer = document.getElementById('ilhan-ai-drawer');

    // Attach ElectricBorder (#7df9ff) to both Drawer and Floating Button
    attachElectricBorder(drawer, {
      color: '#7df9ff',
      speed: 1,
      chaos: 0.5,
      spread: 0.6,
      strands: 3,
      thickness: 1.5,
      borderRadius: 24,
      padding: 18
    });

    attachElectricBorder(fab, {
      color: '#7df9ff',
      speed: 1,
      chaos: 0.45,
      spread: 0.5,
      strands: 3,
      thickness: 1.3,
      borderRadius: 22,
      padding: 12
    });
    const closeBtn = document.getElementById('ai-close-btn');
    const clearBtn = document.getElementById('ai-clear-btn');
    const messagesBox = document.getElementById('ai-messages-box');
    const form = document.getElementById('ai-chat-form');
    const input = document.getElementById('ai-chat-input');

    let isOpen = false;

    function openDrawer() {
      isOpen = true;
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      fab.classList.add('hidden');
      setTimeout(function () { input.focus(); }, 180);
    }

    function closeDrawer() {
      isOpen = false;
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      fab.classList.remove('hidden');
    }

    function scrollToBottom() {
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function appendMessage(role, htmlContent, chips) {
      const msg = document.createElement('div');
      msg.className = 'ai-msg ai-msg-' + role;

      const bubble = document.createElement('div');
      bubble.className = 'ai-bubble';
      bubble.innerHTML = htmlContent;
      msg.appendChild(bubble);

      if (chips && chips.length) {
        const chipWrap = document.createElement('div');
        chipWrap.className = 'ai-chips-row';
        chips.forEach(function (label) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-chip-btn';
          btn.textContent = label;
          btn.addEventListener('click', function () {
            // Remove starter chips once clicked so chat stays clean
            if (chipWrap.parentNode) chipWrap.parentNode.removeChild(chipWrap);
            handleUserQuery(label);
          });
          chipWrap.appendChild(btn);
        });
        msg.appendChild(chipWrap);
      }

      messagesBox.appendChild(msg);
      scrollToBottom();
    }

    function showWelcome() {
      bookingStep = null;
      bookingData = { name: '', email: '', details: '' };
      messagesBox.innerHTML = '';
      appendMessage(
        'bot',
        'Hi! 👋 I\'m <strong>Ilhan\'s AI Assistant</strong>.<br><br>Ask me about Ilhan\'s projects, AI &amp; web technologies (like Automation, RAG, Full-Stack), or book a call right here.',
        STARTER_CHIPS
      );
    }

    function handleUserQuery(text) {
      const clean = (text || '').trim();
      if (!clean) return;

      appendMessage('user', escapeHtml(clean));
      input.value = '';

      const typingEl = document.createElement('div');
      typingEl.className = 'ai-msg ai-msg-bot ai-typing-msg';
      typingEl.innerHTML = '<div class="ai-bubble ai-typing-bubble"><span></span><span></span><span></span></div>';
      messagesBox.appendChild(typingEl);
      scrollToBottom();

      setTimeout(function () {
        if (typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
        const res = generateResponse(clean);
        appendMessage('bot', res.html, res.chips);
      }, 280);
    }

    fab.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    clearBtn.addEventListener('click', showWelcome);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      handleUserQuery(input.value);
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) closeDrawer();
        else openDrawer();
      } else if (e.key === 'Escape' && isOpen) {
        closeDrawer();
      }
    });

    showWelcome();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAssistantUI);
  } else {
    initAssistantUI();
  }
})();

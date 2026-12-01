const projects = [
  {
    number: '01', title: 'CloudOps DevOps Monitor', role: 'Web Application Development',
    description: 'A DevOps monitoring SaaS bringing infrastructure health, CI/CD pipelines, uptime, and incident diagnosis into one workspace. Includes a Gemini assistant and data isolation for each team with Supabase.',
    tags: ['Next.js', 'Vercel', 'Gemini', 'Supabase'],
    outcome: 'Service health dashboards, deployment alerts, and AI supported incident investigation.',
    image: '/portfolio/optimized/cloudops.jpg', gallery: ['/portfolio/cloudops.png', '/portfolio/cloudops-detail.png'],
    source: 'https://www.upwork.com/freelancers/~01af62dd25502a2237?p=2082831555716149248'
  },
  {
    number: '02', title: 'FinPulse Finance Dashboard', role: 'Web Application Development',
    description: 'A finance dashboard bringing revenue, expenses, and subscriptions together. Stripe webhooks support MRR and churn tracking, with interactive charts and a Gemini assistant for spending insights.',
    tags: ['Next.js', 'Stripe', 'Gemini', 'AWS'],
    outcome: 'Revenue reporting, subscription tracking, and alerts for renewals and budget thresholds.',
    image: '/portfolio/finpulse.jpg',
    source: 'https://www.upwork.com/freelancers/~01af62dd25502a2237?p=2082830946682236928'
  },
  {
    number: '03', title: 'SkillForge', role: 'Web Application Development',
    description: 'An EdTech SaaS combining a learner portal and instructor administration. Includes Stripe checkout, Mux video lessons, a Gemini AI tutor, timed quizzes, progress tracking, and completion certificates.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini', 'SendGrid'],
    outcome: 'Course delivery, learner progress, and instructor analytics in one product.',
    image: '/portfolio/skillforge.jpg', source: 'https://www.upwork.com/freelancers/~01af62dd25502a2237'
  },

  {
    number: '01',
    title: 'Greenlight Athletics AthletIQ',
    role: 'Bubble Application Development',
    image: '/portfolio/optimized/greenlight.jpg', source: 'https://greenlightathletics.com/', sourceLabel: 'Visit project',
    description: 'A marketplace for local sports programs, camps, and verified coaches, designed for parents and community organisers.',
    tags: ['Bubble.io', 'Marketplace', 'No Code'],
    outcome: 'Marketplace workflows for sports programmes, camps, and coaches.'
  },

  {
    number: '03',
    title: 'Tradernode Financial Management MVP',
    image: '/portfolio/optimized/tradernode.jpg', source: 'https://tradernode.bubbleapps.io', sourceLabel: 'Visit project',
    role: 'SaaS Platform for Prop Traders',
    description: 'A clean trading dashboard with P&L analytics, payout tracking, and portfolio monitoring for active traders.',
    tags: ['Bubble.io', 'SaaS', 'FinTech'],
    outcome: 'Trading analytics, payout tracking, and portfolio monitoring in a Bubble MVP.'
  },

{"title": "Rent Referee Rental Review Platform", "role": "Bubble Application Development", "description": "A rental review platform with property search on a map, reviews, and an onboarding flow for different user roles.", "tags": ["Bubble.io", "Stripe", "Maps"], "outcome": "Property search, rental reviews, and responsive account onboarding.", "image": "/portfolio/optimized/rent-referee.jpg"},
{"title": "Elvasma Faith Quiz App", "role": "Bubble Application Development", "description": "A mobile Bible study application with interactive faith quizzes, reading guides, and progress tracking. Onboarding connects Shopify purchases with account access.", "tags": ["Bubble.io", "Shopify", "n8n"], "outcome": "Faith quizzes, study guides, progress tracking, and controlled onboarding.", "image": "/portfolio/optimized/elvasma.jpg", "source": "https://app.elvasma.com", "sourceLabel": "Visit project"},
{"title": "Calendar to Voice Interview Automation", "role": "n8n Workflow Development", "description": "A Google Calendar workflow that filters interview events, extracts Google Meet details, validates meeting data, and prepares outbound calls through VAPI.", "tags": ["n8n", "Google Calendar", "VAPI"], "outcome": "Calendar triggers, meeting validation, outbound calls, and handling missing data.", "image": "/portfolio/n8n-1.jpg"},
{"title": "AI Agent & Structured Data Workflow", "role": "n8n Workflow Development", "description": "An AI workflow using webhooks connecting an OpenAI chat model with a structured output parser, custom code steps, and HTTP requests.", "tags": ["n8n", "OpenAI", "Webhooks"], "outcome": "AI processing, structured responses, and API handoffs for each item.", "image": "/portfolio/n8n-2.jpg"},
{"title": "Voice AI Platform Automation", "role": "n8n Workflow Development", "description": "A collection of connected workflows for voice assistant operations, including phone numbers, assistant setup, call logs, calendar data, and knowledge base updates.", "tags": ["n8n", "VAPI", "Supabase"], "outcome": "Voice assistant management, call log updates, and data synchronization.", "image": "/portfolio/n8n-3.jpg"}
];

const dimensions = {"/portfolio/optimized/cloudops.jpg": {"width": 1600, "height": 1066}, "/portfolio/finpulse.jpg": {"width": 1000, "height": 750}, "/portfolio/skillforge.jpg": {"width": 1000, "height": 750}, "/portfolio/optimized/greenlight.jpg": {"width": 1600, "height": 1200}, "/portfolio/optimized/tradernode.jpg": {"width": 1600, "height": 1200}, "/portfolio/optimized/rent-referee.jpg": {"width": 1600, "height": 1200}, "/portfolio/optimized/elvasma.jpg": {"width": 1600, "height": 1200}, "/portfolio/n8n-1.jpg": {"width": 1172, "height": 468}, "/portfolio/n8n-2.jpg": {"width": 1280, "height": 615}, "/portfolio/n8n-3.jpg": {"width": 940, "height": 802}};
export default projects.map(project => ({ ...project, ...dimensions[project.image] }));

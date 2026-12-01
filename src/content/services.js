export default [
  {
    "slug": "bubble-developer",
    "name": "Bubble development",
    "title": "Hire a Bubble.io developer for your next web app",
    "description": "Hire Taseel Anwar for Bubble.io development, customer portals, marketplaces, and Bubble MVPs with workflows and API integrations.",
    "intro": "Build a web application around your users, not a collection of disconnected plugins. I help founders turn a product brief into a Bubble app with a clear data model, useful workflows, and a responsive interface.",
    "fit": "A good fit for founders validating a marketplace or SaaS idea, and businesses that need a customer portal without starting a custom codebase. We should discuss specialist processing, portability, and traffic requirements before choosing the platform.",
    "capabilities": [
      [
        "Data and privacy",
        "Plan data types, relationships, user roles, and access rules before building screens."
      ],
      [
        "Application workflows",
        "Connect registration, search, forms, payments, and account management into a usable journey."
      ],
      [
        "Existing app improvements",
        "Review an existing build, investigate workflow failures, and agree which changes matter first."
      ]
    ],
    "tools": [
      "Bubble.io",
      "API Connector",
      "Stripe",
      "n8n"
    ],
    "process": [
      [
        "Define the user journey",
        "Describe who uses the app and the one task the first release must support."
      ],
      [
        "Model the application",
        "Agree the data structure, access rules, key screens, and external connections."
      ],
      [
        "Build and review",
        "Work through realistic test accounts and edge cases together before launch."
      ]
    ],
    "projects": [
      "greenlight-athletics",
      "tradernode",
      "rent-referee"
    ],
    "faqs": [
      [
        "Can you help with an existing Bubble app?",
        "Yes. Share the affected user journey, examples of the problem, and access requirements. A review helps separate a small fix from a structural change."
      ],
      [
        "Can Bubble connect to my other tools?",
        "Where an API is available, we can assess authentication, endpoints, rate limits, and data requirements. Not every integration needs a paid plugin."
      ],
      [
        "How much will my Bubble app cost?",
        "The quote depends on the workflows, user roles, integrations, and design requirements. Hosting and external service costs should be budgeted separately."
      ]
    ],
    "article": "bubble-mvp-cost"
  },
  {
    "slug": "ai-automation",
    "name": "AI automation",
    "title": "AI automation development for business operations",
    "description": "Work with an AI automation developer to build controlled AI workflows, chatbots, and data processing tools connected to your business systems.",
    "intro": "AI is useful when it solves a defined task and has clear limits. I build business process automation that connects AI models to your tools, with validation and human review where an incorrect action would be costly.",
    "fit": "Useful for teams classifying incoming requests, preparing structured information, or assisting support staff. Start with a workflow whose inputs and acceptable outputs can be described and tested.",
    "capabilities": [
      [
        "Structured AI outputs",
        "Turn free text into defined fields and validate responses before passing them onward."
      ],
      [
        "Connected assistants",
        "Connect a chatbot or agent to a limited set of approved business actions and information."
      ],
      [
        "Review and exception paths",
        "Keep uncertain responses visible and make it possible for a person to intervene."
      ]
    ],
    "tools": [
      "OpenAI",
      "n8n",
      "Webhooks",
      "Supabase"
    ],
    "process": [
      [
        "Choose a bounded task",
        "Define the decision, the information it needs, and what the system must never do."
      ],
      [
        "Test representative inputs",
        "Try normal requests, missing information, and examples that should be escalated."
      ],
      [
        "Connect and monitor",
        "Integrate the workflow, add exception handling, and review output quality over time."
      ]
    ],
    "projects": [
      "structured-ai-workflow",
      "voice-ai-platform"
    ],
    "faqs": [
      [
        "Should every workflow use AI?",
        "No. Rules and ordinary API calls are often easier to test for predictable tasks. AI is better considered when language or unstructured information is part of the problem."
      ],
      [
        "Can AI make mistakes?",
        "Yes. Output validation, limited permissions, and review steps reduce risk but do not make a model infallible."
      ],
      [
        "What should I prepare for a consultation?",
        "Bring a sample task, anonymised example inputs, the systems involved, and a description of what a good result looks like."
      ]
    ],
    "article": "ai-automation-business-operations"
  },
  {
    "slug": "n8n-automation",
    "name": "n8n automation",
    "title": "n8n automation services for connected workflows",
    "description": "Build n8n workflows for API integration, calendar automation, structured AI processing, and business operations with Taseel Anwar.",
    "intro": "Replace repeated copying between apps with a workflow you can follow and maintain. I build n8n automation services around triggers, data mapping, API calls, and a clear plan for failures.",
    "fit": "Useful when a business process crosses several systems and staff repeatedly move or check the same information. First confirm that each system exposes the access the workflow needs.",
    "capabilities": [
      [
        "Triggers and routing",
        "Start from webhooks, schedules, or app events, then send each record through the right path."
      ],
      [
        "Data mapping",
        "Validate required fields and translate formats between connected tools."
      ],
      [
        "Recovery and visibility",
        "Plan alerts, execution records, and safe retries so a failed step does not disappear silently."
      ]
    ],
    "tools": [
      "n8n",
      "HTTP APIs",
      "Google Calendar",
      "VAPI"
    ],
    "process": [
      [
        "Map the manual workflow",
        "Identify triggers, owners, exceptions, and the final destination."
      ],
      [
        "Build a controlled test",
        "Use sample records and test connections before allowing production writes."
      ],
      [
        "Document recovery",
        "Agree who checks failures, how to replay an execution, and how credentials are maintained."
      ]
    ],
    "projects": [
      "calendar-voice-automation",
      "structured-ai-workflow",
      "voice-ai-platform"
    ],
    "faqs": [
      [
        "Can you fix an n8n workflow?",
        "Yes. Useful starting points are the failed execution, the expected result, and the part of the workflow that changed. Do not send credentials in the first message."
      ],
      [
        "Do I need to host n8n myself?",
        "Not necessarily. Managed hosting and self hosting have different operating costs and responsibilities. We can choose based on access, maintenance capacity, and requirements."
      ],
      [
        "What happens when an API is unavailable?",
        "The workflow needs a defined failure path. Depending on the action, that can include alerts, retries, or a manual queue. Retrying a payment or message must be designed to avoid duplicates."
      ]
    ],
    "article": "n8n-automation-save-time"
  },
  {
    "slug": "retool-developer",
    "name": "Retool development",
    "title": "Hire a Retool developer for business internal tools",
    "description": "Hire a Retool developer to build internal dashboards, operational tools, forms, and API connected interfaces around your business data.",
    "intro": "Your operations team needs a reliable way to find information and take action. I build Retool internal tools that connect interfaces to the data and APIs your business already uses.",
    "fit": "A good fit for staff facing repetitive administrative work across databases, spreadsheets, and business systems. Customer facing products may need a different approach depending on access and licensing.",
    "capabilities": [
      [
        "Operational dashboards",
        "Bring the fields staff need into a searchable view with useful filters and record details."
      ],
      [
        "Controlled editing",
        "Design forms and confirmation steps around important changes rather than exposing unrestricted data editing."
      ],
      [
        "Resource connections",
        "Connect supported databases and APIs with permissions appropriate to each task."
      ]
    ],
    "tools": [
      "Retool",
      "SQL",
      "REST APIs",
      "Business databases"
    ],
    "process": [
      [
        "Observe the task",
        "List the information staff need, the actions they take, and the mistakes to prevent."
      ],
      [
        "Connect test resources",
        "Review access and build against safe test data before changing live records."
      ],
      [
        "Review with users",
        "Try the tool with the people using it and document permissions and ongoing ownership."
      ]
    ],
    "projects": [],
    "evidence": "Existing Upwork feedback on this site describes Retool application work. No separate Retool case study is published here because detailed project material is not currently available.",
    "faqs": [
      [
        "Can you connect an existing database?",
        "Usually, if the database is supported and the required network and credentials can be provided securely. We should review read and write access separately."
      ],
      [
        "Can different staff have different access?",
        "Access requirements should be defined before development. Retool permissions and the underlying data source permissions both need consideration."
      ],
      [
        "Is Retool the right choice for a customer portal?",
        "It depends on the users, licensing, branding, and access requirements. We can compare a Retool approach with a Bubble or custom application."
      ]
    ],
    "article": "retool-business-internal-tools"
  },
  {
    "slug": "saas-development",
    "name": "SaaS development",
    "title": "SaaS development for useful, focused web products",
    "description": "Build a SaaS application with user accounts, business workflows, dashboards, and integrations. Discuss your SaaS development project with Taseel Anwar.",
    "intro": "A SaaS product needs more than a landing page and login form. I help build the account journeys, business workflows, reporting, and integrations that make the product useful after a user signs in.",
    "fit": "For founders with a specific customer problem and businesses turning a repeatable service into a software product. The first release should support a defined audience and a complete core journey.",
    "capabilities": [
      [
        "Accounts and access",
        "Plan roles and data boundaries so the right information reaches the right users."
      ],
      [
        "Product workflows",
        "Develop the forms, dashboards, and actions at the heart of your service."
      ],
      [
        "Billing connections",
        "Integrate payment events and subscription information where the product requires them."
      ]
    ],
    "tools": [
      "React",
      "Next.js",
      "Python",
      "Supabase",
      "Bubble",
      "Stripe"
    ],
    "process": [
      [
        "Define the product boundary",
        "Agree the intended users, core workflow, and features that can wait."
      ],
      [
        "Plan the data and integrations",
        "Document access rules, payments, external APIs, and important exceptions."
      ],
      [
        "Validate the complete journey",
        "Test a realistic path from account creation to the product outcome before release."
      ]
    ],
    "projects": [
      "cloudops",
      "finpulse",
      "skillforge",
      "tradernode"
    ],
    "faqs": [
      [
        "Should my SaaS use Bubble or custom code?",
        "Choose based on the workflows, technical constraints, portability, budget, and maintenance plan. Neither approach is automatically right for every product."
      ],
      [
        "Can you extend an existing SaaS?",
        "Yes. The first step is understanding the existing architecture and the workflow you want to add or repair."
      ],
      [
        "Can you guarantee growth after launch?",
        "No. Development can create a working product; adoption also depends on customer demand, distribution, pricing, and ongoing product decisions."
      ]
    ],
    "article": "bubble-vs-traditional-development"
  },
  {
    "slug": "mvp-development",
    "name": "MVP development",
    "title": "Bubble.io MVP development for your first release",
    "description": "Plan and build a focused MVP with Bubble or custom code. Turn a product idea into a testable user journey with Taseel Anwar.",
    "intro": "An MVP should answer a product question. I help founders identify the smallest useful release, choose a suitable platform, and build a complete journey that can be tested with real users.",
    "fit": "For founders who need to test a defined product idea before expanding the feature list. If the main uncertainty is whether customers want the service, discovery or a manual pilot may be more useful than immediately building an app.",
    "capabilities": [
      [
        "Scope and priorities",
        "Separate the essential journey from enhancements that can wait for evidence."
      ],
      [
        "A usable first product",
        "Build the screens, data, and workflows required to complete the core task."
      ],
      [
        "Feedback ready delivery",
        "Plan how you will observe usage, collect feedback, and decide what to change next."
      ]
    ],
    "tools": [
      "Bubble.io",
      "React",
      "Supabase",
      "API integrations"
    ],
    "process": [
      [
        "Choose the question",
        "Write down the user, the problem, and what the first release should help you learn."
      ],
      [
        "Agree acceptance criteria",
        "Define what a completed journey looks like and which features are explicitly outside scope."
      ],
      [
        "Release and learn",
        "Test the workflow, gather feedback, and use it to prioritise the next iteration."
      ]
    ],
    "projects": [
      "tradernode",
      "greenlight-athletics"
    ],
    "faqs": [
      [
        "How long does an MVP take?",
        "A timeline can only be estimated after reviewing the workflows, integrations, and design needs. A smaller scope helps, but an arbitrary deadline is not a substitute for planning."
      ],
      [
        "Is an MVP just a prototype?",
        "A prototype may demonstrate an idea without working data or integrations. An MVP should let its intended users complete the core task, within a deliberately limited scope."
      ],
      [
        "What should I send for a quote?",
        "Describe the user, their main task, required integrations, and the result you need to test. Existing sketches and sample data also help."
      ]
    ],
    "article": "bubble-mvp-cost"
  },
  {
    "slug": "api-integration",
    "name": "API integration",
    "title": "API integration services for your apps and workflows",
    "description": "Connect business tools with API integration services, webhooks, data mapping, and controlled error handling from Taseel Anwar.",
    "intro": "An integration is only useful if the right data arrives in the right place. I connect applications and services through APIs and webhooks, with attention to authentication, data mapping, and recovery.",
    "fit": "For teams connecting an app to payments, calendars, reporting, AI services, or internal systems. A useful first step is confirming that both systems expose the required endpoints and permissions.",
    "capabilities": [
      [
        "API and webhook connections",
        "Connect event driven updates and direct requests to the workflow that needs them."
      ],
      [
        "Data validation and mapping",
        "Define required fields, identifiers, dates, and how updates should be reconciled."
      ],
      [
        "Reliable write operations",
        "Plan duplicate handling, rate limits, retries, and alerts for actions that affect real records."
      ]
    ],
    "tools": [
      "REST APIs",
      "Webhooks",
      "n8n",
      "Bubble API Connector",
      "Python"
    ],
    "process": [
      [
        "Review the interface",
        "Check documentation, authentication, limits, and sample payloads for both systems."
      ],
      [
        "Test the contract",
        "Try successful requests, invalid inputs, repeated events, and expired credentials."
      ],
      [
        "Release with visibility",
        "Document deployment, credential rotation, and the path for investigating failed updates."
      ]
    ],
    "projects": [
      "calendar-voice-automation",
      "structured-ai-workflow",
      "finpulse"
    ],
    "faqs": [
      [
        "Can you connect tools without a native connector?",
        "Potentially. A documented API or webhook may be enough, but the exact operations, permissions, and service terms need review."
      ],
      [
        "Will an integration keep both systems in sync?",
        "Only if synchronisation rules are defined. We need to choose the source of truth and decide what happens when records change in both systems."
      ],
      [
        "Can you integrate payments?",
        "I can assess payment API and webhook requirements. Payment related operations need careful testing of event validation, repeated delivery, and access control."
      ]
    ],
    "article": "n8n-automation-save-time"
  }
];

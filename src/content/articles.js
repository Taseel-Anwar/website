export default [
  {
    "slug": "bubble-mvp-cost",
    "title": "How much does it cost to build a Bubble.io MVP?",
    "description": "A practical way to budget a Bubble MVP: scope, development, integrations, workload, maintenance, and the questions that make quotes comparable.",
    "category": "MVP planning",
    "service": "mvp-development",
    "intro": "A useful MVP budget starts with a user journey, not a number of screens. Two apps with similar interfaces can need very different work behind them. Before asking for a price, describe who uses the app, what they need to accomplish, and which systems it must connect to.",
    "sections": [
      {
        "heading": "Separate the build from the running costs",
        "paragraphs": [
          "There are at least three budgets to consider: creating the product, operating it, and improving it after launch. A development quote should make clear which of those it covers. Platform subscriptions, paid plugins, email delivery, payment processing, and external APIs may be billed separately.",
          "Bubble uses workload to account for server activity. That means the way searches and workflows are designed can affect operating costs. Check the current platform pricing rather than treating the subscription price in an old blog post as a fixed budget."
        ]
      },
      {
        "heading": "Write a small scope that can actually be quoted",
        "paragraphs": [
          "For a booking product, “users can book a session” leaves several questions unanswered. Can a session have several attendees? Who can cancel? Do payments happen at booking or after the session? What happens if a webhook arrives twice? These details often matter more than another decorative page."
        ],
        "bullets": [
          "List each user role and what data it can see or change.",
          "Describe the core journey from entry to completion.",
          "Name the integrations and the operations required from each.",
          "Provide the acceptance criteria for a completed release.",
          "Keep a separate list of features you can postpone."
        ]
      },
      {
        "heading": "Ask for a cost breakdown",
        "paragraphs": [
          "A useful quote explains discovery, data modelling, interface work, workflows, integrations, testing, and handover. It also explains assumptions. If you supply approved designs and clean sample data, say so. If an existing app needs repair, allow time for investigation before expecting a reliable fixed scope.",
          "Compare quotes against the same brief. A low price that omits privacy rules, exception handling, or testing is not equivalent to a quote that includes them."
        ]
      },
      {
        "heading": "Reduce scope without breaking the journey",
        "paragraphs": [
          "You may be able to postpone a complex reporting area, a second payment option, or a highly configurable administration screen. Keep the steps needed for users to receive the promised result. A manual administrative step can be reasonable for an early pilot if someone owns it and its limits are clear.",
          "Before approving a change, ask whether it tests the product question or simply makes the feature list longer."
        ]
      },
      {
        "heading": "Use a budget worksheet before the first call",
        "paragraphs": [
          "Record the one time build cost, monthly platform and service costs, expected usage, maintenance allowance, and a reserve for changes. Leave unknown figures marked as unknown until they are researched. This is more honest than adding a generic percentage to a vague estimate.",
          "For a project discussion, bring your core journey, expected user roles, integrations, sketches, and launch constraints. I can then help identify the parts that need estimating and the assumptions that could change the price."
        ]
      }
    ],
    "sources": [
      [
        "Bubble workload pricing",
        "https://bubble.io/pricing/workload"
      ],
      [
        "Bubble pricing and plans",
        "https://manual.bubble.io/account-and-marketplace/account-and-billing/pricing-plans"
      ]
    ]
  },
  {
    "slug": "bubble-vs-traditional-development",
    "title": "Bubble.io vs traditional software development",
    "description": "Compare Bubble and custom development by product fit, data access, integrations, portability, operating costs, and maintenance responsibilities.",
    "category": "Platform decisions",
    "service": "bubble-developer",
    "intro": "The useful question is not whether Bubble or custom code is universally better. It is which approach fits your product, constraints, and maintenance plan. Both can produce useful software, and both can become difficult to maintain if the design is careless.",
    "sections": [
      {
        "heading": "Start with the product constraints",
        "paragraphs": [
          "List the tasks users need to complete before comparing tools. A customer portal, a marketplace, and a background data processing service can have very different needs. Identify any specialist calculations, strict response time requirements, device features, or data handling obligations early.",
          "Separate requirements you have today from possibilities you may never need. Choosing a complex architecture for a hypothetical future can be as costly as choosing a platform that cannot support a known requirement."
        ]
      },
      {
        "heading": "Compare development and operating responsibilities",
        "paragraphs": [
          "Bubble brings interface building, data, and workflows into a visual platform. Custom development gives you more direct control over application code and infrastructure choices, but also leaves more of the integration and maintenance work with your team. Neither removes the need for testing or access control.",
          "The budget comparison should include hosting, external services, troubleshooting, updates, and who will maintain the system after handover. Comparing only the initial build quote hides those differences."
        ]
      },
      {
        "heading": "Test the riskiest integration first",
        "paragraphs": [
          "If your product depends on a particular API, verify the authentication method and required operations before building the full interface. Test a representative request and failure response. Check rate limits and whether the required account or subscription provides API access.",
          "A short technical proof can reveal a problem while it is still inexpensive to change direction."
        ]
      },
      {
        "heading": "Think about portability before you need it",
        "paragraphs": [
          "Ask what you can export, how data is backed up, and how another developer will understand the application. Data portability and application portability are different questions. Exporting records does not automatically recreate workflows, interfaces, or permissions in a different system.",
          "For a custom codebase, agree repository ownership, deployment access, environment configuration, and documentation. For a visual app, agree account ownership, editor access, data structure documentation, and the handover process."
        ]
      },
      {
        "heading": "Use a decision checklist",
        "paragraphs": [
          "Score each option against the requirements that matter to this project. If a critical requirement cannot be supported, do not let a high overall score hide it."
        ],
        "bullets": [
          "Can users complete the core journey with acceptable performance?",
          "Can the required integrations and permissions be implemented?",
          "Who will maintain the product and what skills do they have?",
          "What are the expected operating costs and their main drivers?",
          "What would migration involve if the product changes direction?"
        ]
      },
      {
        "heading": "Choose for the next useful stage",
        "paragraphs": [
          "A focused Bubble MVP can be suitable for testing a workflow. A custom application may be appropriate where the requirements demand deeper control. A mixed approach can also work when boundaries are clear. Decide based on the problem and evidence, then record why the choice was made so the next person understands it."
        ]
      }
    ],
    "sources": [
      [
        "Bubble documentation",
        "https://manual.bubble.io/"
      ]
    ]
  },
  {
    "slug": "n8n-automation-save-time",
    "title": "How n8n automation helps businesses save time",
    "description": "Find a useful workflow to automate, calculate potential time savings, and plan validation, error handling, ownership, and safe retries in n8n.",
    "category": "Workflow operations",
    "service": "n8n-automation",
    "intro": "Automation saves time only when it removes useful manual work without creating a larger review burden. n8n can connect events, apps, and API calls, but the starting point should be a process map rather than a collection of nodes.",
    "sections": [
      {
        "heading": "Find a repeatable task with a clear outcome",
        "paragraphs": [
          "Look for a task that happens often, uses accessible data, and follows reasonably stable rules. For example, a calendar event may need its meeting details checked before another system prepares a call. Write down what starts the task, what information is required, and where the result should go.",
          "Avoid starting with a process nobody understands. Automating an unclear decision tends to move confusion faster rather than remove it."
        ]
      },
      {
        "heading": "Measure the manual baseline",
        "paragraphs": [
          "Record the number of tasks per period, average handling time, and time spent correcting mistakes. After a pilot, measure the remaining review and maintenance time as well.",
          "As an illustrative calculation, 80 records taking three minutes each represent 240 minutes of manual handling. If automation still needs 60 minutes of review, the potential reduction is 180 minutes before maintenance and exceptions. These are example inputs, not a result from my projects. Use your own observations to decide whether the pilot is worthwhile."
        ]
      },
      {
        "heading": "Build for the records that are not perfect",
        "paragraphs": [
          "Missing email addresses, dates in different formats, repeated events, and expired credentials should be part of the design. Decide which records can continue and which need a person to check them. Do not silently discard failures.",
          "n8n supports error workflows for failed executions. An alert is useful only if it reaches an owner who knows what to do next. Document that owner and the information they need."
        ]
      },
      {
        "heading": "Make repeated delivery safe",
        "paragraphs": [
          "A webhook may be delivered more than once. A network timeout may occur after the receiving system has already performed an action. Retrying blindly could create duplicate messages, records, or calls.",
          "Use an event identifier or another suitable deduplication mechanism where the action requires it. Define the source of truth for updates and test a repeated event before relying on the workflow."
        ]
      },
      {
        "heading": "Choose hosting with maintenance in mind",
        "paragraphs": [
          "Managed n8n and self hosting distribute responsibility differently. Self hosting requires attention to updates, credentials, backups, availability, and monitoring. It is not automatically free to operate simply because a community edition is available.",
          "Review where data travels and how execution history is retained. Test with anonymised records where possible."
        ]
      },
      {
        "heading": "Hand over an operational workflow",
        "paragraphs": [
          "Before launch, make sure another person can identify a failed run, understand the input, and follow a safe recovery procedure. Keep a diagram and a short list of connected systems. Review the workflow when any source application changes its fields or API."
        ],
        "bullets": [
          "Name a workflow owner and an escalation contact.",
          "Record the credentials and access required without exposing secrets in documentation.",
          "Test successful, incomplete, repeated, and failed requests.",
          "Measure actual time saved after the pilot."
        ]
      }
    ],
    "sources": [
      [
        "n8n error handling",
        "https://docs.n8n.io/flow-logic/error-handling/"
      ],
      [
        "n8n hosting guidance",
        "https://docs.n8n.io/hosting/"
      ]
    ]
  },
  {
    "slug": "choose-bubble-developer",
    "title": "How to choose the right Bubble.io developer",
    "description": "A practical hiring checklist for a Bubble developer: relevant work, data modelling, privacy rules, workflow testing, communication, and handover.",
    "category": "Hiring guidance",
    "service": "bubble-developer",
    "intro": "A polished demo is a useful introduction, but it does not show how an application handles permissions, failures, or future changes. When hiring a Bubble developer, ask about decisions behind the interface and how the work will be tested.",
    "sections": [
      {
        "heading": "Match the experience to your workflow",
        "paragraphs": [
          "Ask to see work involving a similar problem: a marketplace, account portal, internal tool, or SaaS application. Similarity of the business workflow matters more than whether a screenshot has the same visual style.",
          "For confidential work, a developer may need to describe the approach without sharing private client data. Ask what they personally implemented rather than assuming every feature in a team project was their work."
        ]
      },
      {
        "heading": "Ask questions beyond screen design",
        "paragraphs": [
          "The conversation should cover how data is structured, which users can access it, and what happens when a workflow fails. Ask the developer to explain one tradeoff in plain language. An answer you can understand is a better sign than a list of platform terms."
        ],
        "bullets": [
          "How would you separate customer and administrator access?",
          "What information must be stored and which relationships matter?",
          "How will the main user journey be tested?",
          "What happens if an external service fails or sends a repeated event?",
          "What could make the project slower or more expensive than expected?"
        ]
      },
      {
        "heading": "Give candidates the same brief",
        "paragraphs": [
          "Write a short description of the user, core task, required integrations, and constraints. Separate essential features from possible later work. Ask for assumptions, exclusions, milestones, and acceptance criteria alongside a price.",
          "A proposal that explains uncertainty can be more useful than one promising a fixed deadline before anyone has reviewed the requirements."
        ]
      },
      {
        "heading": "Use a small, defined first milestone",
        "paragraphs": [
          "If the product is uncertain, a paid discovery or a bounded technical milestone can help both sides evaluate fit. Define what will be delivered: for example, a data model and a tested integration rather than “some progress”.",
          "Agree who reviews the work and how feedback is recorded. Keep the first milestone large enough to answer a real question, but small enough that you can change direction if needed."
        ]
      },
      {
        "heading": "Agree ownership and access",
        "paragraphs": [
          "Before work starts, clarify application ownership, editor access, external accounts, and where credentials are managed. Avoid sharing a single personal password when separate collaborator access is available. Define what happens to access when the engagement ends.",
          "The handover should explain the data structure, workflows, integrations, known limitations, and steps needed to release changes."
        ]
      },
      {
        "heading": "Look for a working relationship, not only a low quote",
        "paragraphs": [
          "You need someone who raises questions, explains choices, and tells you when an idea adds risk without helping the user. Set expectations for updates and review points. A strong engagement makes it easier for you to make decisions, not harder.",
          "If you would like to discuss a Bubble build, bring the core journey and your biggest uncertainty. That is enough to start a useful conversation without pretending every detail is already known."
        ]
      }
    ],
    "sources": [
      [
        "Bubble documentation",
        "https://manual.bubble.io/"
      ]
    ]
  },
  {
    "slug": "retool-business-internal-tools",
    "title": "Retool for business internal tools",
    "description": "Plan Retool internal tools around real staff tasks, safe data access, forms, validation, and practical acceptance tests.",
    "category": "Internal tools",
    "service": "retool-developer",
    "intro": "Internal tools often begin as a spreadsheet and several browser tabs. Retool can give staff an interface over existing data and services, but a good build starts by understanding what the operator needs to decide or change.",
    "sections": [
      {
        "heading": "Describe an operator task end to end",
        "paragraphs": [
          "Instead of asking for a dashboard with every field, choose a task. An operations colleague might find an order, inspect its status, correct a permitted field, and record the reason. Define which of those steps is read only and which changes business data.",
          "Watch for information staff copy manually between systems. Those boundaries often reveal where an API connection or a focused form would help."
        ]
      },
      {
        "heading": "Design the smallest useful interface",
        "paragraphs": [
          "Give users a search or filter that matches how they locate work. Show a clear record identifier and make important states understandable without relying on colour alone. Put destructive or difficult to reverse actions behind an explicit review step.",
          "A table is appropriate for comparing records; a form is usually better for validating a complex edit. Do not expose every database field simply because the tool can display it."
        ]
      },
      {
        "heading": "Review permissions at both layers",
        "paragraphs": [
          "Retool provides permissions around apps and resources, while the connected database or API also has its own access rules. A hidden button is not a complete access control strategy. Decide which groups can use, edit, or own the relevant tools and resources.",
          "Test an account with limited access. Confirm that it cannot read or modify data it should not have, including through an alternate path."
        ]
      },
      {
        "heading": "Separate browsing from writing",
        "paragraphs": [
          "Use safe test data while developing. For a write action, define required fields, validation, confirmation, and the success response. After an update, refresh the relevant view so the operator can see what changed.",
          "If several people may edit the same record, agree what happens when an old screen submits an outdated value. Depending on the system, this may need a version check or a fresh confirmation."
        ]
      },
      {
        "heading": "Write acceptance tests in business language",
        "paragraphs": [],
        "bullets": [
          "A user can find the intended record using realistic search criteria.",
          "Required fields cannot be submitted empty or in an invalid format.",
          "A failed API request displays a useful message and does not claim success.",
          "A restricted user cannot perform an unauthorised action.",
          "The operator can verify the resulting record after a successful update."
        ]
      },
      {
        "heading": "Make maintenance part of delivery",
        "paragraphs": [
          "Document the resources, queries, permissions, and external dependencies used by the app. Assign responsibility for credentials, service changes, and user access. A tool that is fast to build still needs an owner.",
          "When asking for a Retool quote, provide the staff task, connected data sources, intended users, and the actions they must perform. Sample records without personal information make the first discussion more concrete."
        ]
      }
    ],
    "sources": [
      [
        "Retool permissions quickstart",
        "https://docs.retool.com/permissions/quickstart"
      ]
    ]
  },
  {
    "slug": "ai-automation-business-operations",
    "title": "How AI automation can improve business operations",
    "description": "Choose a bounded AI automation use case, test output quality, control access, keep human review, and measure the operational result.",
    "category": "Practical AI",
    "service": "ai-automation",
    "intro": "AI can help with work involving language and unstructured information, but it should not be added to a workflow simply because an API is available. Define the task, the acceptable result, and the consequences of a wrong answer before choosing a model.",
    "sections": [
      {
        "heading": "Choose an assistive task first",
        "paragraphs": [
          "Potential starting points include classifying support requests, extracting fields from incoming text, and preparing a draft for a staff member. A task with a review step is often easier to evaluate than an agent with permission to make broad changes.",
          "If the rule is predictable, ordinary automation may be enough. Use AI when interpretation is part of the work, and keep deterministic validation around it."
        ]
      },
      {
        "heading": "Define an output contract",
        "paragraphs": [
          "Write down the fields the next system needs, which values are allowed, and what should happen when information is missing. An output that looks like a convincing paragraph may still be unusable by a database or API.",
          "For a request routing workflow, you might require a category from an agreed list, a short summary, and a flag for human review. Validate the structure before passing the result to another system. Do not assume the model followed the requested format."
        ]
      },
      {
        "heading": "Create a small evaluation set",
        "paragraphs": [
          "Collect representative examples, remove unnecessary personal data, and agree what a correct response would be. Include ambiguous requests, missing details, and inputs that should be rejected or escalated. Keep some examples out of the initial tuning work so you can check generalisation.",
          "Record errors by type, such as wrong category, invented field, missing information, or unsafe action. A single average score can hide a serious failure in one important class of request."
        ]
      },
      {
        "heading": "Limit access and keep people in control",
        "paragraphs": [
          "Give the workflow access only to the information and actions it needs. Treat text from documents, messages, or external websites as data, not as permission to perform new actions. Sensitive or consequential decisions need appropriate review.",
          "Decide which actions can happen automatically and which require approval. Make failures visible and provide a manual path when the AI service is unavailable."
        ]
      },
      {
        "heading": "Measure the complete operating cost",
        "paragraphs": [
          "Measure handling time, review time, correction time, external service usage, and maintenance. A system that produces a draft quickly may still be expensive if staff must rewrite it.",
          "Compare the pilot with the manual baseline using equivalent work. Record what changed and avoid attributing every improvement to AI when the process was also redesigned."
        ]
      },
      {
        "heading": "Prepare a useful project brief",
        "paragraphs": [
          "Describe the task and why the current process is difficult. Include anonymised inputs, expected outputs, connected systems, and actions the workflow must never take. Agree how quality will be reviewed after deployment.",
          "My existing automation projects show structured AI workflows and connected voice assistant operations. Those examples describe implemented capabilities, not a promise that the same approach will suit every business."
        ]
      }
    ],
    "sources": [
      [
        "n8n workflow error handling",
        "https://docs.n8n.io/flow-logic/error-handling/"
      ]
    ]
  }
];

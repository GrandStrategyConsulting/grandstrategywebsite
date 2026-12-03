export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqCategory = {
  id: string;
  label: string;
  intro: string;
  items: FaqItem[];
};

export const faqCategories: FaqCategory[] = [
  {
    id: 'getting-started',
    label: 'Getting started',
    intro: 'How Grand Strategy helps, who the work is for and what to expect before an engagement begins.',
    items: [
      {
        question: 'What does Grand Strategy Consulting help organizations do?',
        answer: 'Grand Strategy Consulting helps organizations assess AI readiness, build role-specific AI capability, strengthen emotional intelligence, redesign workflows and sustain responsible adoption. The objective is not simply to increase AI use. It is to improve performance while keeping human judgment, trust and care in the lead.',
      },
      {
        question: 'Who do you work with?',
        answer: 'We work with leaders responsible for people, learning, technology, operations and transformation across corporate, government, education, healthcare, creative, nonprofit and mission-led environments. Engagements can support a focused team, a leadership cohort or a wider workforce.',
      },
      {
        question: 'Is your approach tied to Microsoft or one AI platform?',
        answer: 'No. Our workforce-readiness and AI-skills approach is tool-agnostic and focuses on transferable skills such as briefing, judgment, verification, responsible use and workflow design. Microsoft Copilot-specific training is available when Copilot is the tool your organization has chosen.',
      },
      {
        question: 'How do we know which service to start with?',
        answer: 'Start with the business or workforce problem, not a product name. In a discovery conversation we clarify what is getting stuck, where human judgment matters and what evidence leaders need. The right next step may be a readiness assessment, skills workshop, workflow redesign, leadership assessment, Learning Circle or broader transformation roadmap.',
      },
      {
        question: 'What happens during a discovery call?',
        answer: 'The discovery call is a focused, no-pressure conversation about your current challenge, the people affected, the tools already available and the outcome you need. You should leave with a clearer view of where AI belongs, where it does not and what kind of support would be proportionate.',
      },
      {
        question: 'Can services be delivered remotely or on site?',
        answer: 'Remote and on-site delivery options are available depending on the offer and participant group. Delivery format, scheduling, facilitation capacity and any localization requirements are confirmed during scoping. Travel is quoted separately for on-site Microsoft Copilot course delivery.',
      },
    ],
  },
  {
    id: 'ai-readiness',
    label: 'AI readiness and transformation',
    intro: 'Questions about workforce confidence, responsible adoption and the 90-day AI Fluency Pilot.',
    items: [
      {
        question: 'What is AI readiness?',
        answer: 'AI readiness is the ability of an organization and its people to use AI confidently, responsibly and consistently in real work. It includes skills, judgment, leadership, culture, governance, workflows and the support needed to turn access to AI tools into useful performance.',
      },
      {
        question: 'Why is access to AI not the same as readiness?',
        answer: 'A license gives someone access to a tool. Readiness means they can identify an appropriate use, provide useful context, evaluate the result, protect sensitive information and know when human judgment must remain in control. Without those conditions, organizations often see scattered experimentation, inconsistent quality and unclear value.',
      },
      {
        question: 'Why not begin with another general AI demonstration?',
        answer: 'A demonstration can create awareness, but it rarely changes workplace behavior on its own. People need role-relevant practice, shared standards, permission to learn, feedback and time to apply new skills to genuine work. The readiness approach connects learning to those surrounding conditions.',
      },
      {
        question: 'What is included in the 90-Day AI Fluency Pilot?',
        answer: 'The fixed-scope pilot includes 50 copies of Stop Wasting Time With AI, one 90-minute interactive workplace workshop, two facilitated cohort-based practice groups for up to 12 participants, a pre-pilot pulse, post-pilot fluency checks and a readiness report with an adoption roadmap.',
      },
      {
        question: 'What does the 90-Day AI Fluency Pilot cost?',
        answer: 'The published fixed-scope investment is $9,997 USD. Multiple cohorts, manager enablement, train-the-trainer support and larger adoption programs are scoped separately.',
      },
      {
        question: 'Do participants need previous AI experience?',
        answer: 'No advanced technical experience is assumed. Examples and exercises are adapted to participants’ starting points, approved tools, internal policies and relevant work scenarios.',
      },
      {
        question: 'How is progress measured?',
        answer: 'The pilot uses a pre-pilot pulse, post-pilot fluency checks, evidence from facilitated practice and a readiness report with recommended next steps. Larger programs can add adoption, application, workflow and organizational-impact measures appropriate to the engagement.',
      },
    ],
  },
  {
    id: 'workflow-solutions',
    label: 'AI workflow solutions',
    intro: 'How human-led workflow redesign decides what AI should support and what people must continue to lead.',
    items: [
      {
        question: 'What is an AI workflow solution?',
        answer: 'An AI workflow solution is a practical redesign of how work moves from input to decision and outcome. It identifies repetitive or inconsistent work that AI can support, the context and instructions the system needs, and the review points where people remain accountable.',
      },
      {
        question: 'What does human-led workflow redesign mean?',
        answer: 'It means the workflow begins with the work and the people responsible for it rather than with a tool. Judgment, context, trust, care, creativity and strategic decisions stay with people. AI is configured around those boundaries to reduce avoidable effort and improve consistency.',
      },
      {
        question: 'What is Emotional Maths® mapping?',
        answer: 'Emotional Maths® mapping is used to identify where emotional information, human judgment, trust and context affect a process. That makes it easier to distinguish work AI may safely support from work that needs a person to interpret, decide, communicate or take responsibility.',
      },
      {
        question: 'What does the workflow-solutions process involve?',
        answer: 'The process has four stages: a discovery call to clarify the problem, Emotional Maths® mapping to identify human-value work, build and configuration of the useful AI-supported workflow, and a walkthrough with guidance and responsible-use support.',
      },
      {
        question: 'How are workflow projects priced?',
        answer: 'Workflow projects are scoped after discovery because the number of processes, source materials, integrations, risk considerations and support requirements vary. The discovery call is used to define the most useful starting point before a proposal is prepared.',
      },
    ],
  },
  {
    id: 'copilot-training',
    label: 'Microsoft Copilot training',
    intro: 'Course selection, private-cohort pricing, checkout and organizational Copilot programs.',
    items: [
      {
        question: 'What Microsoft Copilot courses can we purchase?',
        answer: 'The portfolio includes Prompt Smarter: The 4S Approach™ ($2,500), Copilot Power User ($4,000), AI-Ready Workspace™ ($4,500), From Prompts to Workflows™ ($6,500), Build Your First Copilot Agent™ ($7,500) and Leading the AI-Powered Organization™ ($5,000). Prices are in USD and cover one private cohort at the published participant limit.',
      },
      {
        question: 'Can I purchase more than one course in a single checkout?',
        answer: 'No. The course selector is intentionally limited to one course at a time because each published Stripe payment link corresponds to one course and its listed base price. Organizations considering several courses should book a discovery call to discuss the most coherent pathway.',
      },
      {
        question: 'Are the Copilot courses sold as individual seats?',
        answer: 'The published courses are private cohort experiences for organizations, not individual-seat public classes. Participant limits vary by course, from up to 15 leaders to up to 30 participants.',
      },
      {
        question: 'How long are the Copilot courses?',
        answer: 'Course length depends on the capability: 90 minutes for Prompt Smarter, two hours for Leading the AI-Powered Organization, three hours for Copilot Power User and AI-Ready Workspace, and a half day or full day for the workflow and agent-building courses.',
      },
      {
        question: 'Are travel, customization and Microsoft licenses included?',
        answer: 'No. The listed checkout price covers the published private-cohort course. Travel is quoted separately for on-site delivery. Customization and Microsoft licensing are not included unless they are explicitly added to an agreed scope.',
      },
      {
        question: 'Can a Copilot course be customized for our organization?',
        answer: 'Yes. Relevant examples, work scenarios, policies and capability priorities can be discussed before delivery. Material customization beyond the published course scope is confirmed and priced separately.',
      },
      {
        question: 'What is the difference between a course and an organizational Copilot program?',
        answer: 'A course builds a defined capability for one cohort. Organizational programs combine readiness, multiple learning experiences, role-based use cases, champions, workflow redesign, governance and an adoption roadmap. Published program guides range from a $12,500 QuickStart to larger workforce and enterprise engagements.',
      },
      {
        question: 'What is an AI Workflow Discovery Day?',
        answer: 'The Discovery Day brings leaders and employees together around real work to identify and prioritize AI opportunities. The published investment guide is $10,000–$15,000 and the resulting AI Opportunity Map includes ten prioritized opportunities, three immediate wins, potential agent candidates, capability gaps and a recommended 90-day action plan.',
      },
    ],
  },
  {
    id: 'msceit',
    label: 'MSCEIT® 2 emotional intelligence',
    intro: 'Assessment, practitioner certification, course structure and professional-development credits.',
    items: [
      {
        question: 'What is the MSCEIT® 2?',
        answer: 'The MSCEIT® 2 is a scientifically validated, ability-based measure of emotional intelligence. It uses interactive tasks to assess how people perceive, connect, understand and manage emotions rather than asking them to rate their own emotional intelligence.',
      },
      {
        question: 'How is an ability assessment different from a self-report questionnaire?',
        answer: 'A self-report questionnaire measures how someone sees themselves. An ability assessment asks the person to work through emotion-related tasks. This provides a different kind of evidence for feedback, development, recruitment and research settings.',
      },
      {
        question: 'What is included in MSCEIT® 2 practitioner certification?',
        answer: 'Participants complete the MSCEIT® 2 assessment, ten e-learning modules, an individual 60-minute report-feedback session, two live interactive training days and a post-course exam. Successful participants receive resources, ongoing support and access to the MHS testing portal.',
      },
      {
        question: 'How long does certification take?',
        answer: 'The live course is delivered over two days, four hours each day, with independent learning and assessment work completed around those sessions. Public online sessions are scheduled for the last Tuesday and Thursday of each month, leaving a day between sessions for integration and practice.',
      },
      {
        question: 'What does MSCEIT® 2 certification cost?',
        answer: 'The published price for the 2026 certification cohort is $2,995 USD per participant.',
      },
      {
        question: 'Which professional-development credits are available?',
        answer: 'The published credential awards are 11 SHRM professional-development credits, 11 ATD recertification points, 11 APA continuing-education credits and 7 ICF Core Competency plus 4 Resource Development hours.',
      },
      {
        question: 'Can you deliver a private MSCEIT® 2 certification course?',
        answer: 'Yes. Private company-based courses can be scheduled for groups of four or more participants, online or at the organization’s site. Timing and delivery arrangements are agreed during registration and scoping.',
      },
    ],
  },
  {
    id: 'working-together',
    label: 'Working together and contracting',
    intro: 'Practical information for buyers, partners and organizations preparing to engage Grand Strategy.',
    items: [
      {
        question: 'Where can I find Grand Strategy Consulting’s federal capability statement?',
        answer: 'The Federal Capability Statement page provides a full on-page preview and a downloadable one-page PDF covering core capabilities, delivery experience, key personnel and federal company data.',
      },
      {
        question: 'Can we begin with a small engagement and expand later?',
        answer: 'Yes. Many offers are designed as focused starting points. Evidence from a pilot, workshop, assessment or workflow project can then inform manager enablement, additional cohorts, internal champions or wider organizational delivery.',
      },
      {
        question: 'How do I ask a question that is not answered here?',
        answer: 'Email hello@grandstrategy.llc or book a discovery call. Include the workforce challenge, approximate participant group, tools already in use and any timing requirements so the conversation can focus on the most relevant next step.',
      },
    ],
  },
];

export const allFaqItems = faqCategories.flatMap((category) => category.items);

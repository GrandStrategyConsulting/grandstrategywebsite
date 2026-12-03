/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from 'next';
import { allFaqItems, faqCategories } from './faq-data';
import styles from './page.module.css';

const calendarUrl = 'https://calendar.app.google/p8DynbYQdBA4Kxs56';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Grand Strategy Consulting',
  description: 'Answers about AI readiness, workflow solutions, Microsoft Copilot training, MSCEIT 2 certification, delivery, pricing and working with Grand Strategy Consulting.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'Grand Strategy Consulting FAQs',
    description: 'Clear answers about AI readiness, human-led workflow redesign, Copilot training and MSCEIT 2 certification.',
    url: '/faq',
    type: 'website',
    images: [{ url: '/social/frequently-asked-questions.png', width: 1200, height: 630, alt: 'Grand Strategy Consulting frequently asked questions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Grand Strategy Consulting FAQs',
    description: 'Answers about AI readiness, Copilot training, workflow solutions and emotional intelligence.',
    images: ['/social/frequently-asked-questions.png'],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': 'https://www.grandstrategy.llc/faq#faq',
      mainEntity: allFaqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.grandstrategy.llc/' },
        { '@type': 'ListItem', position: 2, name: 'Frequently Asked Questions', item: 'https://www.grandstrategy.llc/faq' },
      ],
    },
  ],
};

function BrandMark() {
  return <span className={styles.brandMark} aria-hidden="true"><img src="/grand-strategy-mark-white.png" alt="" /></span>;
}

export default function FaqPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <header className={styles.header}>
        <a className={styles.brand} href="/" aria-label="Grand Strategy home"><BrandMark /><span>Grand Strategy</span></a>
        <nav aria-label="FAQ page navigation">
          <a href="/ai-readiness">AI readiness</a>
          <a href="/ai-workflow-solutions">Workflow solutions</a>
          <a href="/copilot-training">Copilot training</a>
          <a href="/capabilitystatement">Capability statement</a>
        </nav>
        <a className={styles.headerCta} href={calendarUrl} target="_blank" rel="noreferrer">Book a discovery call</a>
      </header>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Frequently asked questions</p>
          <h1>Clear answers before you decide what comes next.</h1>
          <p className={styles.lead}>Use this page to compare AI readiness, workflow redesign, Microsoft Copilot training and MSCEIT® 2 support—or go directly to the question your team is asking.</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#questions">Browse the questions</a>
            <a className={styles.secondaryButton} href={calendarUrl} target="_blank" rel="noreferrer">Discuss your situation</a>
          </div>
        </div>
        <aside className={styles.startCard} aria-labelledby="start-card-title">
          <p className={styles.cardLabel}>Not sure where to start?</p>
          <h2 id="start-card-title">Bring one workforce challenge.</h2>
          <p>We will help you decide whether the right next step is a readiness assessment, leadership assessment, skills workshop, workflow project, Learning Circle or broader roadmap.</p>
          <a href={calendarUrl} target="_blank" rel="noreferrer">Book a focused discovery call</a>
        </aside>
      </section>

      <nav className={styles.categoryNav} aria-label="FAQ categories">
        {faqCategories.map((category) => <a key={category.id} href={`#${category.id}`}>{category.label}</a>)}
      </nav>

      <section className={styles.questions} id="questions" aria-label="Frequently asked questions">
        {faqCategories.map((category) => (
          <section className={styles.category} id={category.id} key={category.id} aria-labelledby={`${category.id}-title`}>
            <div className={styles.categoryIntro}>
              <p className={styles.sectionLabel}>Answers by topic</p>
              <h2 id={`${category.id}-title`}>{category.label}</h2>
              <p>{category.intro}</p>
            </div>
            <div className={styles.faqList}>
              {category.items.map((item, index) => (
                <details key={item.question} open={index === 0}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <div><p>{item.answer}</p></div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </section>

      <section className={styles.related} aria-labelledby="related-title">
        <div>
          <p className={styles.sectionLabel}>Explore the offers</p>
          <h2 id="related-title">Go from an answer to the right next step.</h2>
        </div>
        <div className={styles.relatedGrid}>
          <a href="/ai-readiness"><span>AI readiness</span><strong>Assess confidence, judgment and adoption conditions.</strong></a>
          <a href="/ai-workflow-solutions"><span>Workflow solutions</span><strong>Redesign work with people in control.</strong></a>
          <a href="/copilot-training"><span>Copilot training</span><strong>Choose a private course or organizational program.</strong></a>
          <a href="/emotional-intelligence/p/emotional-intelligence-msceit-assessment-coaching-session-e9g35"><span>MSCEIT® 2</span><strong>Build evidence-based emotional intelligence capability.</strong></a>
        </div>
      </section>

      <section className={styles.finalCta}>
        <p className={styles.eyebrow}>Still deciding?</p>
        <h2>You do not need to diagnose the solution before the conversation.</h2>
        <p>Tell us what is changing, where the work is getting stuck and what leadership needs to know. We will help you identify a proportionate next step.</p>
        <div>
          <a className={styles.primaryButton} href={calendarUrl} target="_blank" rel="noreferrer">Book a discovery call</a>
          <a className={styles.secondaryButton} href="mailto:hello@grandstrategy.llc">Email hello@grandstrategy.llc</a>
        </div>
      </section>

      <footer className={styles.footer}>
        <a className={styles.brand} href="/"><BrandMark /><span>Grand Strategy</span></a>
        <p>Human-centered transformation for the AI era.</p>
        <div><a href="/">Home</a><a href="/faq" aria-current="page">FAQs</a><a href="/capabilitystatement">Capability statement</a><a href="mailto:hello@grandstrategy.llc">Contact</a></div>
        <p>© {new Date().getFullYear()} Grand Strategy Consulting LLC</p>
      </footer>
    </main>
  );
}

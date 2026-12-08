/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
import type { Metadata } from 'next';
import styles from './page.module.css';

const resourceUrl = '/orchestra-inclusion-index-additional-support.pdf';
const conversationUrl = 'mailto:mela@grandstrategy.llc?subject=Orchestra%20workforce%20and%20culture%20support';

const navItems = [
  ['AI Readiness', '/ai-readiness'],
  ['AI Skills Workshops', '/#skills'],
  ['Emotional Intelligence', '/#emotional-intelligence'],
  ['Change & Transformation', '/#transformation'],
  ['Orchestra Strategy', '/orchestra-workforce-culture'],
  ['Results', '/#results'],
  ['About', '/#about'],
  ['FAQs', '/faq'],
];

const pressures = [
  {
    title: 'People are telling you something, but the signal is scattered.',
    text: 'Comments, departures, difficult meetings and inconsistent experiences may point in different directions. Leaders need a reliable way to see the pattern before choosing a response.',
  },
  {
    title: 'Trust and performance problems are becoming operational problems.',
    text: 'Burnout, low trust, unresolved conflict and unclear accountability can consume leadership attention, disrupt collaboration and make it harder to retain the people an orchestra depends on.',
  },
  {
    title: 'The organization has data, but not yet a shared diagnosis.',
    text: 'A survey or set of recommendations is only useful when leaders understand what matters most, why it matters and which decisions the evidence should shape.',
  },
  {
    title: 'The need for change is clear, but capacity is limited.',
    text: 'The right response must fit the orchestra’s budget, staffing model, labor environment and readiness—not assume every institution needs the same intervention.',
  },
];

const valueChain = [
  ['Listen', 'Bring together staff and musician perspectives without flattening meaningful differences.'],
  ['Diagnose', 'Identify the cultural and organizational conditions behind the most visible symptoms.'],
  ['Decide', 'Connect evidence to the leadership choices that matter now.'],
  ['Act', 'Turn priorities into owned actions, clearer expectations and stronger leadership practice.'],
  ['Sustain', 'Support the people side of change so new behaviors can hold beyond a single engagement.'],
];

const benefits = [
  ['Clarity', 'Know what your people are asking for most and where leadership attention will have the greatest value.'],
  ['Focus', 'Use evidence to choose a proportionate response instead of trying to fix everything at once.'],
  ['Alignment', 'Give executives, artistic leaders, boards, staff and musicians a more useful basis for discussion and action.'],
  ['Accountability', 'Translate findings into priorities, owners and next steps people can understand.'],
  ['Confidence', 'Make culture and workforce decisions with a clearer view of differences across roles and groups.'],
  ['Continuity', 'Build leadership practices and change support that extend beyond the survey or report.'],
];

const contexts = [
  {
    group: 'Groups 1–2',
    title: 'Coordinate across complexity',
    text: 'Support can focus on synthesizing multiple sources of evidence, understanding differences across a larger workforce and aligning leadership around a coherent response.',
  },
  {
    group: 'Groups 3–6',
    title: 'Focus limited capacity',
    text: 'Support can help a regional or mid-sized orchestra identify the few priorities that deserve investment and turn findings into a practical sequence of action.',
  },
  {
    group: 'Groups 7–8',
    title: 'Keep the work proportionate',
    text: 'Support can be scaled for lean, part-time or volunteer-led structures so leaders receive useful direction without importing a large-institution model.',
  },
];

export const metadata: Metadata = {
  title: 'Orchestra Workforce and Culture Strategy | Grand Strategy Consulting',
  description: 'Help orchestra leaders turn workforce and culture evidence into focused decisions, healthier working relationships and practical action across Groups 1–8.',
  alternates: { canonical: 'https://www.grandstrategy.llc/orchestra-workforce-culture' },
  openGraph: {
    title: 'Stronger Orchestras Start With a Clearer View of Their People',
    description: 'Workforce and culture strategy for orchestra leaders who need to understand what is happening, decide what matters and move from findings to focused action.',
    url: 'https://www.grandstrategy.llc/orchestra-workforce-culture',
    type: 'website',
    images: [{ url: '/orchestra-rehearsal-culture.webp', width: 1536, height: 1024, alt: 'Professional orchestra musicians collaborating during rehearsal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orchestra Workforce and Culture Strategy | Grand Strategy Consulting',
    description: 'Turn workforce and culture evidence into focused decisions and practical action.',
    images: ['/orchestra-rehearsal-culture.webp'],
  },
};

const pageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://www.grandstrategy.llc/orchestra-workforce-culture#service',
      name: 'Orchestra Workforce and Culture Strategy',
      description: 'Research, diagnosis, strategy, leadership development and organizational change support for orchestras across Groups 1–8.',
      provider: { '@id': 'https://www.grandstrategy.llc/#organization' },
      areaServed: 'United States',
      audience: {
        '@type': 'Audience',
        audienceType: 'Orchestra and performing-arts leaders',
      },
    },
    {
      '@type': 'DigitalDocument',
      '@id': 'https://www.grandstrategy.llc/orchestra-workforce-culture#resource',
      name: 'Additional support after your Inclusion Index survey',
      description: 'One-page service menu with options, fees and timing for orchestras participating in the Inclusion Index Survey.',
      encoding: {
        '@type': 'MediaObject',
        contentUrl: 'https://www.grandstrategy.llc/orchestra-inclusion-index-additional-support.pdf',
        encodingFormat: 'application/pdf',
      },
      publisher: { '@id': 'https://www.grandstrategy.llc/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.grandstrategy.llc/' },
        { '@type': 'ListItem', position: 2, name: 'Orchestra Workforce and Culture Strategy', item: 'https://www.grandstrategy.llc/orchestra-workforce-culture' },
      ],
    },
  ],
};

function Brand() {
  return <span className="brand-mark" aria-hidden="true"><img src="/grand-strategy-mark-white.png" width={48} height={48} alt="" /></span>;
}

function Navigation() {
  const links = navItems.map(([label, href]) => {
    const isCurrent = href === '/orchestra-workforce-culture';
    return <a key={href} href={href} className={isCurrent ? styles.activeNav : undefined} aria-current={isCurrent ? 'page' : undefined}>{label}</a>;
  });

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Grand Strategy home"><Brand /><span>Grand Strategy</span></a>
      <nav aria-label="Primary navigation">{links}</nav>
      <a className="nav-cta" href={conversationUrl}>Discuss your priorities</a>
      <details className="mobile-menu">
        <summary aria-label="Open navigation"><span /><span /><span /></summary>
        <div>{links}<a href={conversationUrl}>Discuss your priorities</a></div>
      </details>
    </header>
  );
}

export default function OrchestraWorkforceCulturePage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <Navigation />

      <section className={styles.hero} aria-labelledby="orchestra-page-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Workforce and culture strategy for orchestras</p>
          <h1 id="orchestra-page-title">See what is shaping your orchestra. <span>Decide what to do next.</span></h1>
          <p className={styles.heroIntro}>Grand Strategy Consulting helps orchestra leaders turn workforce and culture evidence into a clear diagnosis, focused decisions and practical action—so people can do their best work in a healthier, more resilient organization.</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryAction} href={conversationUrl}>Discuss the decision you’re facing</a>
            <a className={styles.secondaryAction} href={resourceUrl} download>Download post-survey support</a>
          </div>
          <p className={styles.heroNote}>For executive, artistic, people, operations and board leaders across orchestra Groups 1–8.</p>
        </div>

        <figure className={styles.heroVisual}>
          <img src="/orchestra-rehearsal-culture.webp" width={1536} height={1024} alt="A diverse professional orchestra collaborating with its conductor during rehearsal" />
          <figcaption>
            <span>Listen closely</span>
            <strong>Turn what people experience into what leadership can act on.</strong>
          </figcaption>
        </figure>
      </section>

      <section className={styles.recognition} aria-labelledby="recognition-title">
        <div className={styles.sectionIntro}>
          <p className={styles.sectionLabel}>The leadership challenge</p>
          <h2 id="recognition-title">You cannot address what the organization has not yet made clear.</h2>
          <p>Orchestras do not all experience the same problems. But when important workforce signals remain incomplete, disconnected or hard to interpret, leaders may delay decisions, overreach with a broad initiative or act on the loudest concern instead of the most consequential one.</p>
        </div>
        <div className={styles.pressureGrid}>
          {pressures.map((pressure) => (
            <article key={pressure.title}>
              <h3>{pressure.title}</h3>
              <p>{pressure.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cultureStory} aria-labelledby="culture-story-title">
        <figure className={styles.cultureStoryVisual}>
          <img src="/orchestra-leadership-session.webp" width={1456} height={1092} alt="Orchestra leaders and musicians reviewing workforce findings together" loading="lazy" />
        </figure>
        <div className={styles.cultureStoryCopy}>
          <p className={styles.sectionLabel}>Where culture becomes visible</p>
          <h2 id="culture-story-title">The performance is public. The working culture is not.</h2>
          <p>How people experience rehearsals, meetings, feedback, leadership decisions and change can shape trust, energy and the organization’s ability to respond. The work makes those conditions easier to see and discuss—without reducing them to a single score.</p>
          <ul>
            <li>See patterns across staff, musicians and leadership</li>
            <li>Separate urgent symptoms from underlying conditions</li>
            <li>Create a shared basis for focused action</li>
          </ul>
        </div>
      </section>

      <section className={styles.pathway} aria-labelledby="pathway-title">
        <div className={styles.pathwayIntro}>
          <div>
            <p className={styles.sectionLabel}>From signal to sustained change</p>
            <h2 id="pathway-title">Evidence matters because of the decisions it improves.</h2>
          </div>
          <p>Data collection, analysis and reporting are delivery mechanisms. Their value is the clearer diagnosis, stronger choices and more focused action they make possible.</p>
        </div>
        <ol className={styles.valueChain}>
          {valueChain.map(([title, text], index) => (
            <li key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className={styles.pathwayOutcome}>The aim is not more data. It is a healthier culture, stronger workforce performance and an organization better able to sustain its artistic and institutional mission.</p>
      </section>

      <section className={styles.benefitSection} aria-labelledby="benefits-title">
        <div className={styles.sectionIntro}>
          <p className={styles.sectionLabel}>What leadership gains</p>
          <h2 id="benefits-title">A more useful basis for the next decision.</h2>
          <p>The work helps leaders move from scattered observations to choices the organization can understand, support and carry forward.</p>
        </div>
        <div className={styles.benefitGrid}>
          {benefits.map(([title, text]) => (
            <article key={title}><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className={styles.contextSection} aria-labelledby="context-title">
        <div className={styles.contextHeading}>
          <div>
            <p className={styles.sectionLabel}>Scaled to the institution</p>
            <h2 id="context-title">One sector. Different operating realities.</h2>
          </div>
          <p>Group size is context, not a diagnosis. The scope should reflect the organization’s workforce, budget, staffing capacity, geography, union environment and access to internal research support.</p>
        </div>
        <div className={styles.contextGrid}>
          {contexts.map((context) => (
            <article key={context.group}>
              <p>{context.group}</p>
              <h3>{context.title}</h3>
              <p>{context.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.experienceSection} aria-labelledby="experience-title">
        <div>
          <p className={styles.sectionLabel}>Relevant performing-arts experience</p>
          <h2 id="experience-title">Grounded in the realities of orchestra and opera organizations.</h2>
        </div>
        <div className={styles.experienceCopy}>
          <p>Grand Strategy brings relevant engagement experience with the New York Philharmonic, Dallas Symphony Orchestra, Philadelphia Orchestra and San Francisco Opera.</p>
          <p>That experience is combined with expertise in organizational culture, inclusion research, workforce analytics, emotional intelligence, leadership decision-making, organizational development and change.</p>
          <p className={styles.evidenceNote}>We use evidence to clarify what may be happening in your organization. We do not assume that a survey alone guarantees artistic, cultural or financial outcomes.</p>
        </div>
      </section>

      <section className={styles.resourceSection} aria-labelledby="resource-title">
        <div className={styles.resourcePreview}>
          <img src="/orchestra-inclusion-index-additional-support-preview.png" width={1224} height={1584} alt="Preview of the Additional support after your survey service menu" loading="lazy" />
        </div>
        <div className={styles.resourceCopy}>
          <p className={styles.sectionLabel}>For Inclusion Index participants</p>
          <h2 id="resource-title">Choose the support your results call for.</h2>
          <p>Go deeper into recommendations, compare experiences across groups, build an inclusion strategy, equip leaders or support the people side of sustained culture change.</p>
          <ul>
            <li>Five à la carte support options</li>
            <li>Transparent fees and timing</li>
            <li>Virtual delivery assumptions</li>
            <li>A direct path to a 20-minute conversation</li>
          </ul>
          <a className={styles.downloadAction} href={resourceUrl} download>Download the one-page service menu</a>
          <p className={styles.fileNote}>PDF · 1 page · Includes service descriptions, fees and timing</p>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="final-cta-title">
        <div>
          <p className={styles.sectionLabel}>A useful first conversation</p>
          <h2 id="final-cta-title">Bring us the decision your leadership team needs to make.</h2>
          <p>We’ll help you determine what evidence would be useful, what scope fits your organization and whether Grand Strategy is the right partner.</p>
        </div>
        <a href={conversationUrl}>Request a 20-minute conversation</a>
      </section>

      <footer>
        <a className="brand" href="/"><Brand /><span>Grand Strategy</span></a>
        <p>Human-centered transformation for the AI era.</p>
        <div><a href="/ai-readiness">AI readiness</a><a href="/copilot-training">Copilot training</a><a href="/ai-workflow-solutions">Workflow solutions</a><a href="/orchestra-workforce-culture" aria-current="page">Orchestra strategy</a><a href="/faq">FAQs</a><a href="/capabilitystatement">Capability statement</a></div>
        <p className="copyright">© {new Date().getFullYear()} Grand Strategy Consulting LLC</p>
      </footer>
    </main>
  );
}

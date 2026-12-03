import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Microsoft Copilot Training | Grand Strategy Consulting',
  description:
    'Practical Microsoft Copilot training, workflow redesign and organizational AI adoption programs from Grand Strategy Consulting.',
  alternates: { canonical: 'https://www.grandstrategy.llc/copilot-training' },
  openGraph: {
    title: 'Microsoft Copilot Training | Grand Strategy Consulting',
    description: 'Build the practical skills, workflows and habits your people need to turn Copilot into measurable value.',
    url: 'https://www.grandstrategy.llc/copilot-training',
    type: 'website',
    images: [{ url: '/social/microsoft-copilot-training.png', width: 1200, height: 630, alt: 'Microsoft Copilot workplace training and adoption' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Microsoft Copilot Training | Grand Strategy Consulting',
    description: 'Practical Copilot skills, workflows and habits built around real work.',
    images: ['/social/microsoft-copilot-training.png'],
  },
};

export default function CopilotTrainingPage() {
  return (
    <main
      style={{
        width: '100%',
        height: '100dvh',
        overflow: 'hidden',
        background: '#06101f',
      }}
    >
      <iframe
        title="Grand Strategy Microsoft Copilot Training"
        src="/copilot-training/index.html"
        style={{
          width: '100%',
          height: '100%',
          border: 0,
          display: 'block',
        }}
      />
    </main>
  );
}

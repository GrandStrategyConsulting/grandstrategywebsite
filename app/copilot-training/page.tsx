import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Microsoft Copilot Training | Grand Strategy Consulting',
  description:
    'Practical Microsoft Copilot training, workflow redesign and organizational AI adoption programs from Grand Strategy Consulting.',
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

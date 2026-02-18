'use client';

import { DiagramSlide as DiagramSlideType } from '@/types/slide';

interface Props {
  slide: DiagramSlideType;
}

export function DiagramSlide({ slide }: Props) {
  const flowType = slide.flowType || 'horizontal';

  return (
    <div className="flex flex-col h-full px-8 md:px-16 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
        {slide.title}
      </h1>
      <div className="flex-1 flex items-center justify-center">
        {flowType === 'cycle' ? (
          <CycleDiagram nodes={slide.nodes} />
        ) : flowType === 'vertical' ? (
          <VerticalDiagram nodes={slide.nodes} />
        ) : (
          <HorizontalDiagram nodes={slide.nodes} />
        )}
      </div>
    </div>
  );
}

interface DiagramProps {
  nodes: Array<{ label: string; description?: string }>;
}

function HorizontalDiagram({ nodes }: DiagramProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {nodes.map((node, index) => (
        <div key={index} className="flex items-center">
          <div className="bg-card border-2 border-accent rounded-xl p-6 min-w-[160px] text-center hover:bg-card-alt transition-colors">
            <h3 className="text-xl font-semibold text-white mb-2">{node.label}</h3>
            {node.description && <p className="text-muted text-sm">{node.description}</p>}
          </div>
          {index < nodes.length - 1 && (
            <div className="text-accent text-4xl mx-4 hidden md:block">&rarr;</div>
          )}
        </div>
      ))}
    </div>
  );
}

function VerticalDiagram({ nodes }: DiagramProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      {nodes.map((node, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className="bg-card border-2 border-accent rounded-xl p-6 min-w-[240px] text-center hover:bg-card-alt transition-colors">
            <h3 className="text-xl font-semibold text-white mb-2">{node.label}</h3>
            {node.description && <p className="text-muted text-sm">{node.description}</p>}
          </div>
          {index < nodes.length - 1 && <div className="text-accent text-4xl my-2">&darr;</div>}
        </div>
      ))}
    </div>
  );
}

function CycleDiagram({ nodes }: DiagramProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-6">
        <div className="bg-card border-2 border-accent rounded-xl p-5 min-w-[160px] text-center hover:bg-card-alt transition-colors">
          <h3 className="text-lg font-semibold text-white mb-1">{nodes[0].label}</h3>
          {nodes[0].description && <p className="text-muted text-sm">{nodes[0].description}</p>}
        </div>
        <div className="text-accent text-3xl">&rarr;</div>
        <div className="bg-card border-2 border-accent rounded-xl p-5 min-w-[160px] text-center hover:bg-card-alt transition-colors">
          <h3 className="text-lg font-semibold text-white mb-1">{nodes[1].label}</h3>
          {nodes[1].description && <p className="text-muted text-sm">{nodes[1].description}</p>}
        </div>
      </div>
      <div className="flex justify-between w-full max-w-md px-12">
        <div className="text-accent text-3xl">&uarr;</div>
        <div className="text-accent text-3xl">&darr;</div>
      </div>
      <div className="flex items-center gap-6">
        <div className="bg-card border-2 border-accent rounded-xl p-5 min-w-[160px] text-center hover:bg-card-alt transition-colors">
          <h3 className="text-lg font-semibold text-white mb-1">{nodes[3].label}</h3>
          {nodes[3].description && <p className="text-muted text-sm">{nodes[3].description}</p>}
        </div>
        <div className="text-accent text-3xl">&larr;</div>
        <div className="bg-card border-2 border-accent rounded-xl p-5 min-w-[160px] text-center hover:bg-card-alt transition-colors">
          <h3 className="text-lg font-semibold text-white mb-1">{nodes[2].label}</h3>
          {nodes[2].description && <p className="text-muted text-sm">{nodes[2].description}</p>}
        </div>
      </div>
    </div>
  );
}

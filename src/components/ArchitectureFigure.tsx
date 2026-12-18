import type { DiagramLayer } from '../data/projects'

interface Props {
  layers: DiagramLayer[]
  caption: string
  note: string
}

export function ArchitectureFigure({ layers, caption, note }: Props) {
  return (
    <figure className="m-0">
      <div className="film-frame relative rounded-sm p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="mono-sm" style={{ color: '#A0A0A0' }}>
            Architecture
          </span>
          <span className="mono-sm flex items-center gap-1.5" style={{ color: '#FF3434' }}>
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: '#FF3434' }} />
            diagram
          </span>
        </div>

        <div className="space-y-2.5">
          {layers.map((layer, layerIndex) => (
            <div key={layer.label} className="relative">
              {layerIndex > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-[92px] h-2.5 w-px md:left-[112px]"
                  style={{ background: 'rgba(255,255,255,0.18)' }}
                />
              ) : null}
              <div className="grid grid-cols-[80px_1fr] items-center gap-3 md:grid-cols-[100px_1fr]">
                <span className="mono-sm truncate text-[10px]" style={{ color: '#A0A0A0' }}>
                  {layer.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {layer.nodes.map((node) => (
                    <div
                      key={node.label}
                      className="min-w-0 flex-1 basis-[46%] rounded-sm px-2.5 py-2 sm:basis-0"
                      style={{
                        background: node.tone === 'accent' ? 'rgba(229,9,20,0.10)' : '#151515',
                        border:
                          node.tone === 'muted'
                            ? '1px dashed rgba(255,255,255,0.22)'
                            : node.tone === 'accent'
                              ? '1px solid #E50914'
                              : '1px solid rgba(255,255,255,0.14)',
                      }}
                    >
                      <p dir="auto" className="m-0 text-[13px] font-semibold leading-tight" style={{ color: '#F5F5F5' }}>
                        {node.label}
                      </p>
                      {node.sub ? (
                        <p
                          dir="auto"
                          className="m-0 mt-0.5 font-mono text-[10px] leading-tight"
                          style={{ color: node.tone === 'accent' ? '#FF3434' : '#A0A0A0' }}
                        >
                          {node.sub}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="mt-3 text-[13px] leading-relaxed" style={{ color: '#A0A0A0' }}>
        {caption}{' '}
        <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: '#6f6f6f' }}>
          {note}
        </span>
      </figcaption>

      <div className="sr-only">
        <p>Text description of the diagram:</p>
        <ol>
          {layers.map((layer) => (
            <li key={layer.label}>
              {layer.label}:{' '}
              {layer.nodes.map((node) => `${node.label}${node.sub ? ` (${node.sub})` : ''}`).join(', ')}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}

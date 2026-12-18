import type { EvidenceKind } from '../data/projects'

interface Props {
  kind: EvidenceKind
  labels: string[]
  badge: string
  caption: string
  index: number
}

const mono = "'IBM Plex Mono', monospace"

function ApiFrame() {
  const endpoints = [
    { method: 'GET', path: '/catalog', note: 'public' },
    { method: 'POST', path: '/cart', note: 'public' },
    { method: 'POST', path: '/orders', note: 'public' },
    { method: 'GET', path: '/admin/orders', note: 'auth + role' },
    { method: 'GET', path: '/health', note: 'monitor' },
  ]
  return (
    <div className="space-y-1.5 p-3 md:p-4">
      {endpoints.map((endpoint) => (
        <div
          key={endpoint.path}
          className="flex items-center gap-2 rounded-sm px-2 py-1.5"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <span
            className="rounded-sm px-1.5 py-0.5 text-[9px] font-semibold"
            style={{
              background: endpoint.method === 'GET' ? 'rgba(229,9,20,0.18)' : 'rgba(255,52,52,0.12)',
              color: '#FF3434',
              fontFamily: mono,
            }}
          >
            {endpoint.method}
          </span>
          <span dir="auto" className="text-[11px]" style={{ color: '#F5F5F5', fontFamily: mono }}>
            {endpoint.path}
          </span>
          <span
            dir="auto"
            className="ms-auto text-[9px] uppercase tracking-wider"
            style={{ color: '#6f6f6f', fontFamily: mono }}
          >
            {endpoint.note}
          </span>
        </div>
      ))}
    </div>
  )
}

function UiFrame() {
  return (
    <div className="p-3 md:p-4">
      <div className="mb-2 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#FF3434' }} />
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }} />
        <span className="ms-auto h-2 w-16 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </div>
      <div className="grid grid-cols-[54px_1fr] gap-2">
        <div className="space-y-1.5 rounded-sm p-1.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {[0, 1, 2, 3].map((index) => (
            <span
              key={index}
              className="block h-[5px] rounded-full"
              style={{ background: 'rgba(245,245,245,0.16)' }}
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div key={index} className="rounded-sm p-1" style={{ border: '1px solid rgba(255,255,255,0.09)' }}>
              <div className="mb-1 h-8 rounded-sm" style={{ background: 'rgba(255,255,255,0.06)' }} />
              <span className="block h-[4px] rounded-full" style={{ background: 'rgba(245,245,245,0.18)' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TopologyFrame({ labels }: { labels: string[] }) {
  const nodes = labels.length >= 4 ? labels.slice(0, 4) : ['Core', 'Access', 'Cameras', 'Recording']
  const boxes = [
    { x: 120, y: 8, w: 80, h: 18, label: nodes[0], accent: false },
    { x: 34, y: 72, w: 72, h: 24, label: nodes[1], accent: true },
    { x: 214, y: 72, w: 72, h: 24, label: nodes[2], accent: true },
    { x: 34, y: 118, w: 72, h: 22, label: 'Category A', accent: false },
    { x: 214, y: 118, w: 72, h: 22, label: nodes[3], accent: false },
  ]
  return (
    <svg viewBox="0 0 320 152" className="w-full" role="presentation">
      <g stroke="rgba(245,245,245,0.22)" strokeWidth="1" fill="none">
        <path d="M160 26 V48" />
        <path d="M160 48 H70 V72" />
        <path d="M160 48 H250 V72" />
        <path d="M70 96 V118" />
        <path d="M250 96 V118" />
      </g>
      {boxes.map((box) => (
        <g key={box.label}>
          <rect
            x={box.x}
            y={box.y}
            width={box.w}
            height={box.h}
            rx="3"
            fill="#151515"
            stroke={box.accent ? '#E50914' : 'rgba(255,255,255,0.2)'}
          />
          <text
            x={box.x + box.w / 2}
            y={box.y + box.h / 2 + 3.5}
            textAnchor="middle"
            fontSize="8"
            fill="#F5F5F5"
            fontFamily={mono}
          >
            {box.label}
          </text>
        </g>
      ))}
      <text x="160" y="147" textAnchor="middle" fontSize="7" fill="#6f6f6f" fontFamily={mono}>
        categories only · no addresses
      </text>
    </svg>
  )
}

function FlowFrame({ labels }: { labels: string[] }) {
  const stages = labels.slice(0, 4)
  return (
    <div className="flex items-stretch gap-1 p-3 md:p-4">
      {stages.map((stage, index) => (
        <div key={stage} className="flex flex-1 items-center gap-1">
          <div className="flex-1 rounded-sm p-1.5" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
            <svg viewBox="0 0 60 34" className="mb-1 w-full">
              <rect x="2" y="2" width="56" height="30" rx="2" fill="none" stroke="rgba(255,255,255,0.14)" />
              {index === 0 ? (
                <path d="M6 24 C 16 12, 30 28, 54 10" fill="none" stroke="rgba(245,245,245,0.4)" strokeWidth="1.4" />
              ) : null}
              {index === 1 ? (
                <path d="M6 24 C 16 12, 30 28, 54 10" fill="none" stroke="#E50914" strokeWidth="1.6" />
              ) : null}
              {index === 2 ? (
                <>
                  <path d="M6 24 C 16 12, 30 28, 54 10" fill="none" stroke="#E50914" strokeWidth="1.6" />
                  {[
                    [10, 22],
                    [30, 20],
                    [50, 13],
                  ].map(([x, y]) => (
                    <circle key={x} cx={x} cy={y} r="1.6" fill="#FF3434" />
                  ))}
                </>
              ) : null}
              {index === 3 ? (
                <>
                  <rect x="8" y="8" width="44" height="20" fill="rgba(229,9,20,0.12)" stroke="#E50914" strokeWidth="1.2" />
                  <path d="M8 18 h44" stroke="rgba(245,245,245,0.25)" strokeWidth="1" />
                </>
              ) : null}
            </svg>
            <span
              dir="auto"
              className="block truncate text-[8px] uppercase tracking-wider"
              style={{ color: '#A0A0A0', fontFamily: mono }}
            >
              {stage}
            </span>
          </div>
          {index < stages.length - 1 ? (
            <span aria-hidden="true" className="text-[10px]" style={{ color: '#6f6f6f' }}>
              ›
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

function TableFrame({ labels }: { labels: string[] }) {
  return (
    <div className="p-3 md:p-4">
      <div
        className="mb-1.5 grid grid-cols-3 gap-2 border-b pb-1.5"
        style={{ borderColor: 'rgba(255,255,255,0.14)' }}
      >
        {['ID', 'Category', 'State'].map((head) => (
          <span key={head} className="text-[8px] uppercase tracking-wider" style={{ color: '#A0A0A0', fontFamily: mono }}>
            {head}
          </span>
        ))}
      </div>
      {[0, 1, 2, 3, 4].map((row) => (
        <div
          key={row}
          className="grid grid-cols-3 items-center gap-2 border-b py-1.5"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <span className="text-[9px]" style={{ color: '#6f6f6f', fontFamily: mono }}>
            {String(row + 1).padStart(3, '0')}
          </span>
          <span dir="auto" className="truncate text-[9px]" style={{ color: '#F5F5F5', fontFamily: mono }}>
            {labels[row] ?? '—'}
          </span>
          <span className="text-[9px]" style={{ color: row % 2 === 0 ? '#FF3434' : '#6f6f6f', fontFamily: mono }}>
            {row % 2 === 0 ? 'proposal' : 'open'}
          </span>
        </div>
      ))}
    </div>
  )
}

function ConceptFrame({ labels }: { labels: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-1.5 p-3 md:p-4">
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="rounded-sm p-1.5"
          style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}
        >
          <svg viewBox="0 0 60 60" className="mb-1 w-full">
            <rect x="1" y="1" width="58" height="58" rx="2" fill="none" stroke="rgba(255,255,255,0.08)" />
            {index === 0 ? (
              <>
                <rect x="24" y="20" width="12" height="26" rx="3" fill="none" stroke="#E50914" strokeWidth="1.4" />
                <path d="M27 20 v-5 h6 v5" fill="none" stroke="#E50914" strokeWidth="1.4" />
                <path d="M24 32 h12" stroke="rgba(245,245,245,0.3)" strokeWidth="1" />
              </>
            ) : null}
            {index === 1 ? (
              <>
                <path d="M6 44 h48" stroke="rgba(245,245,245,0.25)" strokeWidth="1" />
                <circle cx="30" cy="30" r="12" fill="none" stroke="rgba(245,245,245,0.3)" strokeWidth="1.2" />
                <path d="M18 30 h24" stroke="rgba(245,245,245,0.2)" strokeWidth="1" />
              </>
            ) : null}
            {index === 2 ? (
              <>
                {[12, 22, 32, 42].map((y) => (
                  <path key={y} d={`M8 ${y} h44`} stroke="rgba(245,245,245,0.16)" strokeWidth="1" />
                ))}
                <rect x="8" y="10" width="20" height="6" fill="rgba(229,9,20,0.4)" />
              </>
            ) : null}
          </svg>
          <span
            dir="auto"
            className="block truncate text-[8px] uppercase tracking-wider"
            style={{ color: '#A0A0A0', fontFamily: mono }}
          >
            {labels[index] ?? `frame ${index + 1}`}
          </span>
        </div>
      ))}
    </div>
  )
}

export function EvidenceMockup({ kind, labels, badge, caption, index }: Props) {
  const body = () => {
    switch (kind) {
      case 'api':
        return <ApiFrame />
      case 'ui':
        return <UiFrame />
      case 'topology':
        return <TopologyFrame labels={labels} />
      case 'flow':
        return <FlowFrame labels={labels} />
      case 'table':
        return <TableFrame labels={labels} />
      case 'concept':
      default:
        return <ConceptFrame labels={labels} />
    }
  }

  return (
    <figure className="m-0">
      <div className="film-frame relative overflow-hidden rounded-sm">
        <div
          className="flex items-center justify-between border-b px-3 py-2"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <span className="text-[9px] uppercase tracking-wider" style={{ color: '#A0A0A0', fontFamily: mono }}>
            {String(index + 1).padStart(2, '0')} / {kind}
          </span>
          <span
            className="rounded-sm px-1.5 py-0.5 text-[9px] uppercase tracking-wider"
            style={{ background: 'rgba(255,52,52,0.12)', color: '#FF3434', fontFamily: mono }}
          >
            {badge}
          </span>
        </div>
        {body()}
      </div>
      <figcaption className="mt-2 text-[12px] leading-relaxed" style={{ color: '#A0A0A0' }}>
        {caption}
      </figcaption>
    </figure>
  )
}

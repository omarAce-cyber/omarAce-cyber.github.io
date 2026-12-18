export type ProjectId = 'nfr' | 'venom' | 'network' | 'map' | 'erp' | 'website'

export type DiagramNode = { label: string; sub?: string; tone?: 'accent' | 'muted' | 'normal' }
export type DiagramLayer = { label: string; nodes: DiagramNode[] }

export type EvidenceKind = 'api' | 'ui' | 'topology' | 'flow' | 'table' | 'concept'

export interface Project {
  id: ProjectId
  status: 'active' | 'planning' | 'done'
  stack: string[]
  diagram: DiagramLayer[]
  evidence: EvidenceKind[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'nfr',
    status: 'active',
    featured: true,
    stack: ['React', 'TypeScript', 'REST API', 'PostgreSQL', 'xUnit', 'EF Core'],
    evidence: ['api', 'ui'],
    diagram: [
      { label: 'Client', nodes: [{ label: 'Storefront', sub: 'React + TS' }, { label: 'Admin dashboard', sub: 'React + TS' }] },
      { label: 'API', nodes: [{ label: 'REST endpoints', sub: 'catalog · cart · orders' }, { label: 'Auth & roles', sub: 'RBAC' }, { label: 'Health check', sub: '/health' }] },
      { label: 'Data', nodes: [{ label: 'ORM layer', sub: 'EF Core' }, { label: 'PostgreSQL', sub: 'schema + migrations' }] },
      { label: 'Quality', nodes: [{ label: 'xUnit suite', sub: '149 tests, phase 5', tone: 'accent' }] },
    ],
  },
  {
    id: 'venom',
    status: 'active',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    evidence: ['ui', 'concept'],
    diagram: [
      { label: 'Storefront', nodes: [{ label: 'Catalog', sub: 'categories, sizes' }, { label: 'Product view', sub: 'gallery + size pick' }, { label: 'Cart', sub: 'local state' }] },
      { label: 'Handoff', nodes: [{ label: 'Order summary', sub: 'composed message' }, { label: 'WhatsApp handoff', sub: 'shop confirms in chat', tone: 'accent' }] },
      { label: 'In progress', nodes: [{ label: 'Admin back office', sub: 'product + stock entry', tone: 'muted' }, { label: 'Checkout provider', sub: 'not in this phase', tone: 'muted' }] },
    ],
  },
  {
    id: 'network',
    status: 'active',
    stack: ['LAN switching', 'CCTV / NVR', 'PoE', 'Wireless links', 'Documentation'],
    evidence: ['topology', 'table'],
    diagram: [
      { label: 'Operations', nodes: [{ label: 'Daily IT support', sub: 'workstations, accounts' }, { label: 'Business systems', sub: 'day-to-day users' }] },
      { label: 'Network', nodes: [{ label: 'Core switching', sub: 'segmented LAN' }, { label: 'PoE distribution', sub: 'camera runs' }, { label: 'Wireless links', sub: 'point-to-point', tone: 'accent' }] },
      { label: 'Physical security', nodes: [{ label: 'IP cameras', sub: 'category only' }, { label: 'NVR recording', sub: 'retention policy' }] },
      { label: 'Documentation', nodes: [{ label: 'Category topology', sub: 'sanitised', tone: 'accent' }, { label: 'Runbooks', sub: 'in progress', tone: 'muted' }] },
    ],
  },
  {
    id: 'map',
    status: 'done',
    stack: ['Vector digitisation', 'Georeferencing', 'Layer preparation', 'Export pipeline'],
    evidence: ['flow', 'table'],
    diagram: [
      { label: 'Stage 1', nodes: [{ label: 'Source map', sub: 'scanned original' }] },
      { label: 'Stage 2', nodes: [{ label: 'Vector digitising', sub: 'paths + labels', tone: 'accent' }] },
      { label: 'Stage 3', nodes: [{ label: 'Georeferencing', sub: 'control points' }] },
      { label: 'Stage 4', nodes: [{ label: 'Public layers', sub: 'exported set' }], },
      { label: 'Held back', nodes: [{ label: 'Internal layers', sub: 'not exported', tone: 'muted' }] },
    ],
  },
  {
    id: 'erp',
    status: 'planning',
    stack: ['Requirements analysis', 'Domain modelling', 'Schema design', 'Tradeoff notes'],
    evidence: ['table', 'flow'],
    diagram: [
      { label: 'Scope', nodes: [{ label: 'Requirements', sub: 'interviews + notes', tone: 'accent' }, { label: 'Process map', sub: 'current state' }] },
      { label: 'Proposed boundaries', nodes: [{ label: 'Inventory', sub: 'proposal' }, { label: 'Procurement', sub: 'proposal' }, { label: 'Maintenance', sub: 'proposal' }, { label: 'Reporting', sub: 'proposal' }] },
      { label: 'Data model', nodes: [{ label: 'Entities + keys', sub: 'draft' }, { label: 'Tradeoff notes', sub: 'draft', tone: 'muted' }] },
      { label: 'Status', nodes: [{ label: 'No implementation', sub: 'planning only', tone: 'muted' }] },
    ],
  },
  {
    id: 'website',
    status: 'planning',
    stack: ['Concept direction', 'Narrative structure', 'Art direction', 'Figma'],
    evidence: ['concept', 'flow'],
    diagram: [
      { label: 'Narrative', nodes: [{ label: 'The bottle', sub: 'origin of the island name', tone: 'accent' }, { label: 'The place', sub: 'sea, reef, island' }] },
      { label: 'Sections', nodes: [{ label: 'Arrival' }, { label: 'Experience' }, { label: 'Practical info' }] },
      { label: 'Status', nodes: [{ label: 'Concept frames', sub: 'no build, no launch', tone: 'muted' }] },
    ],
  },
]

export const projectById = (id: string) => projects.find((p) => p.id === id)

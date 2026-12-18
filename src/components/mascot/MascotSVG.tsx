import { motion } from 'framer-motion'

export type MascotState =
  | 'idle'
  | 'walk'
  | 'point'
  | 'laugh'
  | 'think'
  | 'sleep'
  | 'dragged'
  | 'celebrate'
  | 'peek'
  | 'laptop'

const C = {
  ink: '#21232A',
  skin: '#BE805B',
  skinShadow: '#9D5E43',
  hoodie: '#BFD4F5',
  hoodieShadow: '#91ACD3',
  dark: '#222327',
  shoe: '#F5F3F0',
  sole: '#BABCC1',
  white: '#FFFFFF',
}

type Expression = 'happy' | 'neutral' | 'laugh' | 'surprised' | 'thinking' | 'sleep' | 'focus'

interface Pose {
  expression: Expression
  leftArm: string
  rightArm: string
  leftHand: [number, number]
  rightHand: [number, number]
  sitting?: boolean
  sunglasses?: boolean
  confetti?: boolean
  zzz?: boolean
  laptop?: boolean
  tilt?: number
  peek?: boolean
}

const poses: Record<MascotState, Pose> = {
  idle: {
    expression: 'happy',
    leftArm: 'M 66 116 C 62 136 64 158 70 176',
    rightArm: 'M 134 116 C 138 136 136 158 130 176',
    leftHand: [70, 177],
    rightHand: [130, 177],
  },
  walk: {
    expression: 'happy',
    leftArm: 'M 66 116 C 58 134 52 152 50 168',
    rightArm: 'M 134 116 C 142 134 148 152 150 168',
    leftHand: [50, 169],
    rightHand: [150, 169],
  },
  point: {
    expression: 'happy',
    leftArm: 'M 66 116 C 62 136 64 158 70 176',
    rightArm: 'M 134 116 C 148 108 158 98 164 86',
    leftHand: [70, 177],
    rightHand: [165, 84],
  },
  laugh: {
    expression: 'laugh',
    leftArm: 'M 66 116 C 52 126 44 142 42 154',
    rightArm: 'M 134 116 C 148 126 156 142 158 154',
    leftHand: [42, 155],
    rightHand: [158, 155],
  },
  think: {
    expression: 'thinking',
    leftArm: 'M 66 116 C 62 136 64 158 70 176',
    rightArm: 'M 134 116 C 141 133 128 137 113 112',
    leftHand: [70, 177],
    rightHand: [111, 110],
  },
  sleep: {
    expression: 'sleep',
    leftArm: 'M 66 116 C 60 158 66 198 76 222',
    rightArm: 'M 134 116 C 140 158 134 198 124 222',
    leftHand: [78, 226],
    rightHand: [122, 226],
    sitting: true,
    zzz: true,
  },
  laptop: {
    expression: 'focus',
    leftArm: 'M 66 116 C 62 164 76 214 92 230',
    rightArm: 'M 134 116 C 138 164 124 214 108 230',
    leftHand: [93, 230],
    rightHand: [107, 230],
    sitting: true,
    laptop: true,
  },
  dragged: {
    expression: 'surprised',
    leftArm: 'M 66 116 C 52 102 44 90 42 76',
    rightArm: 'M 134 116 C 148 102 156 90 158 76',
    leftHand: [41, 74],
    rightHand: [159, 74],
    tilt: 11,
  },
  celebrate: {
    expression: 'laugh',
    leftArm: 'M 66 116 C 56 98 50 80 48 64',
    rightArm: 'M 134 116 C 144 98 150 80 152 64',
    leftHand: [47, 62],
    rightHand: [153, 62],
    sunglasses: true,
    confetti: true,
  },
  peek: {
    expression: 'neutral',
    leftArm: 'M 66 116 C 60 134 58 152 58 168',
    rightArm: 'M 134 116 C 140 134 142 152 142 168',
    leftHand: [58, 169],
    rightHand: [142, 169],
    peek: true,
  },
}

function Face({ expression }: { expression: Expression }) {
  const eyes = () => {
    switch (expression) {
      case 'laugh':
        return (
          <g stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" fill="none">
            <path d="M 84 63 q 6 -6 12 0" />
            <path d="M 104 63 q 6 -6 12 0" />
          </g>
        )
      case 'sleep':
        return (
          <g stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" fill="none">
            <path d="M 84 64 q 6 5 12 0" />
            <path d="M 104 64 q 6 5 12 0" />
          </g>
        )
      case 'surprised':
        return (
          <g>
            <ellipse cx={90} cy={64} rx={4} ry={5.4} fill={C.white} stroke={C.ink} strokeWidth={1.6} />
            <ellipse cx={110} cy={64} rx={4} ry={5.4} fill={C.white} stroke={C.ink} strokeWidth={1.6} />
            <circle cx={90} cy={65} r={2} fill={C.ink} />
            <circle cx={110} cy={65} r={2} fill={C.ink} />
          </g>
        )
      case 'focus':
        return (
          <g stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" fill="none">
            <path d="M 84 66 h 12" />
            <path d="M 104 66 h 12" />
          </g>
        )
      default:
        return (
          <g>
            <ellipse cx={90} cy={64} rx={3.2} ry={4.1} fill={C.ink} />
            <ellipse cx={110} cy={64} rx={3.2} ry={4.1} fill={C.ink} />
            <circle cx={91.1} cy={62.6} r={1} fill={C.white} />
            <circle cx={111.1} cy={62.6} r={1} fill={C.white} />
          </g>
        )
    }
  }

  const brows = () => {
    switch (expression) {
      case 'thinking':
        return (
          <g stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" fill="none">
            <path d="M 83 53 q 7 -3 13 0" />
            <path d="M 104 51 q 7 2 13 4" />
          </g>
        )
      case 'surprised':
        return (
          <g stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" fill="none">
            <path d="M 82 48 q 8 -5 14 -1" />
            <path d="M 104 47 q 8 -4 14 1" />
          </g>
        )
      case 'laugh':
        return (
          <g stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" fill="none">
            <path d="M 83 52 q 7 -4 13 -1" />
            <path d="M 104 51 q 7 -3 13 1" />
          </g>
        )
      default:
        return (
          <g stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" fill="none">
            <path d="M 83 54 q 7 -2.5 13 0" />
            <path d="M 104 54 q 7 -2.5 13 0" />
          </g>
        )
    }
  }

  const mouth = () => {
    switch (expression) {
      case 'laugh':
        return <path d="M 92 78 q 8 9 16 0 q -8 4 -16 0 z" fill={C.ink} />
      case 'surprised':
        return <ellipse cx={100} cy={80} rx={3.4} ry={4.2} fill={C.ink} />
      case 'thinking':
        return <path d="M 94 80 q 6 2 12 -1" stroke={C.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
      case 'sleep':
        return <path d="M 95 80 q 5 3 10 0" stroke={C.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
      case 'focus':
        return <path d="M 95 80 q 5 2 10 0" stroke={C.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
      default:
        return <path d="M 93 77 q 7 6 14 0" stroke={C.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" />
    }
  }

  return (
    <g>
      <ellipse cx={100} cy={64} rx={26} ry={30} fill={C.skin} stroke={C.ink} strokeWidth={2.6} />
      <path d="M 74 62 q 4 -8 10 -9" stroke={C.skinShadow} strokeWidth={2} fill="none" opacity={0.55} />
      {brows()}
      {eyes()}
      <path d="M 99 68 q 2 6 -1 8" stroke={C.skinShadow} strokeWidth={2} fill="none" strokeLinecap="round" />
      {mouth()}
      <path
        d="M 75 60 C 75 82 82 97 100 97 C 118 97 125 82 125 60 C 124 74 120 80 116 83 C 110 87 104 89 100 89 C 96 89 90 87 84 83 C 80 80 76 74 75 60 Z"
        fill={C.ink}
        opacity={0.94}
      />
      <path d="M 89 73 q 11 -4 22 0 q -4 5 -11 5 q -7 0 -11 -5 z" fill={C.ink} opacity={0.94} />
    </g>
  )
}

function Hair() {
  return (
    <g>
      <path
        d="M 71 64 C 68 42 80 28 100 28 C 120 28 132 42 129 64 C 127 54 122 47 114 44 C 108 51 92 53 85 48 C 78 52 73 57 71 64 Z"
        fill={C.ink}
        stroke={C.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <circle cx={82} cy={33} r={5.6} fill={C.ink} />
      <circle cx={92} cy={28} r={6} fill={C.ink} />
      <circle cx={104} cy={27} r={6.2} fill={C.ink} />
      <circle cx={115} cy={31} r={5.6} fill={C.ink} />
    </g>
  )
}

function Sunglasses() {
  return (
    <g>
      <rect x={81} y={58} width={16} height={11} rx={3.5} fill={C.ink} />
      <rect x={103} y={58} width={16} height={11} rx={3.5} fill={C.ink} />
      <path d="M 97 62 h 6" stroke={C.ink} strokeWidth={2.4} />
      <path d="M 81 61 h -6" stroke={C.ink} strokeWidth={2.2} />
      <path d="M 119 61 h 6" stroke={C.ink} strokeWidth={2.2} />
    </g>
  )
}

function Arm({ d, hand, side }: { d: string; hand: [number, number]; side: 'left' | 'right' }) {
  return (
    <g>
      <path d={d} stroke={C.ink} strokeWidth={19} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={C.hoodie} strokeWidth={15.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand[0]} cy={hand[1]} r={7.6} fill={C.skin} stroke={C.ink} strokeWidth={2.4} />
      <circle cx={hand[0] + (side === 'left' ? 2 : -2)} cy={hand[1] + 2} r={2.4} fill={C.skinShadow} opacity={0.5} />
    </g>
  )
}

function StandLegs({ swing = 0 }: { swing?: number }) {
  return (
    <g>
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: '88px 206px' }}
        animate={{ rotate: swing }}
        transition={{ duration: 0.9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      >
        <path d="M 88 206 L 86 294" stroke={C.ink} strokeWidth={18} strokeLinecap="round" />
        <path d="M 88 206 L 86 294" stroke={C.skin} strokeWidth={14.4} strokeLinecap="round" />
        <rect x={72} y={292} width={28} height={16} rx={6} fill={C.shoe} stroke={C.ink} strokeWidth={2.6} />
        <path d="M 73 302 h 26" stroke={C.sole} strokeWidth={5} strokeLinecap="round" />
      </motion.g>
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: '112px 206px' }}
        animate={{ rotate: -swing }}
        transition={{ duration: 0.9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      >
        <path d="M 112 206 L 114 294" stroke={C.ink} strokeWidth={18} strokeLinecap="round" />
        <path d="M 112 206 L 114 294" stroke={C.skin} strokeWidth={14.4} strokeLinecap="round" />
        <rect x={100} y={292} width={28} height={16} rx={6} fill={C.shoe} stroke={C.ink} strokeWidth={2.6} />
        <path d="M 101 302 h 26" stroke={C.sole} strokeWidth={5} strokeLinecap="round" />
      </motion.g>
    </g>
  )
}

function SitLegs() {
  return (
    <g>
      <path
        d="M 54 304 C 54 260 74 236 100 236 C 126 236 146 260 146 304 Z"
        fill={C.dark}
        stroke={C.ink}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <circle cx={66} cy={274} r={13} fill={C.dark} stroke={C.ink} strokeWidth={2.4} />
      <circle cx={134} cy={274} r={13} fill={C.dark} stroke={C.ink} strokeWidth={2.4} />
      <path d="M 74 296 C 88 290 100 290 114 294" stroke={C.ink} strokeWidth={15} strokeLinecap="round" fill="none" />
      <path d="M 74 296 C 88 290 100 290 114 294" stroke={C.skin} strokeWidth={11.6} strokeLinecap="round" fill="none" />
      <path d="M 126 296 C 112 290 100 290 86 294" stroke={C.ink} strokeWidth={15} strokeLinecap="round" fill="none" />
      <path d="M 126 296 C 112 290 100 290 86 294" stroke={C.skin} strokeWidth={11.6} strokeLinecap="round" fill="none" />
      <rect x={42} y={284} width={30} height={17} rx={7} fill={C.shoe} stroke={C.ink} strokeWidth={2.4} />
      <rect x={128} y={284} width={30} height={17} rx={7} fill={C.shoe} stroke={C.ink} strokeWidth={2.4} />
      <path d="M 44 292 h 26 M 130 292 h 26" stroke={C.sole} strokeWidth={4.6} strokeLinecap="round" />
    </g>
  )
}

function Laptop() {
  return (
    <g>
      <path d="M 74 226 h 52 v -30 h -52 z" fill="#3A3F4A" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M 78 222 h 44 v -22 h -44 z" fill="#8FA6C4" opacity={0.65} />
      <path d="M 68 226 h 64 l 4 8 h -72 z" fill={C.sole} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
    </g>
  )
}

function Confetti() {
  const bits: Array<[number, number, string]> = [
    [40, 60, '#E50914'],
    [160, 52, '#FFD04E'],
    [28, 96, '#BFD4F5'],
    [172, 104, '#E50914'],
    [56, 30, '#4CAF50'],
    [144, 26, '#FFD04E'],
  ]
  return (
    <g>
      {bits.map(([x, y, fill], index) => (
        <motion.rect
          key={index}
          x={x}
          y={y}
          width={5}
          height={8}
          rx={1}
          fill={fill}
          initial={{ y: y - 10, opacity: 0 }}
          animate={{ y: [y - 10, y + 12], opacity: [0, 1, 0], rotate: 180 }}
          transition={{ duration: 1.4, delay: index * 0.08, repeat: Infinity, repeatDelay: 0.7 }}
        />
      ))}
    </g>
  )
}

function Zzz() {
  return (
    <g fontFamily="'Space Grotesk', sans-serif" fontWeight={700} fill={C.ink}>
      {[0, 1, 2].map((index) => (
        <motion.text
          key={index}
          x={138 + index * 8}
          y={40 - index * 6}
          fontSize={13 - index * 2}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: [0, 0.85, 0], y: [6, -6] }}
          transition={{ duration: 2.6, delay: index * 0.7, repeat: Infinity }}
        >
          z
        </motion.text>
      ))}
    </g>
  )
}

export function MascotSVG({ state }: { state: MascotState }) {
  const pose = poses[state]
  const sitting = Boolean(pose.sitting)

  return (
    <svg
      viewBox="0 0 200 320"
      role="img"
      aria-hidden="true"
      className="h-full w-full select-none"
      style={{ overflow: 'visible' }}
    >
      <ellipse cx={100} cy={sitting ? 306 : 312} rx={sitting ? 52 : 44} ry={7} fill="#000" opacity={0.13} />

      <defs>
        <clipPath id="mascot-peek-clip">
          <rect x="0" y="0" width="94" height="320" />
        </clipPath>
      </defs>

      <motion.g
        clipPath={pose.peek ? 'url(#mascot-peek-clip)' : undefined}
        style={{ transformBox: 'view-box', transformOrigin: '100px 300px' }}
        animate={
          state === 'idle'
            ? { y: [0, -3, 0] }
            : state === 'laugh'
              ? { y: [0, -6, 0] }
              : state === 'dragged'
                ? { rotate: [pose.tilt ?? 0, (pose.tilt ?? 0) + 4, pose.tilt ?? 0] }
                : { y: 0 }
        }
        transition={
          state === 'idle'
            ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            : state === 'laugh'
              ? { duration: 0.7, repeat: Infinity, ease: 'easeInOut' }
              : state === 'dragged'
                ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.3 }
        }
      >
        {!sitting ? <StandLegs swing={state === 'walk' ? 12 : 0} /> : null}
        <g transform={sitting ? 'translate(0, 30)' : undefined}>

          <path
            d="M 62 190 L 138 190 L 138 246 L 114 246 L 100 222 L 86 246 L 62 246 Z"
            fill={C.dark}
            stroke={C.ink}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <path d="M 62 196 h 76" stroke={C.ink} strokeWidth={2} opacity={0.5} />

          <path
            d="M 72 110 C 76 90 88 80 100 80 C 112 80 124 90 128 110 C 122 100 112 96 100 96 C 88 96 78 100 72 110 Z"
            fill={C.hoodieShadow}
            stroke={C.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />

          <path d="M 91 84 h 18 v 20 h -18 z" fill={C.skin} stroke={C.ink} strokeWidth={2.4} />

          <path
            d="M 100 96 C 86 96 74 101 68 110 C 62 120 58 139 58 159 C 58 179 60 195 63 205 C 70 209 130 209 137 205 C 140 195 142 179 142 159 C 142 139 138 120 132 110 C 126 101 114 96 100 96 Z"
            fill={C.hoodie}
            stroke={C.ink}
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <path
            d="M 132 110 C 138 120 142 139 142 159 C 142 179 140 195 137 205 C 130 209 118 209 110 209 C 124 204 130 196 132 180 C 135 158 136 130 132 110 Z"
            fill={C.hoodieShadow}
            opacity={0.75}
          />

          <Arm d={pose.leftArm} hand={pose.leftHand} side="left" />
          <Arm d={pose.rightArm} hand={pose.rightHand} side="right" />

          <path
            d="M 76 162 L 124 162 L 124 186 Q 100 195 76 186 Z"
            fill="none"
            stroke={C.ink}
            strokeWidth={2}
            opacity={0.55}
            strokeLinejoin="round"
          />
          <path d="M 94 104 q -2 12 -1 22" stroke={C.white} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          <path d="M 107 104 q 2 12 1 22" stroke={C.white} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          <circle cx={93} cy={128} r={2.2} fill={C.white} stroke={C.ink} strokeWidth={1} />
          <circle cx={108} cy={128} r={2.2} fill={C.white} stroke={C.ink} strokeWidth={1} />

          <path d="M 74 104 L 134 190" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
          <path d="M 74 104 L 134 190" stroke={C.dark} strokeWidth={7} strokeLinecap="round" />
          <rect x={118} y={180} width={44} height={34} rx={9} fill={C.dark} stroke={C.ink} strokeWidth={2.6} />
          <path d="M 120 190 h 40" stroke={C.ink} strokeWidth={2} opacity={0.7} />
          <rect x={134} y={188} width={11} height={7} rx={2} fill={C.sole} opacity={0.8} />

          <Face expression={pose.expression} />
          <Hair />
          {pose.sunglasses ? <Sunglasses /> : null}
        </g>
        {sitting ? <SitLegs /> : null}
        {pose.laptop ? <Laptop /> : null}
      </motion.g>

      {pose.peek ? (
        <g>
          <path d="M 94 60 q 14 0 14 14 v 232 q 0 10 -10 10 h -4 z" fill="#DCE3EC" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <circle cx={94} cy={150} r={8} fill={C.skin} stroke={C.ink} strokeWidth={2.4} />
          <path d="M 94 146 h 12 M 94 152 h 12" stroke={C.skin} strokeWidth={4.6} strokeLinecap="round" />
        </g>
      ) : null}

      {pose.confetti ? <Confetti /> : null}
      {pose.zzz ? <Zzz /> : null}
    </svg>
  )
}

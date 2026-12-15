import { Fragment, useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';

const WIDTH = 432;
const HEIGHT = 460;
const GOLD = 'var(--site-highlight)';
const PANEL = 'var(--site-deep-raised)';

type Point = [number, number];

const round = (value: number) => Math.round(value * 10) / 10;

const order = (index: number) => ({ '--i': index }) as CSSProperties;

/** The dark ground that every picture stands on, lit from one spot. */
function Scene({
    light: [x, y],
    children,
}: {
    /** Where the light falls, as percentages. */
    light: Point;
    children: ReactNode;
}) {
    const id = useId();

    return (
        <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            className="size-full"
        >
            <radialGradient id={`${id}light`} cx={`${x}%`} cy={`${y}%`} r="75%">
                <stop stopColor={GOLD} stopOpacity="0.42" />
                <stop offset="0.45" stopColor={GOLD} stopOpacity="0.13" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0" />
            </radialGradient>
            <pattern
                id={`${id}dots`}
                width="18"
                height="18"
                patternUnits="userSpaceOnUse"
            >
                <circle cx="9" cy="9" r="0.8" fill="#fff" fillOpacity="0.09" />
            </pattern>
            <rect width={WIDTH} height={HEIGHT} fill="var(--site-deep)" />
            <rect width={WIDTH} height={HEIGHT} fill={`url(#${id}light)`} />
            <rect width={WIDTH} height={HEIGHT} fill={`url(#${id}dots)`} />
            {children}
        </svg>
    );
}

/* ---------- Strategy: a map with a route to the summit ---------- */

const SUMMIT: Point = [286, 132];

/** A closed, slightly uneven ring around the summit. */
const contours = Array.from({ length: 13 }, (_, ring) => {
    const size = 14 + ring * 23;
    const corners = Array.from({ length: 72 }, (_, step) => {
        const angle = (step / 72) * Math.PI * 2;
        const reach =
            size *
            (1 +
                0.13 * Math.sin(angle * 2 + 0.8 + ring * 0.07) +
                0.07 * Math.sin(angle * 3 - 1 + ring * 0.16) +
                0.035 * Math.sin(angle * 5 + ring * 0.3));

        return [
            round(SUMMIT[0] + Math.cos(angle) * reach * 1.12),
            round(SUMMIT[1] + Math.sin(angle) * reach * 0.82),
        ].join(' ');
    });

    return `M${corners.join('L')}Z`;
});

const route = 'M44 330C82 268 138 338 170 282S142 204 206 206S236 152 286 132';
const stops: Point[] = [
    [44, 330],
    [170, 282],
    [206, 206],
];

function StrategyVisual() {
    return (
        <Scene light={[66, 28]}>
            {contours.map((path, ring) => (
                <path
                    key={path}
                    d={path}
                    stroke={GOLD}
                    strokeOpacity={round(0.62 - ring * 0.042)}
                    strokeWidth={ring % 4 === 0 ? 1.5 : 0.8}
                />
            ))}
            <path
                d={route}
                stroke="var(--site-deep)"
                strokeWidth="11"
                strokeOpacity="0.7"
            />
            <path
                d={route}
                stroke="#fff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="1 8"
            />
            <path
                d={route}
                pathLength={1}
                stroke={GOLD}
                strokeWidth="3.5"
                strokeLinecap="round"
                className="site-light"
            />
            {stops.map(([x, y]) => (
                <Fragment key={x}>
                    <circle cx={x} cy={y} r="13" fill={GOLD} opacity="0.2" />
                    <circle
                        cx={x}
                        cy={y}
                        r="6.5"
                        fill="var(--site-deep)"
                        stroke="#fff"
                        strokeWidth="2.5"
                    />
                </Fragment>
            ))}
            <circle
                cx={SUMMIT[0]}
                cy={SUMMIT[1]}
                r="24"
                fill={GOLD}
                opacity="0.2"
            />
            <circle cx={SUMMIT[0]} cy={SUMMIT[1]} r="8" fill={GOLD} />
            <path
                d="M286 132V68"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
            />
            <path d="M287.5 68H334L322 82L334 96H287.5Z" fill={GOLD} />
        </Scene>
    );
}

/* ---------- Design: an artboard with a curve being drawn ---------- */

const handles: Point[] = [
    [0, 0],
    [204, 0],
    [0, 250],
    [204, 250],
];

function DesignVisual() {
    return (
        <Scene light={[30, 30]}>
            {/* The phone layout behind */}
            <g transform="translate(290 96) rotate(7)">
                <rect
                    width="118"
                    height="226"
                    rx="18"
                    fill={PANEL}
                    stroke="#fff"
                    strokeOpacity="0.2"
                />
                <rect
                    x="12"
                    y="16"
                    width="94"
                    height="66"
                    rx="9"
                    fill={GOLD}
                    fillOpacity="0.22"
                />
                {[96, 110, 124].map((y, index) => (
                    <rect
                        key={y}
                        x="12"
                        y={y}
                        width={[94, 94, 58][index]}
                        height="6"
                        rx="3"
                        fill="#fff"
                        fillOpacity="0.18"
                    />
                ))}
                <rect
                    x="12"
                    y="148"
                    width="94"
                    height="24"
                    rx="12"
                    fill={GOLD}
                />
            </g>
            {/* The selected artboard */}
            <g transform="translate(58 62)">
                <rect
                    width="204"
                    height="250"
                    rx="4"
                    fill="#171614"
                    stroke={GOLD}
                    strokeWidth="1.5"
                />
                <rect
                    x="18"
                    y="18"
                    width="168"
                    height="104"
                    rx="10"
                    stroke="#fff"
                    strokeOpacity="0.3"
                />
                <path
                    d="M18 118 90 62l38 30 22-16 36 30"
                    stroke="#fff"
                    strokeOpacity="0.3"
                />
                <circle
                    cx="150"
                    cy="46"
                    r="10"
                    stroke="#fff"
                    strokeOpacity="0.3"
                />
                <rect
                    x="18"
                    y="140"
                    width="132"
                    height="13"
                    rx="6.5"
                    fill="#fff"
                    fillOpacity="0.75"
                />
                {[166, 180].map((y, index) => (
                    <rect
                        key={y}
                        x="18"
                        y={y}
                        width={[168, 110][index]}
                        height="6"
                        rx="3"
                        fill="#fff"
                        fillOpacity="0.2"
                    />
                ))}
                <rect
                    x="18"
                    y="206"
                    width="78"
                    height="26"
                    rx="13"
                    fill={GOLD}
                />
                <rect
                    x="104"
                    y="206"
                    width="60"
                    height="26"
                    rx="13"
                    stroke="#fff"
                    strokeOpacity="0.35"
                />
                {handles.map(([x, y]) => (
                    <rect
                        key={`${x}-${y}`}
                        x={x - 4.5}
                        y={y - 4.5}
                        width="9"
                        height="9"
                        fill="#fff"
                        stroke={GOLD}
                        strokeWidth="1.5"
                    />
                ))}
            </g>
            {/* The curve and its handles */}
            <path
                d="M30 268C110 120 250 400 396 214"
                stroke="var(--site-deep)"
                strokeWidth="9"
                strokeOpacity="0.55"
            />
            <path
                d="M30 268C110 120 250 400 396 214"
                stroke={GOLD}
                strokeWidth="3"
            />
            <path
                d="M30 268 110 120M396 214 250 400"
                stroke="#fff"
                strokeOpacity="0.5"
            />
            {[
                [30, 268],
                [396, 214],
            ].map(([x, y]) => (
                <rect
                    key={x}
                    x={x - 6}
                    y={y - 6}
                    width="12"
                    height="12"
                    fill="var(--site-deep)"
                    stroke="#fff"
                    strokeWidth="2"
                />
            ))}
            <circle cx="110" cy="120" r="5.5" fill="#fff" />
            {/* The pointer */}
            <path
                d="m212 268 34 13-15 6-6 15Z"
                fill="#fff"
                stroke="var(--site-deep)"
                strokeWidth="2"
                strokeLinejoin="round"
            />
        </Scene>
    );
}

/* ---------- Build: an editor with a test run in front ---------- */

type Word = [text: string, tone: 'plain' | 'name' | 'call' | 'text' | 'soft'];

const tones = {
    plain: '#e9e4d8',
    name: '#f2d79b',
    call: '#d9b168',
    text: '#b9c7a0',
    soft: '#8b867b',
};

const code: { indent: number; words: Word[] }[] = [
    { indent: 0, words: [['// Orders waiting for delivery', 'soft']] },
    {
        indent: 0,
        words: [
            ['Route', 'name'],
            ['::', 'soft'],
            ['get', 'call'],
            ['(', 'soft'],
            ["'orders'", 'text'],
            [', ', 'soft'],
            ['fn', 'call'],
            [' () =>', 'soft'],
        ],
    },
    {
        indent: 1,
        words: [
            ['Order', 'name'],
            ['::', 'soft'],
            ['query', 'call'],
            ['()', 'soft'],
        ],
    },
    {
        indent: 2,
        words: [
            ['->', 'soft'],
            ['with', 'call'],
            ['(', 'soft'],
            ["'customer'", 'text'],
            [')', 'soft'],
        ],
    },
    {
        indent: 2,
        words: [
            ['->', 'soft'],
            ['whereNull', 'call'],
            ['(', 'soft'],
            ["'delivered_at'", 'text'],
            [')', 'soft'],
        ],
    },
    {
        indent: 2,
        words: [
            ['->', 'soft'],
            ['latest', 'call'],
            ['()', 'soft'],
        ],
    },
    {
        indent: 2,
        words: [
            ['->', 'soft'],
            ['paginate', 'call'],
            ['()', 'soft'],
        ],
    },
    { indent: 0, words: [[');', 'soft']] },
];

const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

function WindowDots({ x, y }: { x: number; y: number }) {
    return [0, 1, 2].map((index) => (
        <circle
            key={index}
            cx={x + index * 14}
            cy={y}
            r="4"
            fill={index === 0 ? GOLD : '#fff'}
            fillOpacity={index === 0 ? 1 : 0.22}
        />
    ));
}

function BuildVisual() {
    return (
        <Scene light={[70, 24]}>
            <g transform="translate(40 52)">
                <rect
                    width="440"
                    height="268"
                    rx="18"
                    fill="#141311"
                    stroke="#fff"
                    strokeOpacity="0.16"
                />
                <path d="M0 38H440" stroke="#fff" strokeOpacity="0.1" />
                <WindowDots x={22} y={19} />
                <rect
                    y="76"
                    x="1"
                    width="438"
                    height="24"
                    fill={GOLD}
                    fillOpacity="0.1"
                />
                <rect y="76" width="2.5" height="24" fill={GOLD} />
                <g fontFamily={mono} fontSize="13.5">
                    {code.map(({ indent, words }, line) => (
                        <Fragment key={line}>
                            <text
                                x="30"
                                y={67 + line * 25.5}
                                textAnchor="end"
                                fill="#fff"
                                fillOpacity="0.25"
                                fontSize="11.5"
                            >
                                {line + 1}
                            </text>
                            <text
                                x={48 + indent * 22}
                                y={67 + line * 25.5}
                                xmlSpace="preserve"
                            >
                                {words.map(([text, tone], index) => (
                                    <tspan key={index} fill={tones[tone]}>
                                        {text}
                                    </tspan>
                                ))}
                            </text>
                        </Fragment>
                    ))}
                </g>
            </g>
            <g transform="translate(196 258)">
                <rect
                    width="216"
                    height="96"
                    rx="14"
                    fill={PANEL}
                    stroke={GOLD}
                    strokeOpacity="0.55"
                />
                <g fontFamily={mono} fontSize="12.5">
                    <text x="18" y="30" fill="#fff" fillOpacity="0.6">
                        $ php artisan test
                    </text>
                    <text x="18" y="54" fill={GOLD}>
                        ✓ lists open orders
                    </text>
                    <text x="18" y="76" fill={GOLD}>
                        ✓ hides delivered ones
                    </text>
                </g>
            </g>
        </Scene>
    );
}

/* ---------- Grow: bars that climb, with the trend above them ---------- */

const GROUND = 352;
const bars = [54, 76, 68, 104, 128, 118, 164, 202, 236];
const barX = (index: number) => 34 + index * 42;
const tops = bars.map((height, index): Point => [
    barX(index) + 13,
    GROUND - height - 34,
]);
const trend = tops.reduce((path, [x, y], index) => {
    if (index === 0) {
        return `M${x} ${y}`;
    }

    const [beforeX, beforeY] = tops[index - 1];
    const middle = (beforeX + x) / 2;

    return `${path}C${middle} ${beforeY} ${middle} ${y} ${x} ${y}`;
}, '');
const [lastX, lastY] = tops[tops.length - 1];

function GrowVisual() {
    const id = useId();

    return (
        <Scene light={[86, 22]}>
            <linearGradient id={`${id}bar`} x1="0" x2="0" y1="0" y2="1">
                <stop stopColor={GOLD} />
                <stop offset="1" stopColor={GOLD} stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id={`${id}area`} x1="0" x2="0" y1="0" y2="1">
                <stop stopColor={GOLD} stopOpacity="0.3" />
                <stop offset="0.8" stopColor={GOLD} stopOpacity="0" />
            </linearGradient>
            {[112, 172, 232, 292, GROUND].map((y) => (
                <path
                    key={y}
                    d={`M20 ${y}H412`}
                    stroke="#fff"
                    strokeOpacity={y === GROUND ? 0.3 : 0.09}
                />
            ))}
            <path
                d={`${trend}V${GROUND}H${tops[0][0]}Z`}
                fill={`url(#${id}area)`}
            />
            {bars.map((height, index) => (
                <rect
                    key={index}
                    x={barX(index)}
                    y={GROUND - height}
                    width="26"
                    height={height}
                    rx="6"
                    fill={`url(#${id}bar)`}
                    fillOpacity={round(0.35 + index * 0.08)}
                />
            ))}
            <path
                d={trend}
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
            />
            <path
                d={trend}
                pathLength={1}
                stroke={GOLD}
                strokeWidth="4"
                strokeLinecap="round"
                className="site-light"
            />
            <circle cx={lastX} cy={lastY} r="22" fill={GOLD} opacity="0.22" />
            <circle
                cx={lastX}
                cy={lastY}
                r="8"
                fill={GOLD}
                stroke="#fff"
                strokeWidth="3"
            />
        </Scene>
    );
}

/* ---------- Artificial intelligence: a globe of linked points ---------- */

const CORE: Point = [216, 178];
const REACH = 132;

/** Points spread evenly over a globe that is tipped towards the viewer. */
const points = Array.from({ length: 120 }, (_, index) => {
    const height = 1 - (index / 119) * 2;
    const ring = Math.sqrt(1 - height * height);
    const angle = index * Math.PI * (3 - Math.sqrt(5));
    const [x, depth] = [Math.cos(angle) * ring, Math.sin(angle) * ring];
    const tip = 0.42;

    return {
        x,
        y: height * Math.cos(tip) - depth * Math.sin(tip),
        z: height * Math.sin(tip) + depth * Math.cos(tip),
    };
});

/** Where a point lands on the picture, and how close it is from 0 to 1. */
const stars = points.map(({ x, y, z }) => ({
    x: round(CORE[0] + x * REACH),
    y: round(CORE[1] + y * REACH),
    near: round((z + 1) / 2),
}));

const threads = points.flatMap((from, a) =>
    points.flatMap((to, b) => {
        const gap = Math.hypot(from.x - to.x, from.y - to.y, from.z - to.z);

        return a < b && gap < 0.37 ? [[a, b]] : [];
    }),
);

const signals = [
    'M-10 70H58L108 120',
    'M-10 262H62L112 232',
    'M442 92H372L326 126',
    'M442 286H366L318 244',
];

function IntelligenceVisual() {
    const id = useId();

    return (
        <Scene light={[50, 39]}>
            <radialGradient id={`${id}core`}>
                <stop stopColor="#fff4d8" stopOpacity="0.95" />
                <stop offset="0.16" stopColor={GOLD} stopOpacity="0.7" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0" />
            </radialGradient>
            {signals.map((path, index) => (
                <Fragment key={path}>
                    <path
                        d={path}
                        stroke="var(--site-on-deep-line)"
                        strokeOpacity="0.5"
                        strokeWidth="1.5"
                    />
                    <path
                        d={path}
                        pathLength={1}
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        className="site-light"
                        style={order(index)}
                    />
                </Fragment>
            ))}
            <circle cx={CORE[0]} cy={CORE[1]} r="98" fill={`url(#${id}core)`} />
            {threads.map(([a, b]) => (
                <path
                    key={`${a}-${b}`}
                    d={`M${stars[a].x} ${stars[a].y}L${stars[b].x} ${stars[b].y}`}
                    stroke={GOLD}
                    strokeWidth="0.9"
                    strokeOpacity={round(
                        0.08 + ((stars[a].near + stars[b].near) / 2) * 0.6,
                    )}
                />
            ))}
            {stars.map(({ x, y, near }, index) => (
                <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r={round(1 + near * 2.4)}
                    fill={index % 7 === 0 ? '#fff' : GOLD}
                    fillOpacity={round(0.15 + near * 0.85)}
                />
            ))}
        </Scene>
    );
}

/* ---------- Managed services: racks with working lights ---------- */

const racks = [
    { x: 24, y: 34, width: 168, units: 9, tilt: 9 },
    { x: 240, y: 62, width: 168, units: 9, tilt: -9 },
];
const UNIT = 33;

function ManagedVisual() {
    return (
        <Scene light={[50, 34]}>
            {racks.map(({ x, y, width, units, tilt }, rack) => (
                <g key={x} transform={`translate(${x} ${y}) skewY(${tilt})`}>
                    <rect
                        x="-9"
                        y="-12"
                        width={width + 18}
                        height={units * UNIT + 24}
                        rx="12"
                        fill="#100f0e"
                        stroke={GOLD}
                        strokeOpacity="0.45"
                    />
                    {Array.from({ length: units }, (_, unit) => (
                        <g key={unit} transform={`translate(0 ${unit * UNIT})`}>
                            <rect
                                width={width}
                                height={UNIT - 6}
                                rx="5"
                                fill={PANEL}
                                stroke="#fff"
                                strokeOpacity="0.12"
                            />
                            {[0, 1, 2].map((light) => (
                                <circle
                                    key={light}
                                    cx={15 + light * 12}
                                    cy={(UNIT - 6) / 2}
                                    r="3"
                                    fill={light === 2 ? '#fff' : GOLD}
                                    className="site-blink"
                                    style={order(
                                        (unit * 5 + light * 7 + rack * 3) % 11,
                                    )}
                                />
                            ))}
                            {Array.from({ length: 11 }, (_, vent) => (
                                <path
                                    key={vent}
                                    d={`M${width - 92 + vent * 8} 8v11`}
                                    stroke="#fff"
                                    strokeOpacity="0.2"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                />
                            ))}
                        </g>
                    ))}
                </g>
            ))}
        </Scene>
    );
}

/** One picture for each entry of data/expertise.ts, in the same order. */
export const expertiseVisuals = [
    StrategyVisual,
    DesignVisual,
    BuildVisual,
    GrowVisual,
    IntelligenceVisual,
    ManagedVisual,
];

import type { LucideIcon } from 'lucide-react';
import { useId } from 'react';

/** Everything sits on a grid of this many pixels. */
export const CELL = 26;
/** Pixels a light travels each second. */
const SPEED = 190;
const TILE = 46;
/** Where the pins sit along each side of a chip. */
const PINS = [13, 23, 33];

export type Trace = {
    /** Corners in grid cells. Zero is the middle of the drawing, then down. */
    points: [number, number][];
    /** What the line leads to. Without it the line runs out of view. */
    end?: 'dot' | LucideIcon;
};

type Props = {
    traces: Trace[];
    columns: number;
    rows: number;
    className?: string;
};

/** Circuit board lines that carry small pulses of light. */
export default function Circuit({ traces, columns, rows, className }: Props) {
    const id = useId();
    const left = (-columns / 2) * CELL;
    const line = `url(#${id}line)`;

    return (
        <svg
            aria-hidden
            fill="none"
            width={columns * CELL}
            height={rows * CELL}
            viewBox={`${left} 0 ${columns * CELL} ${rows * CELL}`}
            className={className}
        >
            {/* Lines are brightest beside the middle and fade to the edges */}
            <linearGradient
                id={`${id}line`}
                gradientUnits="userSpaceOnUse"
                x1={left}
                x2={-left}
                y1="0"
                y2="0"
            >
                {[0, 0.5, 1].map((offset) => (
                    <stop
                        key={offset}
                        offset={offset}
                        stopColor="var(--site-on-deep-line)"
                        stopOpacity={offset === 0.5 ? 0.75 : 0}
                    />
                ))}
            </linearGradient>
            <pattern
                id={id}
                width={CELL}
                height={CELL}
                x={-CELL / 2}
                y={-CELL / 2}
                patternUnits="userSpaceOnUse"
            >
                <circle
                    cx={CELL / 2}
                    cy={CELL / 2}
                    r="0.9"
                    fill="var(--site-on-deep)"
                    fillOpacity="0.1"
                />
            </pattern>
            <rect x={left} width="100%" height="100%" fill={`url(#${id})`} />

            {traces.map(({ points, end: End }, index) => {
                const corners = points.map(([x, y]) => [x * CELL, y * CELL]);
                const path = `M${corners.map((corner) => corner.join(' ')).join('L')}`;
                const length = corners
                    .slice(1)
                    .reduce(
                        (total, [x, y], corner) =>
                            total +
                            Math.hypot(
                                x - corners[corner][0],
                                y - corners[corner][1],
                            ),
                        0,
                    );
                const [x, y] = corners[corners.length - 1];
                const travel = length / SPEED;
                // Uneven rests, so the lights never fall into step
                const cycle = travel + 2.4 + ((index * 1.3) % 3);
                const wait = 1 + ((index * 1.7) % 4.5);

                return (
                    <g
                        key={path}
                        stroke={line}
                        style={
                            {
                                '--i': index,
                                '--cycle': `${cycle}s`,
                                '--wait': `${wait}s`,
                                '--arrives': `${wait + travel}s`,
                                '--far': `${cycle * SPEED}px`,
                            } as React.CSSProperties
                        }
                    >
                        <path d={path} pathLength={1} className="site-trace" />
                        {[84, 26].map((size) => (
                            <path
                                key={size}
                                d={path}
                                stroke="var(--site-highlight)"
                                strokeOpacity={size > 50 ? 0.45 : 1}
                                strokeWidth="1.6"
                                className="site-trace-light"
                                style={
                                    {
                                        '--size': `${size}px`,
                                    } as React.CSSProperties
                                }
                            />
                        ))}
                        {End === 'dot' && (
                            <>
                                <circle
                                    cx={x}
                                    cy={y}
                                    r="4"
                                    fill="var(--site-deep)"
                                />
                                <circle
                                    cx={x}
                                    cy={y}
                                    r="4"
                                    stroke="none"
                                    fill="var(--site-highlight)"
                                    className="site-trace-glow"
                                />
                            </>
                        )}
                        {End && End !== 'dot' && (
                            <g
                                transform={`translate(${x - TILE / 2} ${y - TILE / 2})`}
                            >
                                {PINS.map((pin) => (
                                    <path
                                        key={pin}
                                        d={`M${pin} -6V${TILE + 6}M-6 ${pin}H${TILE + 6}`}
                                        stroke="var(--site-on-deep-line)"
                                        strokeOpacity="0.55"
                                        strokeWidth="1.5"
                                    />
                                ))}
                                <rect
                                    width={TILE}
                                    height={TILE}
                                    rx="12"
                                    fill="var(--site-deep-raised)"
                                    stroke="var(--site-deep-line)"
                                />
                                <rect
                                    width={TILE}
                                    height={TILE}
                                    rx="12"
                                    fill="var(--site-highlight)"
                                    fillOpacity="0.12"
                                    stroke="var(--site-highlight)"
                                    className="site-trace-glow"
                                />
                                <End
                                    x={(TILE - 20) / 2}
                                    y={(TILE - 20) / 2}
                                    size={20}
                                    strokeWidth={1.6}
                                    color="var(--site-highlight)"
                                />
                            </g>
                        )}
                    </g>
                );
            })}
        </svg>
    );
}

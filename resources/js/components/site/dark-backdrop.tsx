import { Cloud, CodeXml, Cpu, Database } from 'lucide-react';
import type { Trace } from '@/components/site/circuit';
import Circuit from '@/components/site/circuit';
import PointerLight from '@/components/site/pointer-light';
import { cn } from '@/lib/utils';

const ROWS = 46;

/**
 * Bundles of three lines run in from each side, turn down beside the headline
 * and end behind the product window. The chips take one line in and send one
 * on to the same window.
 */
const traces: Trace[] = [
    // Left bundle
    {
        points: [
            [-44, 5],
            [-25, 5],
            [-18, 12],
            [-18, ROWS],
        ],
    },
    {
        points: [
            [-44, 6],
            [-26, 6],
            [-19, 13],
            [-19, ROWS],
        ],
    },
    {
        points: [
            [-44, 7],
            [-27, 7],
            [-20, 14],
            [-20, ROWS],
        ],
    },
    // Left chips
    {
        points: [
            [-23, 14],
            [-23, 16],
            [-21, 18],
            [-21, ROWS],
        ],
    },
    {
        points: [
            [-44, 10],
            [-29, 10],
            [-25, 14],
            [-23, 14],
        ],
        end: CodeXml,
    },
    {
        points: [
            [-25, 19],
            [-23, 19],
            [-22, 20],
            [-22, ROWS],
        ],
    },
    {
        points: [
            [-44, 16],
            [-31, 16],
            [-28, 19],
            [-25, 19],
        ],
        end: Database,
    },
    // Left details
    {
        points: [
            [-22, 0],
            [-22, 4],
            [-20, 6],
        ],
        end: 'dot',
    },
    {
        points: [
            [-44, 13],
            [-32, 13],
            [-30, 15],
        ],
        end: 'dot',
    },
    {
        points: [
            [-44, 23],
            [-31, 23],
            [-27, 27],
            [-27, ROWS],
        ],
    },
    {
        points: [
            [-44, 25],
            [-32, 25],
            [-29, 28],
            [-29, 31],
        ],
        end: 'dot',
    },
    // Right bundle
    {
        points: [
            [44, 9],
            [25, 9],
            [18, 16],
            [18, ROWS],
        ],
    },
    {
        points: [
            [44, 10],
            [26, 10],
            [19, 17],
            [19, ROWS],
        ],
    },
    {
        points: [
            [44, 11],
            [27, 11],
            [20, 18],
            [20, ROWS],
        ],
    },
    // Right chips
    {
        points: [
            [44, 4],
            [30, 4],
            [28, 6],
            [23, 6],
        ],
        end: Cloud,
    },
    {
        points: [
            [24, 18],
            [24, 20],
            [22, 22],
            [22, ROWS],
        ],
    },
    {
        points: [
            [44, 14],
            [30, 14],
            [26, 18],
            [24, 18],
        ],
        end: Cpu,
    },
    // Right details
    {
        points: [
            [20, 0],
            [20, 4],
            [19, 5],
        ],
        end: 'dot',
    },
    {
        points: [
            [44, 18],
            [33, 18],
            [30, 21],
        ],
        end: 'dot',
    },
    {
        points: [
            [44, 22],
            [31, 22],
            [27, 26],
            [27, ROWS],
        ],
    },
    {
        points: [
            [44, 27],
            [32, 27],
            [29, 30],
            [29, 33],
        ],
        end: 'dot',
    },
];

/** On a phone there is only room for one line along each edge. */
const phoneTraces: Trace[] = [
    {
        points: [
            [-8, 5],
            [-6.8, 6.2],
            [-6.8, ROWS],
        ],
    },
    {
        points: [
            [8, 9],
            [6.8, 10.2],
            [6.8, ROWS],
        ],
    },
];

const centred = 'absolute top-0 left-1/2 max-w-none -translate-x-1/2';

/** The dark top of every page: circuit lines, chips and soft light. */
export default function DarkBackdrop({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            className={cn(
                'absolute inset-x-0 top-0 overflow-hidden rounded-b-[40px] bg-[linear-gradient(180deg,#131211,var(--site-deep)_420px)]',
                className,
            )}
        >
            <div className="absolute -top-80 left-1/2 h-[900px] w-[1300px] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--site-highlight)_17%,transparent),transparent)]" />
            <PointerLight />
            <Circuit
                traces={traces}
                columns={88}
                rows={ROWS}
                className={cn(centred, 'max-sm:hidden')}
            />
            <Circuit
                traces={phoneTraces}
                columns={26}
                rows={ROWS}
                className={cn(centred, 'sm:hidden')}
            />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-site-deep to-transparent" />
        </div>
    );
}

import {
    BadgeCheck,
    Database,
    FileText,
    Globe,
    Mail,
    MonitorSmartphone,
    Search,
    Server,
    Share2,
    Sparkles,
    UserRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import BrowserFrame from '@/components/site/browser-frame';
import { estateCamp } from '@/data/site';

type Node = { icon: LucideIcon; label: string; x: number; y: number };

/** Boxes joined by moving dashed lines. Positions are percentages. */
function FlowDiagram({
    nodes,
    links,
}: {
    nodes: Node[];
    links: [number, number][];
}) {
    return (
        <div className="relative aspect-[1.3] w-full">
            <svg
                viewBox="0 0 130 100"
                className="absolute inset-0 size-full"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
            >
                {links.map(([from, to], index) => {
                    const [a, b] = [nodes[from], nodes[to]];
                    const middle = (a.y + b.y) / 2;
                    const path = `M${a.x * 1.3} ${a.y}C${a.x * 1.3} ${middle} ${b.x * 1.3} ${middle} ${b.x * 1.3} ${b.y}`;

                    return (
                        <g key={path}>
                            <path
                                d={path}
                                strokeOpacity="0.3"
                                strokeWidth="0.5"
                            />
                            <path
                                d={path}
                                pathLength={1}
                                className="site-light"
                                strokeWidth="0.9"
                                style={{ '--i': index } as React.CSSProperties}
                            />
                        </g>
                    );
                })}
            </svg>
            {nodes.map(({ icon: Icon, label, x, y }, index) => (
                <span
                    key={label}
                    style={
                        {
                            left: `${x}%`,
                            top: `${y}%`,
                            '--i': index,
                        } as React.CSSProperties
                    }
                    className="site-pop absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-sm font-medium whitespace-nowrap text-site-heading shadow-lg max-sm:gap-1 max-sm:px-2 max-sm:py-2 max-sm:text-xs"
                >
                    <Icon className="size-[18px] text-site-accent" />
                    {label}
                </span>
            ))}
        </div>
    );
}

function SystemDesignVisual() {
    return (
        <FlowDiagram
            nodes={[
                { icon: Globe, label: 'Website', x: 20, y: 12 },
                { icon: MonitorSmartphone, label: 'Web app', x: 78, y: 12 },
                { icon: Server, label: 'API', x: 49, y: 48 },
                { icon: Database, label: 'Database', x: 17, y: 86 },
                { icon: FileText, label: 'Files', x: 51, y: 86 },
                { icon: Sparkles, label: 'AI', x: 82, y: 86 },
            ]}
            links={[
                [0, 2],
                [1, 2],
                [2, 3],
                [2, 4],
                [2, 5],
            ]}
        />
    );
}

function DevelopmentVisual() {
    return (
        <div className="relative pb-10">
            <BrowserFrame shot={estateCamp.cover} className="w-[94%]" />
            <BrowserFrame
                shot={estateCamp.gallery[0]}
                className="absolute right-0 bottom-0 w-[62%] rotate-3"
            />
        </div>
    );
}

function SeoVisual() {
    const checks = [
        'Titles and descriptions',
        'Structured data',
        'Sitemap',
        'Mobile layout',
        'Page speed',
    ];

    return (
        <div className="rounded-3xl bg-white p-5 text-site-heading shadow-2xl">
            <div className="flex items-center gap-3 rounded-full border border-site-line px-5 py-3 text-[15px]">
                <Search className="size-5 text-site-accent" />
                what your customers search for
            </div>
            <ul className="mt-4 grid gap-1">
                {checks.map((check, index) => (
                    <li
                        key={check}
                        className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-[15px] font-medium odd:bg-site-soft"
                    >
                        {check}
                        <BadgeCheck
                            className="site-pop size-5 text-site-accent"
                            style={
                                { '--i': index * 2 + 2 } as React.CSSProperties
                            }
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}

function MarketingVisual() {
    return (
        <FlowDiagram
            nodes={[
                { icon: Search, label: 'Search', x: 16, y: 12 },
                { icon: Share2, label: 'Social', x: 50, y: 12 },
                { icon: Mail, label: 'Email', x: 84, y: 12 },
                { icon: Globe, label: 'Landing page', x: 50, y: 50 },
                { icon: UserRound, label: 'New enquiry', x: 50, y: 88 },
            ]}
            links={[
                [0, 3],
                [1, 3],
                [2, 3],
                [3, 4],
            ]}
        />
    );
}

export const serviceVisuals = [
    SystemDesignVisual,
    DevelopmentVisual,
    SeoVisual,
    MarketingVisual,
];

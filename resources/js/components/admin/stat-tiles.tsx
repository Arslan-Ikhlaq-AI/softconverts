import type { InertiaLinkProps } from '@inertiajs/react';
import { Link } from '@inertiajs/react';

type Tile = {
    label: string;
    value: number;
    note: string;
    href: NonNullable<InertiaLinkProps['href']>;
};

/** Numbers that each open the list behind them. */
export default function StatTiles({ tiles }: { tiles: Tile[] }) {
    return (
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {tiles.map(({ label, value, note, href }) => (
                <li key={label}>
                    <Link
                        href={href}
                        className="block h-full rounded-xl border bg-card p-5 shadow-sm transition-colors outline-none hover:border-brand focus-visible:ring-[3px] focus-visible:ring-ring"
                    >
                        <span className="block text-sm text-muted-foreground">
                            {label}
                        </span>
                        <span className="mt-2 block text-3xl font-semibold tracking-tight">
                            {value.toLocaleString('en')}
                        </span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                            {note}
                        </span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

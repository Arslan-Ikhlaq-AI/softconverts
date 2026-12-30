import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

type Props = {
    head: string[];
    /** One <tr> for each row. */
    children: ReactNode;
    empty: boolean;
    emptyIcon: LucideIcon;
    emptyText: string;
};

/** A table in a card that scrolls sideways on a phone. */
export default function DataTable({
    head,
    children,
    empty,
    emptyIcon: Icon,
    emptyText,
}: Props) {
    return (
        <Card className="gap-0 overflow-hidden py-0">
            {empty ? (
                <div className="grid justify-items-center gap-2 px-6 py-16 text-center text-sm text-muted-foreground">
                    <Icon aria-hidden className="size-8" />
                    {emptyText}
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm [&_td]:px-5 [&_td]:py-3.5 [&_td]:align-top [&_th]:px-5 [&_th]:py-3">
                        <thead className="border-b text-xs text-muted-foreground">
                            <tr>
                                {head.map((title) => (
                                    <th
                                        key={title}
                                        scope="col"
                                        className="font-medium whitespace-nowrap"
                                    >
                                        {title}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y">{children}</tbody>
                    </table>
                </div>
            )}
        </Card>
    );
}

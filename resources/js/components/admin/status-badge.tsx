import { Archive, CircleDot, MailOpen, Reply } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { EnquiryStatus } from '@/types';

export const statuses: Record<
    EnquiryStatus,
    { label: string; icon: LucideIcon; className: string }
> = {
    new: {
        label: 'New',
        icon: CircleDot,
        className:
            'bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200',
    },
    open: {
        label: 'Open',
        icon: MailOpen,
        className:
            'bg-sky-100 text-sky-900 dark:bg-sky-400/15 dark:text-sky-200',
    },
    replied: {
        label: 'Replied',
        icon: Reply,
        className:
            'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200',
    },
    closed: {
        label: 'Closed',
        icon: Archive,
        className: 'bg-muted text-muted-foreground',
    },
};

export default function StatusBadge({ status }: { status: EnquiryStatus }) {
    const { label, icon: Icon, className } = statuses[status];

    return (
        <Badge className={cn('rounded-full', className)}>
            <Icon aria-hidden />
            {label}
        </Badge>
    );
}

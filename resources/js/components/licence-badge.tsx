import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { LicenceStatus } from '@/types';

export const licenceStatuses: Record<
    LicenceStatus,
    { label: string; className: string }
> = {
    active: {
        label: 'Paid',
        className:
            'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/15 dark:text-emerald-200',
    },
    trial: {
        label: 'On trial',
        className:
            'bg-sky-100 text-sky-900 dark:bg-sky-400/15 dark:text-sky-200',
    },
    unused: {
        label: 'Not used yet',
        className:
            'bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-200',
    },
    expired: {
        label: 'Ended',
        className:
            'bg-red-100 text-red-900 dark:bg-red-400/15 dark:text-red-200',
    },
    blocked: {
        label: 'Blocked',
        className: 'bg-muted text-muted-foreground',
    },
};

export default function LicenceBadge({ status }: { status: LicenceStatus }) {
    const { label, className } = licenceStatuses[status];

    return (
        <Badge className={cn('rounded-full whitespace-nowrap', className)}>
            {label}
        </Badge>
    );
}

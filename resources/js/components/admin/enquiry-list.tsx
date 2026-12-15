import { Link } from '@inertiajs/react';
import StatusBadge from '@/components/admin/status-badge';
import { formatDateTime, timeAgo } from '@/lib/dates';
import { cn } from '@/lib/utils';
import { show } from '@/routes/enquiries';
import type { Enquiry } from '@/types';

/** Rows that each open one enquiry. New ones are bold, as in an inbox. */
export default function EnquiryList({ enquiries }: { enquiries: Enquiry[] }) {
    return (
        <ul className="divide-y">
            {enquiries.map((enquiry) => {
                const isNew = enquiry.status === 'new';

                return (
                    <li key={enquiry.id}>
                        {/* No prefetch: opening an enquiry marks it as read. */}
                        <Link
                            href={show(enquiry.id)}
                            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 transition-colors outline-none hover:bg-muted/60 focus-visible:bg-muted md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_5.5rem_6.5rem]"
                        >
                            <span
                                className={cn(
                                    'truncate text-sm',
                                    isNew ? 'font-semibold' : 'font-medium',
                                )}
                            >
                                {enquiry.name}
                            </span>
                            <span className="col-span-2 row-start-2 truncate text-sm text-muted-foreground md:col-span-1 md:row-start-auto">
                                <span
                                    className={cn(
                                        isNew && 'font-medium text-foreground',
                                    )}
                                >
                                    {enquiry.service_label}
                                </span>
                                {' · '}
                                {enquiry.message}
                            </span>
                            <span className="justify-self-end md:justify-self-start">
                                <StatusBadge status={enquiry.status} />
                            </span>
                            <time
                                dateTime={enquiry.created_at}
                                title={formatDateTime(enquiry.created_at)}
                                className="col-span-2 text-xs text-muted-foreground md:col-span-1 md:text-right"
                            >
                                {timeAgo(enquiry.created_at)}
                            </time>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}

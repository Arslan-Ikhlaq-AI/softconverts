import { Form, Head, Link, usePoll } from '@inertiajs/react';
import { Inbox, Search } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import EnquiryList from '@/components/admin/enquiry-list';
import Paging from '@/components/admin/paging';
import { statuses } from '@/components/admin/status-badge';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { index } from '@/routes/enquiries';
import type { Enquiry, EnquiryStatus, Page } from '@/types';

type Props = {
    enquiries: Page<Enquiry>;
    counts: Partial<Record<EnquiryStatus, number>>;
    filters: { status: EnquiryStatus | null; search: string };
};

export default function Enquiries({ enquiries, counts, filters }: Props) {
    usePoll(60_000, { only: ['enquiries', 'counts', 'newEnquiries'] });

    const tabs = [
        {
            status: null,
            label: 'All',
            count: Object.values(counts).reduce((sum, count) => sum + count, 0),
        },
        ...(Object.keys(statuses) as EnquiryStatus[]).map((status) => ({
            status,
            label: statuses[status].label,
            count: counts[status] ?? 0,
        })),
    ];

    return (
        <>
            <Head title="Enquiries" />
            <AdminPage
                title="Enquiries"
                description="Every message sent from the contact form."
            >
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <nav
                        aria-label="Filter by status"
                        className="flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted p-1"
                    >
                        {tabs.map(({ status, label, count }) => {
                            const isCurrent = filters.status === status;

                            return (
                                <Link
                                    key={label}
                                    href={index({
                                        query: {
                                            status: status ?? undefined,
                                            search: filters.search || undefined,
                                        },
                                    })}
                                    aria-current={
                                        isCurrent ? 'page' : undefined
                                    }
                                    className={cn(
                                        'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring',
                                        isCurrent &&
                                            'bg-background text-foreground shadow-xs',
                                    )}
                                >
                                    {label}
                                    <span className="text-xs text-muted-foreground tabular-nums">
                                        {count}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                    <Form
                        {...index.form()}
                        role="search"
                        className="relative w-full sm:w-72"
                    >
                        <Search
                            aria-hidden
                            className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground"
                        />
                        <Input
                            key={filters.search}
                            type="search"
                            name="search"
                            aria-label="Search enquiries"
                            placeholder="Name, email or message"
                            defaultValue={filters.search}
                            className="pl-9"
                        />
                        {filters.status && (
                            <input
                                type="hidden"
                                name="status"
                                value={filters.status}
                            />
                        )}
                    </Form>
                </div>

                <Card className="gap-0 overflow-hidden py-0">
                    {enquiries.data.length > 0 ? (
                        <EnquiryList enquiries={enquiries.data} />
                    ) : (
                        <div className="grid justify-items-center gap-2 px-6 py-20 text-center text-sm text-muted-foreground">
                            <Inbox aria-hidden className="size-8" />
                            {filters.search || filters.status
                                ? 'No enquiries match this filter.'
                                : 'Messages from the contact form will appear here.'}
                        </div>
                    )}
                </Card>

                <Paging page={enquiries} />
            </AdminPage>
        </>
    );
}

Enquiries.layout = {
    breadcrumbs: [{ title: 'Enquiries', href: index() }],
};

import { Head, Link } from '@inertiajs/react';
import { ArrowRight, CircleCheck, Inbox, MailWarning } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import EnquiryList from '@/components/admin/enquiry-list';
import StatTiles from '@/components/admin/stat-tiles';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { timeAgo } from '@/lib/dates';
import { dashboard, downloads } from '@/routes';
import { index as customers } from '@/routes/customers';
import { edit as emailSettings } from '@/routes/email-settings';
import { index } from '@/routes/enquiries';
import { index as licences } from '@/routes/licences';
import type { EmailSettings, Enquiry } from '@/types';

type Props = {
    stats: {
        new: number;
        open: number;
        last30Days: number;
        previous30Days: number;
        total: number;
    };
    apps: {
        customers: number;
        downloads: number;
        trials: number;
        active: number;
    };
    services: { label: string; total: number }[];
    recent: Enquiry[];
    /** How many enquiries have an email that could not be sent. */
    failedEmails: number;
    email: Pick<
        EmailSettings,
        'from_address' | 'notify_address' | 'tested_at'
    > | null;
};

function change(current: number, previous: number) {
    const difference = current - previous;

    if (difference === 0) {
        return 'Same as the 30 days before';
    }

    return `${Math.abs(difference)} ${difference > 0 ? 'more' : 'fewer'} than the 30 days before`;
}

function EmailWarning({
    title,
    text,
    action,
}: {
    title: string;
    text: string;
    action: string;
}) {
    return (
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
            <MailWarning aria-hidden className="size-5 shrink-0" />
            <div className="min-w-52 flex-1 text-sm">
                <p className="font-semibold">{title}</p>
                <p>{text}</p>
            </div>
            <Button asChild size="sm">
                <Link href={emailSettings()}>{action}</Link>
            </Button>
        </div>
    );
}

export default function Dashboard({
    stats,
    apps,
    services,
    recent,
    failedEmails,
    email,
}: Props) {
    const tiles = [
        {
            label: 'New',
            value: stats.new,
            note: 'Not opened yet',
            href: index({ query: { status: 'new' } }),
        },
        {
            label: 'Open',
            value: stats.open,
            note: 'Read, waiting for a reply',
            href: index({ query: { status: 'open' } }),
        },
        {
            label: 'Last 30 days',
            value: stats.last30Days,
            note: change(stats.last30Days, stats.previous30Days),
            href: index(),
        },
        {
            label: 'All enquiries',
            value: stats.total,
            note: 'Since the website opened',
            href: index(),
        },
    ];
    const appTiles = [
        {
            label: 'Licences paid',
            value: apps.active,
            note: 'Working now',
            href: licences({ query: { status: 'active' } }),
        },
        {
            label: 'On trial',
            value: apps.trials,
            note: 'Using the app for free',
            href: licences({ query: { status: 'trial' } }),
        },
        {
            label: 'Customers',
            value: apps.customers,
            note: 'With an account',
            href: customers(),
        },
        {
            label: 'Downloads',
            value: apps.downloads,
            note: 'In the last 30 days',
            href: downloads(),
        },
    ];
    const largest = Math.max(1, ...services.map(({ total }) => total));

    return (
        <>
            <Head title="Dashboard" />
            <AdminPage
                title="Dashboard"
                description="Messages from the website, and what is waiting for you."
            >
                {!email && (
                    <EmailWarning
                        title="Email is not set up yet"
                        text="Messages arrive here, but nobody is notified and visitors get no confirmation."
                        action="Set up email"
                    />
                )}
                {email && failedEmails > 0 && (
                    <EmailWarning
                        title={`Emails failed for ${failedEmails} ${failedEmails === 1 ? 'enquiry' : 'enquiries'}`}
                        text="Test your email settings, then open the enquiry and choose Send now."
                        action="Check email settings"
                    />
                )}

                <StatTiles tiles={tiles} />

                <h2 className="mt-2 text-lg font-semibold tracking-tight">
                    Desktop apps
                </h2>
                <StatTiles tiles={appTiles} />

                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
                    <Card className="gap-0 overflow-hidden py-0">
                        <CardHeader className="flex-row items-center justify-between border-b px-5 py-4">
                            <CardTitle>Latest enquiries</CardTitle>
                            <Link
                                href={index()}
                                className="flex items-center gap-1 text-sm font-medium text-brand hover:underline"
                            >
                                See all
                                <ArrowRight aria-hidden className="size-4" />
                            </Link>
                        </CardHeader>
                        {recent.length > 0 ? (
                            <EnquiryList enquiries={recent} />
                        ) : (
                            <div className="grid justify-items-center gap-2 px-6 py-16 text-center text-sm text-muted-foreground">
                                <Inbox aria-hidden className="size-8" />
                                Messages from the contact form will appear here.
                            </div>
                        )}
                    </Card>

                    <div className="grid gap-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>What people ask for</CardTitle>
                                <CardDescription>
                                    All enquiries, by service
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <dl className="grid gap-4 text-sm">
                                    {services.map(({ label, total }) => (
                                        <div
                                            key={label}
                                            className="grid grid-cols-[1fr_auto] gap-y-1.5"
                                        >
                                            <dt>{label}</dt>
                                            <dd className="font-medium tabular-nums">
                                                {total}
                                            </dd>
                                            <dd
                                                aria-hidden
                                                className="col-span-2 h-2"
                                            >
                                                <div
                                                    className="h-full rounded-r-sm bg-brand"
                                                    style={{
                                                        width: `${(total / largest) * 100}%`,
                                                    }}
                                                />
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </CardContent>
                        </Card>

                        {email && (
                            <Card className="gap-4">
                                <CardHeader>
                                    <CardTitle>Email</CardTitle>
                                </CardHeader>
                                <CardContent className="grid gap-3 text-sm">
                                    {email.tested_at ? (
                                        <p className="flex items-center gap-2">
                                            <CircleCheck
                                                aria-hidden
                                                className="size-4 text-emerald-600 dark:text-emerald-400"
                                            />
                                            Working, tested{' '}
                                            {timeAgo(email.tested_at)}
                                        </p>
                                    ) : (
                                        <p className="flex items-center gap-2">
                                            <MailWarning
                                                aria-hidden
                                                className="size-4 text-amber-600 dark:text-amber-400"
                                            />
                                            Saved, but not tested
                                        </p>
                                    )}
                                    <p className="break-words text-muted-foreground">
                                        New enquiries go to{' '}
                                        <span className="text-foreground">
                                            {email.notify_address}
                                        </span>
                                    </p>
                                    <Link
                                        href={emailSettings()}
                                        className="font-medium text-brand hover:underline"
                                    >
                                        Email settings
                                    </Link>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </AdminPage>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};

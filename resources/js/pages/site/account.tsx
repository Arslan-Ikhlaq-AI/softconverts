import { Head, Link, usePage } from '@inertiajs/react';
import { Download, LogOut, Monitor } from 'lucide-react';
import LicenceBadge from '@/components/licence-badge';
import CopyBox from '@/components/site/copy-box';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import { findApp, platforms } from '@/data/apps';
import { formatDateTime, timeAgo } from '@/lib/dates';
import { apps, logout } from '@/routes';
import { edit as editDetails } from '@/routes/account/details';
import { show } from '@/routes/apps';
import { edit as editPassword } from '@/routes/security';
import type { AppDownload, Licence, LicenceDevice } from '@/types';

type Props = {
    licences: (Pick<
        Licence,
        | 'id'
        | 'app'
        | 'app_name'
        | 'kind'
        | 'status'
        | 'trial_days'
        | 'expires_at'
        | 'max_devices'
    > & {
        key: string;
        devices: Pick<
            LicenceDevice,
            'id' | 'name' | 'platform' | 'last_seen_at'
        >[];
    })[];
    downloads: Pick<
        AppDownload,
        'id' | 'app' | 'platform' | 'version' | 'created_at'
    >[];
};

function situation({
    kind,
    status,
    trial_days,
    expires_at,
}: Props['licences'][number]) {
    const date = expires_at && formatDateTime(expires_at);

    switch (status) {
        case 'unused':
            return `Your ${trial_days} free days start when you enter this key in the app.`;
        case 'trial':
            return `Your free trial runs until ${date}.`;
        case 'active':
            return date
                ? `Full licence until ${date}.`
                : 'Full licence, without an end date.';
        case 'expired':
            return kind === 'trial'
                ? `Your free trial ended on ${date}. Contact us to buy the full licence. Your records are still on your computer.`
                : `This licence ended on ${date}. Contact us to renew it.`;
        default:
            return 'This licence has been stopped. Please contact us.';
    }
}

export default function Account({ licences, downloads }: Props) {
    const { user } = usePage().props.auth;

    return (
        <>
            <Head title="My account" />
            <PageIntro
                page="My account"
                title={`Hello, *${user.name}*`}
                text="Your licence keys, your computers and your downloads."
            >
                <PillLink href={apps().url} variant="gold">
                    Desktop apps
                </PillLink>
                <Link
                    href={logout()}
                    as="button"
                    className="site-btn site-btn-ghost"
                >
                    Log out
                    <LogOut aria-hidden />
                </Link>
            </PageIntro>

            <div className="mx-auto grid max-w-[920px] gap-16 px-5 py-16 sm:px-8 lg:py-24">
                <section>
                    <h2 className="site-title text-3xl">Licences</h2>
                    {licences.length === 0 && (
                        <p className="mt-4 text-lg">
                            You have none yet. Download an app and you get a key
                            for a free trial.
                        </p>
                    )}
                    <ul className="mt-6 grid gap-6">
                        {licences.map((licence) => (
                            <li
                                key={licence.id}
                                className="grid gap-5 rounded-site-card bg-site-soft p-6 sm:p-8"
                            >
                                <div className="flex flex-wrap items-center gap-3">
                                    <h3 className="text-2xl font-semibold tracking-[-0.02em] text-site-heading">
                                        {licence.app_name}
                                    </h3>
                                    <LicenceBadge status={licence.status} />
                                </div>
                                <CopyBox
                                    text={licence.key}
                                    label="the key"
                                    large
                                />
                                <p>{situation(licence)}</p>
                                {licence.devices.map((device) => (
                                    <p
                                        key={device.id}
                                        className="flex items-center gap-3"
                                    >
                                        <Monitor
                                            aria-hidden
                                            className="size-5 shrink-0 text-site-accent"
                                        />
                                        <span>
                                            <strong className="font-medium text-site-heading">
                                                {device.name ?? 'Computer'}
                                            </strong>
                                            , {platforms[device.platform]}, last
                                            seen {timeAgo(device.last_seen_at)}
                                        </span>
                                    </p>
                                ))}
                                <div className="flex flex-wrap gap-3">
                                    <PillLink
                                        href={`${show(licence.app).url}#download`}
                                        size="sm"
                                    >
                                        Download
                                    </PillLink>
                                    <PillLink
                                        href="/contact"
                                        size="sm"
                                        variant="outline"
                                    >
                                        {licence.kind === 'trial'
                                            ? 'Contact us to buy'
                                            : 'Move to another computer'}
                                    </PillLink>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {downloads.length > 0 && (
                    <section>
                        <h2 className="site-title text-3xl">
                            Latest downloads
                        </h2>
                        <ul className="mt-6 divide-y divide-site-line border-y border-site-line">
                            {downloads.map((download) => (
                                <li
                                    key={download.id}
                                    className="flex flex-wrap items-center gap-x-4 gap-y-1 py-4"
                                >
                                    <Download
                                        aria-hidden
                                        className="size-5 text-site-accent"
                                    />
                                    <span className="font-medium text-site-heading">
                                        {findApp(download.app).name}{' '}
                                        {download.version}
                                    </span>
                                    <span>{platforms[download.platform]}</span>
                                    <time
                                        dateTime={download.created_at}
                                        className="ml-auto text-sm"
                                    >
                                        {formatDateTime(download.created_at)}
                                    </time>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <section>
                    <h2 className="site-title text-3xl">Your details</h2>
                    <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                        {[
                            ['Shop or company', user.company],
                            ['Phone', user.phone],
                            ['Email', user.email],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <dt className="text-sm">{label}</dt>
                                <dd className="font-medium break-words text-site-heading">
                                    {value || 'Not given'}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <PillLink
                            href={editDetails().url}
                            variant="outline"
                            size="sm"
                        >
                            Change details
                        </PillLink>
                        {user.has_password ? (
                            <PillLink
                                href={editPassword().url}
                                variant="outline"
                                size="sm"
                            >
                                Change password
                            </PillLink>
                        ) : (
                            <p>You log in with Google.</p>
                        )}
                    </div>
                </section>
            </div>
        </>
    );
}

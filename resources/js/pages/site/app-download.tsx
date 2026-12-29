import { Head } from '@inertiajs/react';
import { Download } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import CopyBox from '@/components/site/copy-box';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import type { Platform } from '@/data/apps';
import { fileSize, findApp, platforms } from '@/data/apps';
import { account } from '@/routes';
import { file, show } from '@/routes/apps';
import type { LicenceStatus, Release } from '@/types';

type Props = {
    slug: string;
    platform: Platform;
    release: Release | null;
    licence: {
        key: string;
        status: LicenceStatus;
        trial_days: number | null;
        expires_at: string | null;
    };
    /** Downloads and installs the app in a Linux terminal. */
    command: string | null;
};

const keyNotes: Record<LicenceStatus, string> = {
    unused: 'Your free trial starts when you enter this key in the app.',
    trial: 'Your free trial is running.',
    active: 'This is your full licence.',
    expired:
        'This licence has ended. Contact us to continue; your records stay on your computer.',
    blocked: 'This licence has been stopped. Please contact us.',
};

function Step({
    number,
    title,
    children,
}: {
    number: number;
    title: string;
    children: ReactNode;
}) {
    return (
        <li className="grid gap-x-5 gap-y-4 sm:grid-cols-[auto_minmax(0,1fr)]">
            <span
                aria-hidden
                className="grid size-10 place-items-center rounded-full bg-site-deep font-semibold text-site-on-deep-accent"
            >
                {number}
            </span>
            <div className="grid gap-4">
                <h2 className="pt-1 text-2xl font-semibold tracking-[-0.02em] text-site-heading">
                    {title}
                </h2>
                {children}
            </div>
        </li>
    );
}

export default function AppDownload({
    slug,
    platform,
    release,
    licence,
    command,
}: Props) {
    const app = findApp(slug);
    const fileUrl = release && file(release.id).url;

    // Starts by itself once. Coming back to this page does not download again.
    useEffect(() => {
        const started = `download-${release?.id}`;

        if (platform !== 'windows' || !fileUrl) {
            return;
        }

        if (sessionStorage.getItem(started)) {
            return;
        }

        sessionStorage.setItem(started, '1');
        window.location.assign(fileUrl);
    }, [platform, fileUrl, release?.id]);

    if (!release || !fileUrl) {
        return (
            <>
                <Head title={`Download ${app.name}`} />
                <PageIntro
                    page="Download"
                    parent={{ label: app.name, href: show(slug).url }}
                    title={`${app.name} for ${platforms[platform]} is *coming soon*`}
                    text="This version is not ready yet. Write to us and we will tell you when it is."
                >
                    <PillLink href="/contact" variant="gold">
                        Contact us
                    </PillLink>
                </PageIntro>
            </>
        );
    }

    return (
        <>
            <Head title={`Download ${app.name}`} />
            <PageIntro
                page="Download"
                parent={{ label: app.name, href: show(slug).url }}
                title={
                    command
                        ? `Install *${app.name}* on Ubuntu`
                        : `*${app.name}* is downloading`
                }
                text={`Version ${release.version} for ${platforms[platform]}, ${fileSize(release.size)}.`}
            />
            <div className="mx-auto max-w-[820px] px-5 py-16 sm:px-8 lg:py-24">
                <ol className="grid gap-12">
                    {command ? (
                        <Step number={1} title="Paste this in a terminal">
                            <CopyBox text={command} label="the command" />
                            <p>
                                It downloads the app and installs it. Ubuntu
                                asks for the password of your computer. The
                                command is made for your account and works for
                                one hour; reload this page for a new one.
                            </p>
                            <p>
                                No terminal?{' '}
                                <a
                                    href={fileUrl}
                                    className="font-medium text-site-heading underline underline-offset-4"
                                >
                                    Download the .deb file
                                </a>{' '}
                                and open it with App Center.
                            </p>
                        </Step>
                    ) : (
                        <Step number={1} title="Open the downloaded file">
                            <p>
                                Look for{' '}
                                <strong className="text-site-heading">
                                    {release.file_name}
                                </strong>{' '}
                                in your Downloads folder. It needs no
                                installation, so keep it where you will find it,
                                such as on the desktop.
                            </p>
                            <p>
                                Windows may say that it protected your PC,
                                because the app is new to it. Choose{' '}
                                <strong className="text-site-heading">
                                    More info
                                </strong>{' '}
                                and then{' '}
                                <strong className="text-site-heading">
                                    Run anyway
                                </strong>
                                .
                            </p>
                            <a
                                href={fileUrl}
                                className="site-btn site-btn-outline justify-self-start"
                            >
                                Download again
                                <Download aria-hidden />
                            </a>
                        </Step>
                    )}
                    <Step number={2} title="Enter your licence key">
                        <CopyBox text={licence.key} label="the key" large />
                        <p>
                            {keyNotes[licence.status]} You can always find it in{' '}
                            <a
                                href={account().url}
                                className="font-medium text-site-heading underline underline-offset-4"
                            >
                                your account
                            </a>
                            . The computer must be online when you enter it;
                            after that the app works without the internet.
                        </p>
                    </Step>
                    {licence.status !== 'active' && (
                        <Step number={3} title="Buy it when you are ready">
                            <p>
                                Contact us before or after the trial ends. We
                                switch this same key to a full licence, and the
                                app unlocks by itself.
                            </p>
                            <PillLink
                                href="/contact"
                                variant="outline"
                                className="justify-self-start"
                            >
                                Contact us to buy
                            </PillLink>
                        </Step>
                    )}
                </ol>
                <p className="mt-14 border-t border-site-line pt-6 text-sm break-all">
                    SHA-256 of the file: {release.sha256}
                </p>
            </div>
        </>
    );
}

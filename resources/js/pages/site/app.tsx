import { Link, usePage } from '@inertiajs/react';
import { Download, Monitor, Terminal } from 'lucide-react';
import BrowserFrame from '@/components/site/browser-frame';
import HowItWorks from '@/components/site/how-it-works';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import type { Platform } from '@/data/apps';
import { fileSize, findApp, platforms } from '@/data/apps';
import { apps } from '@/routes';
import { download } from '@/routes/apps';

type Props = {
    slug: string;
    releases: {
        platform: Platform;
        version: string;
        size: number;
        date: string | null;
    }[];
};

const icons = { windows: Monitor, linux: Terminal };

export default function DesktopApp({ slug, releases }: Props) {
    const app = findApp(slug);
    const loggedIn = Boolean(usePage().props.auth.user);

    return (
        <article>
            <PageIntro
                page={app.name}
                parent={{ label: 'Desktop apps', href: apps().url }}
                title={app.headline}
                text={app.summary}
                cover={
                    <BrowserFrame
                        shot={app.cover}
                        transitionName={`app-${app.slug}`}
                        eager
                    />
                }
            >
                <PillLink href="#download" variant="gold">
                    Try it free for {app.trial_days} days
                </PillLink>
                <PillLink href="#how-it-works" variant="ghost">
                    See how it works
                </PillLink>
            </PageIntro>

            <section
                id="download"
                className="mx-auto max-w-[1120px] scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24"
            >
                <RisingTitle
                    className="site-title text-[clamp(2rem,4vw,3.25rem)]"
                    text={`Download *${app.name}*`}
                />
                <p className="mt-4 max-w-[640px] text-lg">
                    {loggedIn
                        ? 'Choose your system. Your licence key is shown with the download.'
                        : 'Choose your system. You will be asked to log in or make a free account, so that we can give you your licence key.'}
                </p>
                <ul className="mt-10 grid gap-6 md:grid-cols-2">
                    {(Object.keys(platforms) as Platform[]).map((platform) => {
                        const Icon = icons[platform];
                        const release = releases.find(
                            (release) => release.platform === platform,
                        );

                        return (
                            <li
                                key={platform}
                                className="flex flex-col rounded-site-card bg-site-soft p-7 sm:p-9"
                            >
                                <Icon
                                    aria-hidden
                                    strokeWidth={1.6}
                                    className="size-9 text-site-accent"
                                />
                                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-site-heading">
                                    {platforms[platform]}
                                </h3>
                                <p className="mt-1">
                                    {app.requirements[platform]}
                                </p>
                                <p className="mt-1 mb-7">
                                    {release
                                        ? `Version ${release.version} · ${fileSize(release.size)}`
                                        : 'Coming soon'}
                                </p>
                                {release && (
                                    <Link
                                        href={download([slug, platform])}
                                        className="site-btn mt-auto self-start"
                                    >
                                        {platform === 'linux'
                                            ? 'Get the install command'
                                            : 'Download for Windows'}
                                        <Download aria-hidden />
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section
                id="how-it-works"
                className="mx-auto max-w-[1120px] scroll-mt-24 px-5 pb-20 sm:px-8 lg:pb-28"
            >
                <RisingTitle
                    className="site-title mb-12 text-[clamp(2rem,4vw,3.25rem)]"
                    text="A day in *the shop*"
                />
                <HowItWorks steps={app.steps} />
            </section>

            <section className="bg-site-soft py-20 lg:py-28">
                <dl className="mx-auto grid max-w-[1120px] gap-x-14 gap-y-10 px-5 sm:px-8 md:grid-cols-2">
                    {app.features.map(({ title, text }) => (
                        <Reveal
                            key={title}
                            className="border-t-2 border-site-accent pt-5"
                        >
                            <dt className="text-xl font-semibold tracking-[-0.02em] text-site-heading">
                                {title}
                            </dt>
                            <dd className="mt-2">{text}</dd>
                        </Reveal>
                    ))}
                </dl>
            </section>

            <section className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8 lg:py-28">
                <RisingTitle
                    className="site-title text-[clamp(2rem,4vw,3.25rem)]"
                    text="From trial to *full licence*"
                />
                <ol className="mt-10 grid gap-8 md:grid-cols-3">
                    {[
                        {
                            title: 'Download and enter your key',
                            text: `The ${app.trial_days} days start when you first enter the key in the app, not when you download it.`,
                        },
                        {
                            title: 'Use everything',
                            text: 'The trial is the complete app. What you record in it stays when you buy it.',
                        },
                        {
                            title: 'Contact us to buy',
                            text: 'We switch your key to a full licence. There is nothing to install again.',
                        },
                    ].map(({ title, text }, index) => (
                        <li key={title}>
                            <span
                                aria-hidden
                                className="grid size-10 place-items-center rounded-full bg-site-deep font-semibold text-site-on-deep-accent"
                            >
                                {index + 1}
                            </span>
                            <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-site-heading">
                                {title}
                            </h3>
                            <p className="mt-2">{text}</p>
                        </li>
                    ))}
                </ol>
                <p className="mt-10 max-w-[640px]">
                    If the trial ends before you buy, nothing is deleted. You
                    can still open, print and back up your records, and adding
                    new ones waits for the licence.
                </p>
                <PillLink href="/contact" className="mt-8">
                    Contact us to buy
                </PillLink>
            </section>
        </article>
    );
}

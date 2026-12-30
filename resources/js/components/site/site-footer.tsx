import { usePage } from '@inertiajs/react';
import { Mail } from 'lucide-react';
import Logo from '@/components/site/logo';
import { projects, services } from '@/data/site';
import { show } from '@/routes/work';

const columns = [
    {
        title: 'Company',
        links: [
            { label: 'Products', href: '/products' },
            { label: 'Desktop apps', href: '/apps' },
            { label: 'Customer account', href: '/account' },
            { label: 'Expertise', href: '/expertise' },
            { label: 'Industries', href: '/industries' },
            { label: 'Blog', href: '/blog' },
            { label: 'Contact', href: '/contact' },
            { label: 'How we work', href: '/#process' },
            { label: 'Questions', href: '/#questions' },
        ],
    },
    {
        title: 'Services',
        links: services.map(({ id, label }) => ({
            label,
            href: `/services#${id}`,
        })),
    },
    {
        title: 'Work',
        links: [
            ...projects.map(({ name, slug }) => ({
                label: name,
                href: show(slug).url,
            })),
            { label: 'All work', href: '/work' },
        ],
    },
];

export default function SiteFooter() {
    const { contactEmail } = usePage().props;

    return (
        <footer className="rounded-t-[40px] bg-site-deep text-site-on-deep-muted">
            <div className="mx-auto max-w-[1320px] px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
                <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
                    <div className="sm:col-span-3 lg:col-span-1">
                        <Logo full />
                        <p className="mt-6 max-w-[340px]">
                            System design, software development, SEO and
                            marketing from one team.
                        </p>
                        <a
                            href={`mailto:${contactEmail}`}
                            className="mt-5 inline-flex items-center gap-3 font-medium text-site-on-deep transition-colors duration-300 hover:text-site-on-deep-accent"
                        >
                            <Mail
                                aria-hidden
                                className="size-5 text-site-on-deep-accent"
                            />
                            {contactEmail}
                        </a>
                    </div>
                    {columns.map(({ title, links }) => (
                        <div key={title}>
                            <h2 className="font-semibold text-site-on-deep">
                                {title}
                            </h2>
                            <ul className="mt-4 grid gap-2.5">
                                {links.map(({ label, href }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            className="transition-colors duration-300 hover:text-site-on-deep-accent"
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-site-deep-line pt-6 text-sm">
                    <p>© {new Date().getFullYear()} SoftConverts</p>
                    <a
                        href="/privacy"
                        className="transition-colors duration-300 hover:text-site-on-deep-accent"
                    >
                        Privacy policy
                    </a>
                </div>
            </div>
        </footer>
    );
}

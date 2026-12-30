import { usePage } from '@inertiajs/react';
import PageIntro from '@/components/site/page-intro';

/**
 * Describes what this website really does with data. When the contact form,
 * the cookies or the hosting change, change this page with them.
 */
const sections = [
    {
        title: 'What you send us',
        paragraphs: [
            'The contact form asks for your name, your email address, the service you are interested in and a message. We store these and email them to our team, so that we can answer you. You also get one automatic email that confirms your message arrived.',
            'If you write to us by email instead, we keep that email like any other business correspondence.',
        ],
    },
    {
        title: 'Your customer account',
        paragraphs: [
            'To download a desktop app you make an account with your name, email address, phone number and, if you like, the name of your shop. We use it to give you your licence key, to help you, and to talk with you about buying the app.',
            'If you log in with Google, Google tells us your name, your email address and the number of your Google account. We do not see your Google password, and we do not read anything else in your account.',
            'For each download we keep the app, the version, the time, your IP address and your browser type, so that we know who uses which version.',
        ],
    },
    {
        title: 'What our desktop apps send',
        paragraphs: [
            'When you enter a licence key, and about once a day while the computer is online, the app sends us the key, the name of your shop, the name of the computer, an anonymous number that identifies it, its system and the app version. We use this to check the licence.',
            'Your sales, stock, customers and money never leave your computer.',
        ],
    },
    {
        title: 'What is recorded when you visit',
        paragraphs: [
            'While you use the website, our server keeps a short record of your visit that contains your IP address and browser type. We use it to keep the website secure and to stop automated messages. It is not used to build a profile of you.',
            'We do not use advertising or analytics trackers, and the fonts and pictures on this website come from our own server.',
        ],
    },
    {
        title: 'Cookies',
        paragraphs: [
            'The public website sets two cookies. One keeps your visit together while you move between pages, and one protects the forms against misuse. Both are needed for the website to work and expire after about two hours without activity. If you choose “Remember me” when you log in, a third cookie keeps you logged in on that computer until you log out.',
        ],
    },
    {
        title: 'Who else sees it',
        paragraphs: [
            'We do not sell your details or pass them on for marketing. The companies that host this website and deliver our email process them for us, because without them the website and our replies could not reach you.',
        ],
    },
    {
        title: 'How long we keep it',
        paragraphs: [
            'We keep your account, downloads and licence keys while you use our apps, and records of payments for as long as the law requires.',
            'We keep your message for as long as we need it to answer you and, if we work together, for as long as that work and our legal duties require. You can ask us to delete it earlier.',
        ],
    },
];

export default function Privacy() {
    const { contactEmail } = usePage().props;

    return (
        <>
            <PageIntro
                page="Privacy policy"
                title="Privacy policy"
                text="What we store when you visit this website or write to us, why we need it, and how to have it removed."
            >
                <p>Last updated 30 December 2026</p>
            </PageIntro>

            <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 lg:py-24">
                {sections.map(({ title, paragraphs }) => (
                    <section
                        key={title}
                        className="grid gap-x-8 gap-y-4 border-t border-site-line py-10 lg:grid-cols-12 lg:py-14"
                    >
                        <h2 className="site-title text-[clamp(1.5rem,2.4vw,2rem)] lg:col-span-4">
                            {title}
                        </h2>
                        <div className="grid max-w-[680px] gap-5 text-lg lg:col-span-8 lg:col-start-5">
                            {paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                ))}
                <section className="grid gap-x-8 gap-y-4 border-y border-site-line py-10 lg:grid-cols-12 lg:py-14">
                    <h2 className="site-title text-[clamp(1.5rem,2.4vw,2rem)] lg:col-span-4">
                        Your choices
                    </h2>
                    <p className="max-w-[680px] text-lg lg:col-span-8 lg:col-start-5">
                        You can ask for a copy of what we hold about you, have
                        it corrected or have it deleted. Write to{' '}
                        <a
                            href={`mailto:${contactEmail}`}
                            className="font-medium text-site-heading underline underline-offset-4"
                        >
                            {contactEmail}
                        </a>{' '}
                        from the address you used, so that we know the request
                        is yours.
                    </p>
                </section>
            </div>
        </>
    );
}

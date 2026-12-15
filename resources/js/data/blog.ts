import type { Shot } from '@/data/site';
import { estateCamp, sds } from '@/data/site';

export type PostSection = {
    heading?: string;
    paragraphs?: string[];
    list?: { title?: string; text: string }[];
    /** A screenshot that shows what the section describes. */
    shot?: Shot;
};

export type Post = {
    /** Also listed in routes/web.php, which decides which articles open. */
    slug: string;
    title: string;
    /** The end of the title, shown in gold. */
    accent: string;
    summary: string;
    topic: string;
    /** The screen on its card in the list. */
    cover: Shot;
    /** Year, month and day. */
    date: string;
    sections: PostSection[];
};

/** The newest article comes first and gets the large card. */
export const posts: Post[] = [
    {
        slug: 'when-a-spreadsheet-is-no-longer-enough',
        title: 'When a spreadsheet is no longer enough',
        accent: 'no longer enough',
        summary:
            'A spreadsheet is a good place to start. These five signs show that the work has outgrown it.',
        topic: 'Business systems',
        cover: estateCamp.cover,
        date: '2026-12-15',
        sections: [
            {
                paragraphs: [
                    'Many businesses run on spreadsheets, and for a while that is the right choice. A spreadsheet costs nothing to set up, everyone knows how to use it, and you can change it in a minute.',
                    'The trouble comes later, and it comes quietly. Nobody decides to run a company from eleven files. It happens one tab at a time.',
                ],
            },
            {
                heading: 'Five signs to look for',
                list: [
                    {
                        title: 'Two versions.',
                        text: 'Two people have different copies of the same file, and both are partly right.',
                    },
                    {
                        title: 'Copying.',
                        text: 'Part of someone’s job is moving figures from one sheet to another.',
                    },
                    {
                        title: 'Missed dates.',
                        text: 'A payment or renewal was late because the date sat in a cell nobody opened.',
                    },
                    {
                        title: 'No history.',
                        text: 'A number changed, and you cannot tell who changed it or when.',
                    },
                    {
                        title: 'No privacy.',
                        text: 'Anyone who can open the file can read all of it, salaries included.',
                    },
                ],
            },
            {
                paragraphs: [
                    'One of these is an annoyance. If you recognise three or more, you are already paying for a better system, in hours instead of money.',
                ],
            },
            {
                heading: 'What changes with software',
                paragraphs: [
                    'We built EstateCamp for companies that house workers, where rooms were often in a spreadsheet, rent in a register and cheque dates in a notebook.',
                    'Now each record exists once. A room is linked to its tenant, the tenant to a contract, and the contract to its cheques. When one changes, the others agree, and a reminder goes out before a date arrives.',
                ],
                shot: estateCamp.gallery[1],
            },
            {
                heading: 'When to keep the spreadsheet',
                paragraphs: [
                    'If one person owns the file, or you are still working out how the process should run, keep it. Software fixes a process in place, so wait until you have one you are happy with.',
                ],
            },
            {
                heading: 'A first step that costs nothing',
                paragraphs: [
                    'Choose the one sheet that causes the most trouble. Write down who fills it in, who reads it and what goes wrong. That page is enough to start a useful conversation about software, with us or with anyone else.',
                ],
            },
        ],
    },
    {
        slug: 'let-ai-prepare-the-paperwork',
        title: 'Let AI prepare the paperwork, then check it',
        accent: 'then check it',
        summary:
            'How we built ECScout, the assistant in EstateCamp, and why it saves nothing until a person approves it.',
        topic: 'AI assistants',
        cover: estateCamp.gallery[0],
        date: '2026-12-15',
        sections: [
            {
                paragraphs: [
                    'An AI assistant can read a message, find the right record and fill in a form in seconds. It can also be wrong, and it sounds just as sure when it is.',
                    'Both facts shaped ECScout, the assistant inside our property management software.',
                ],
            },
            {
                heading: 'Looking is safe, changing is not',
                paragraphs: [
                    'We split the work in two. Looking something up changes nothing, so ECScout answers straight away. Ask which invoices are overdue and you get the list.',
                    'Anything that would change a record is different. Contracts, payments and quotations are only ever prepared as drafts.',
                ],
            },
            {
                heading: 'The approval step',
                paragraphs: [
                    'Say a client pays by bank transfer. You tell ECScout who paid and how much. It finds the open invoice, matches the transfer to it and shows you the payment it is about to record.',
                    'You check the amount, the date and the invoice. Then you approve it, or say what to change. Until you do, nothing is saved.',
                ],
                shot: estateCamp.gallery[0],
            },
            {
                heading: 'If you are planning an assistant',
                list: [
                    {
                        title: 'Start with questions.',
                        text: 'Let it look things up before you let it change anything.',
                    },
                    {
                        title: 'Match the person’s access.',
                        text: 'It should never show someone a record they could not open themselves.',
                    },
                    {
                        title: 'Make drafts easy to check.',
                        text: 'Show the few values that matter, not a paragraph about them.',
                    },
                    {
                        title: 'Decide what happens when it is unsure.',
                        text: 'In our poultry supply system, a WhatsApp order that cannot be read waits for a person.',
                    },
                ],
            },
            {
                heading: 'Where it is worth it',
                paragraphs: [
                    'Look for work that is repeated every day, follows a pattern and takes longer to type than to check. Recording payments fits. Deciding whether to give a client more time does not, and that decision should stay with you.',
                ],
            },
        ],
    },
    {
        slug: 'plan-seo-before-you-build',
        title: 'Plan your SEO before you build',
        accent: 'before you build',
        summary:
            'How easily people find your website depends on decisions made while it is being built. These are the ones to make early.',
        topic: 'SEO',
        cover: sds.cover,
        date: '2026-12-15',
        sections: [
            {
                paragraphs: [
                    'SEO is often booked after launch, when the website is finished and nobody can find it. By then the fixes cost more, because they concern how the site is organised and not only the words on it.',
                ],
            },
            {
                heading: 'Start with what people ask',
                paragraphs: [
                    'List the questions customers ask you on the phone. Each question that needs its own answer deserves its own page.',
                    'For SDS Real Estate, off-plan homes, labour accommodation, commercial space and property management each have their own page. Someone looking for a labour camp does not search for “property services”.',
                ],
                shot: sds.gallery[0],
            },
            {
                heading: 'Decisions to make early',
                list: [
                    {
                        title: 'Addresses.',
                        text: 'Short, readable page addresses that will not change later.',
                    },
                    {
                        title: 'Headings.',
                        text: 'One main heading on each page that says what the page is about.',
                    },
                    {
                        title: 'Speed.',
                        text: 'Image sizes and scripts are easy to control at the start and hard to cut back later.',
                    },
                    {
                        title: 'Phones.',
                        text: 'Google reads the mobile version of your pages, so design that one with the same care.',
                    },
                    {
                        title: 'Old links.',
                        text: 'If you are replacing a website, list its addresses and send each one to the right new page.',
                    },
                ],
            },
            {
                heading: 'What can wait',
                paragraphs: [
                    'Articles, campaigns and links from other websites come next, once there is a sound site for them to point to.',
                    'Be patient with the results. A new site can take months to settle in search, and nobody can promise you a position. What you control is whether your pages are ready when people start looking.',
                ],
            },
        ],
    },
    {
        slug: 'before-you-ask-for-a-quote',
        title: 'What to write down before you ask for a quote',
        accent: 'ask for a quote',
        summary:
            'You do not need a technical document. One page with these five answers gets you a clearer price and fewer surprises.',
        topic: 'Planning',
        cover: estateCamp.gallery[3],
        date: '2026-12-15',
        sections: [
            {
                paragraphs: [
                    'Ask three companies to price “a management system” and you will get three very different numbers. None of them has to be wrong. Each company has guessed what you mean.',
                    'You can remove most of the guessing with one page of plain writing.',
                ],
            },
            {
                heading: 'Five answers that help',
                list: [
                    {
                        title: 'What happens today?',
                        text: 'Describe one normal day from start to finish, including the parts done on paper or WhatsApp.',
                    },
                    {
                        title: 'Who will use it?',
                        text: 'List the roles, roughly how many people are in each, and what each one must not see.',
                    },
                    {
                        title: 'What goes wrong?',
                        text: 'The lost order, the late payment, the report that takes two days to prepare.',
                    },
                    {
                        title: 'What must it connect to?',
                        text: 'Accounting software, a payment provider, a website you want to keep.',
                    },
                    {
                        title: 'What would make it worth the money?',
                        text: 'Name one result you could check six months after launch.',
                    },
                ],
            },
            {
                heading: 'What you can leave out',
                paragraphs: [
                    'You do not have to choose the technology, draw the screens or list every button. Those decisions belong to the design stage, and making them too early can rule out a simpler answer.',
                ],
            },
            {
                heading: 'Say what you can spend, and when',
                paragraphs: [
                    'If you have a budget, share it. It helps decide what to build first and what can wait. The same goes for a date that cannot move, such as the start of a season or the end of a contract.',
                ],
            },
            {
                heading: 'What you should get back',
                paragraphs: [
                    'A good reply begins with questions. After that, expect a plan you can read: the main parts of the system, the order they will be built in, and what you can try at each stage. If a quote is a single number with no plan behind it, ask what it covers.',
                ],
            },
        ],
    },
];

/** The title with its ending marked for gold, as RisingTitle expects it. */
export const markedTitle = ({ title, accent }: Post) =>
    title.replace(accent, `*${accent}*`);

const WORDS_A_MINUTE = 220;

export function readingTime({ sections }: Post) {
    const words = sections
        .flatMap(({ heading = '', paragraphs = [], list = [] }) => [
            heading,
            ...paragraphs,
            ...list.map(({ title = '', text }) => `${title} ${text}`),
        ])
        .join(' ')
        .split(/\s+/).length;

    return `${Math.ceil(words / WORDS_A_MINUTE)} min read`;
}

export const postDate = ({ date }: Post) =>
    new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    });

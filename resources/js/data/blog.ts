import content from '@/data/content.json';
import type { Shot } from '@/data/site';
import { estateCamp, poultry, sds } from '@/data/site';

export type PostSection = {
    heading?: string;
    paragraphs?: string[];
    list?: { title?: string; text: string }[];
    /** A screenshot that shows what the section describes. */
    shot?: Shot;
};

export type Post = (typeof content.posts)[number] & {
    /** The end of the title, shown in gold. */
    accent: string;
    /** The screen on its card in the list. */
    cover: Shot;
    sections: PostSection[];
};

/**
 * The picture and text of each article. Its title, summary, topic and date are
 * in content.json, which the server also reads for routes and search engines.
 */
const articles: Record<string, Pick<Post, 'accent' | 'cover' | 'sections'>> = {
    'take-orders-on-whatsapp': {
        accent: 'without losing any',
        cover: poultry.gallery[0],
        sections: [
            {
                paragraphs: [
                    'For many suppliers the order book is a chat. Customers like it, because a message takes ten seconds and needs no login. The office pays for it later, when someone scrolls back through the day to work out who ordered what.',
                    'Asking customers to fill in a form instead rarely works. For Abbasi Poultry Services we left the habit alone and changed what happens to the message.',
                ],
            },
            {
                heading: 'The number says who is writing',
                paragraphs: [
                    'Each sender is recognised by their phone number. A message from a vendor holds the rates of the day. A message from a customer holds an order. Both go straight to the right list.',
                    'When an unknown number sends an order, a new customer is created and the order waits for someone to check it.',
                ],
                shot: poultry.gallery[0],
            },
            {
                heading: 'Never let the system guess',
                paragraphs: [
                    'Some messages cannot be read with certainty, such as a quantity without a product. A wrong order costs more than a slow one, so these messages go on a short list for a person. Everything else is already done by the time they open it.',
                ],
            },
            {
                heading: 'What to prepare',
                list: [
                    {
                        title: 'One number.',
                        text: 'Orders sent to three different phones cannot be collected in one place.',
                    },
                    {
                        title: 'A message to copy.',
                        text: 'Give customers an example. Most will follow it, because it is quicker than writing their own.',
                    },
                    {
                        title: 'A list for doubtful messages.',
                        text: 'Decide who looks at it, and how often.',
                    },
                    {
                        title: 'A way to type an order in.',
                        text: 'Some customers will always call, and their orders belong in the same list.',
                    },
                ],
            },
            {
                heading: 'What you gain',
                paragraphs: [
                    'An order from WhatsApp now looks like any other order. It has a customer, a driver, an amount and a status, so the evening starts with a list instead of a search.',
                ],
                shot: poultry.steps![1].shot,
            },
            {
                heading: 'When to leave it as it is',
                paragraphs: [
                    'This works when customers order the same few things again and again. If every order needs a discussion, keep talking to people and record what you agreed.',
                ],
            },
        ],
    },
    'who-should-see-what': {
        accent: 'in your system',
        cover: estateCamp.gallery[2],
        sections: [
            {
                paragraphs: [
                    'A shared file has one lock. Whoever can open it can read everything, from the price you pay a supplier to the salary of the person at the next desk.',
                    'Software can do better, but only if someone decides who may open what. That decision belongs to you and not to the developer, and it fits on one page.',
                ],
            },
            {
                heading: 'Start with jobs, not names',
                paragraphs: [
                    'People come and go, while the jobs stay. List the jobs first and write down what each one opens. These are the four in the system we built for Abbasi Poultry Services:',
                ],
                list: [
                    {
                        title: 'Owner.',
                        text: 'Everything, including staff logins and the record of who changed what.',
                    },
                    {
                        title: 'Manager.',
                        text: 'Rates, purchases, orders, drivers, stock, payments and reports.',
                    },
                    {
                        title: 'Cashier.',
                        text: 'Payments and reports. Customer details can be read but not changed.',
                    },
                    {
                        title: 'Driver.',
                        text: 'Only their own pickups and deliveries, on a phone.',
                    },
                ],
            },
            {
                heading: 'Then ask where',
                paragraphs: [
                    'The same job can exist in several places. In EstateCamp an area manager sees the camps given to them, and a camp boss sees only their own. If you have branches, shops or sites, write the place next to the job.',
                ],
            },
            {
                heading: 'Reading and changing are two questions',
                paragraphs: [
                    'Someone may need to see a balance without being able to correct it. Ask both questions for every page. Where a figure can be corrected, let the system note who did it and why.',
                ],
            },
            {
                heading: 'Include the assistant',
                paragraphs: [
                    'An AI assistant needs the same limits as the person using it. ECScout works with the access of whoever is asking, so it cannot show a camp that person could not open.',
                ],
                shot: estateCamp.gallery[0],
            },
            {
                heading: 'Start strict',
                paragraphs: [
                    'Opening one more page for someone who needs it takes a minute. Closing a page they have already seen is an awkward conversation. When in doubt, begin with less.',
                ],
            },
        ],
    },
    'plan-for-two-languages': {
        accent: 'from the start',
        cover: poultry.gallery[1],
        sections: [
            {
                paragraphs: [
                    'EstateCamp works in English and Arabic, and Abbasi Poultry Services in English and Urdu. In both, each person picks a language and the whole app follows.',
                    'Adding the second language at the end means opening every screen again, because the words are only part of what changes.',
                ],
            },
            {
                heading: 'The page turns around',
                paragraphs: [
                    'Arabic and Urdu are read from right to left, and the layout has to follow. The menu moves to the other side, tables begin on the right, and an arrow that meant “next” now points back.',
                    'Screens that are built with a start and an end, instead of a left and a right, turn by themselves. This costs little on the first day and a lot after a year.',
                ],
                shot: poultry.gallery[1],
            },
            {
                heading: 'Decisions to make early',
                list: [
                    {
                        title: 'Who chooses.',
                        text: 'The language should belong to the person and not to the company. Two colleagues can then read the same order in two languages.',
                    },
                    {
                        title: 'What stays as written.',
                        text: 'Names, notes and messages keep the language they were typed in.',
                    },
                    {
                        title: 'Which records use one language.',
                        text: 'Exported files and the record of changes are easier to compare when they all look the same.',
                    },
                    {
                        title: 'What happens to a missing word.',
                        text: 'Show the English one until the translation is ready, so that nobody faces an empty button.',
                    },
                ],
            },
            {
                heading: 'Let the users read it first',
                paragraphs: [
                    'A correct translation can still be the wrong word. A cashier or a driver has their own name for the things they handle every day. Ask them to read the screens before launch, and use the words they use.',
                ],
            },
            {
                heading: 'When one language is enough',
                paragraphs: [
                    'If everyone who will use the system is comfortable in English, start with English. Build the screens so that they can turn, and add the second language when somebody needs it.',
                ],
            },
        ],
    },
    'when-a-spreadsheet-is-no-longer-enough': {
        accent: 'no longer enough',
        cover: estateCamp.cover,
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
    'let-ai-prepare-the-paperwork': {
        accent: 'then check it',
        cover: estateCamp.gallery[0],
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
    'plan-seo-before-you-build': {
        accent: 'before you build',
        cover: sds.cover,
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
    'before-you-ask-for-a-quote': {
        accent: 'ask for a quote',
        cover: estateCamp.gallery[3],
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
};

/** The newest article comes first and gets the large card. */
export const posts: Post[] = content.posts.map((post) => ({
    ...post,
    ...articles[post.slug],
}));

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

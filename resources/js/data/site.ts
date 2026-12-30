import {
    Bird,
    Building2,
    ChartSpline,
    CodeXml,
    House,
    Network,
    Search,
    Sparkles,
    Stethoscope,
    Store,
} from 'lucide-react';
import content from '@/data/content.json';

export type Shot = {
    src: string;
    alt: string;
    height: number;
    /** A picture of phones, so it gets no browser window around it. */
    phones?: boolean;
};

export type WorkStep = { title: string; text: string; shot: Shot };

export type Project = (typeof content.projects)[number] & {
    kind: string;
    industry: string;
    region: string;
    languages?: string;
    /** Left out when there is only a private login page. */
    url?: string;
    challenge: string;
    solution: string;
    features: { title: string; text: string }[];
    /** How it works, one screen at a time. */
    steps?: WorkStep[];
    cover: Shot;
    gallery: Shot[];
};

export const SHOT_WIDTH = 1600;

const shot = (name: string, alt: string, height = 976): Shot => ({
    src: `/images/work/${name}.webp`,
    alt,
    height,
});

const campShot = (name: string, alt: string) =>
    shot(`estatecamp-${name}`, alt, 925);

const poultryShot = (name: string, alt: string) =>
    shot(`poultry-${name}`, alt, 925);

const deskShot = (name: string, alt: string) =>
    shot(`soft-stationery-${name}`, alt, 925);

/** The name, headline and summary of each project are in content.json. */
const details: Record<
    string,
    Omit<Project, keyof (typeof content.projects)[number]>
> = {
    estatecamp: {
        kind: 'Property management software',
        industry: 'Staff accommodation',
        region: 'United Arab Emirates',
        languages: 'English and Arabic',
        url: 'https://estatecamp.com',
        challenge:
            'Companies that run staff accommodation often keep rooms in spreadsheets, rent in registers and cheque dates in a notebook. Every camp has its own copy, and the copies disagree.',
        solution:
            'EstateCamp puts every camp in one place. Each person sees only the camps and pages they are allowed to open, in English or Arabic, and reminders go out before a cheque or contract date arrives.',
        features: [
            {
                title: 'Cheques tracked to the day they clear',
                text: 'Post-dated cheques from clients and to landlords, with what to deposit today and what has bounced.',
            },
            {
                title: 'An assistant that asks first',
                text: 'ECScout looks things up and prepares contracts, payments and quotations. It saves nothing until someone approves it.',
            },
            {
                title: 'English and Arabic',
                text: 'The whole app works in both languages, with Arabic laid out right to left.',
            },
            {
                title: 'Access set page by page',
                text: 'Area managers see their camps, camp bosses see their own, and the office decides who can change what.',
            },
            {
                title: 'Quotes that become contracts',
                text: 'Send an accommodation quote, see when the client opens it, and turn it into a contract once it is accepted.',
            },
            {
                title: 'Maintenance that does not wait',
                text: 'Repairs, service contracts and pest control visits in one list, with an alert before each one falls due.',
            },
        ],
        steps: [
            {
                title: 'Send the quote',
                text: 'The client reads it online. You see when it was opened, for how long, and when it is accepted.',
                shot: campShot(
                    'quotation',
                    'An accepted accommodation quote with its activity history',
                ),
            },
            {
                title: 'Sign the contract',
                text: 'An accepted quote turns into a contract with its rooms, its deposit and a date for every cheque.',
                shot: campShot(
                    'contract',
                    'A tenancy contract with its payment schedule',
                ),
            },
            {
                title: 'Follow every cheque',
                text: 'See what to deposit today, what is at the bank and what has bounced, for clients and for landlords.',
                shot: campShot(
                    'cheques',
                    'Cheque list showing deposited, cleared and bounced cheques',
                ),
            },
            {
                title: 'Ask ECScout',
                text: 'Tell it who paid. It finds the open invoice, prepares the payment and waits for your approval.',
                shot: campShot(
                    'assistant',
                    'ECScout assistant preparing a payment and waiting for approval',
                ),
            },
            {
                title: 'Talk to the camps',
                text: 'A camp boss reports a problem with a photo, and the office answers where everyone can find it later.',
                shot: campShot(
                    'chat',
                    'Team chat in which a camp boss reports a broken air conditioner',
                ),
            },
            {
                title: 'See where you stand',
                text: 'Occupancy, rent collected and overdue invoices for every camp are on the first page after you log in.',
                shot: campShot(
                    'dashboard',
                    'EstateCamp dashboard with occupancy, rent roll and a collections chart',
                ),
            },
        ],
        cover: campShot(
            'dashboard',
            'EstateCamp dashboard with occupancy, rent roll and a collections chart',
        ),
        gallery: [
            campShot(
                'assistant',
                'ECScout assistant preparing a payment and waiting for approval',
            ),
            campShot(
                'cheques',
                'Cheque list showing deposited, cleared and bounced cheques',
            ),
            campShot(
                'contract',
                'A tenancy contract with its payment schedule',
            ),
            campShot(
                'quotation',
                'An accommodation quote with its activity history',
            ),
        ],
    },
    'soft-stationery': {
        kind: 'Shop management software for Windows and Ubuntu',
        industry: 'Shops and retail',
        region: 'Pakistan',
        challenge:
            'A shop that sells books, uniforms, sports items and gas often keeps a register for each. Nobody can say quickly what is in stock, who still has to pay, or what the day really earned.',
        solution:
            'Soft Stationery keeps the whole shop on one computer. Every sale updates the stock, the customer’s balance and the day’s profit, and a backup is written by itself. It keeps working when the internet does not.',
        features: [
            {
                title: 'Sales at the counter',
                text: 'Scan a barcode or type a name, take the money and print a receipt or a full invoice.',
            },
            {
                title: 'Uniforms and shoes by size',
                text: 'Each size has its own stock, so you see at once which ones are nearly finished.',
            },
            {
                title: 'Gas cylinders, full and empty',
                text: 'Cylinders received and sold each day, and the ones that customers still have to bring back.',
            },
            {
                title: 'Stock with its real cost',
                text: 'Record each delivery with its supplier and date. The cost, and so the profit, follows by itself.',
            },
            {
                title: 'Who has to pay, and when',
                text: 'Credit sales, part payments and lent items in one list, with the late ones marked.',
            },
            {
                title: 'A backup you do not think about',
                text: 'A copy is written after every change. On a new computer, one button brings the whole shop back.',
            },
        ],
        steps: [
            {
                title: 'Receive the stock',
                text: 'Enter what came in, from whom and at what cost. Products that run low can be added with one button.',
                shot: deskShot(
                    'receive',
                    'A delivery being entered with pieces, cost and sale price',
                ),
            },
            {
                title: 'Sell',
                text: 'Books, a shirt in the right size and a gas cylinder can all be on the same bill.',
                shot: deskShot(
                    'sale',
                    'New sale screen with products on the left and the bill on the right',
                ),
            },
            {
                title: 'Follow what is owed',
                text: 'See who took something on credit, what is late, and record a payment when it arrives.',
                shot: deskShot(
                    'borrowed',
                    'List of customers with items to return or money to pay',
                ),
            },
            {
                title: 'Close the day',
                text: 'Sales, profit, expenses and cash on one page, ready to print or save.',
                shot: deskShot(
                    'summary',
                    'Daily summary with sales, profit, expenses and cash',
                ),
            },
        ],
        cover: deskShot(
            'home',
            'Soft Stationery home screen with sales, profit, stock and a chart of the last 14 days',
        ),
        gallery: [
            deskShot('sizes', 'Uniforms and shoes with the stock of each size'),
            deskShot('gas', 'Gas cylinders received, sold, full and empty'),
            deskShot('reports', 'Sales report for each day of a month'),
            deskShot('backup', 'Backup page with the saved copies'),
        ],
    },
    'abbasi-poultry': {
        kind: 'Poultry supply management software',
        industry: 'Food supply',
        region: 'Pakistan',
        languages: 'English and Urdu',
        challenge:
            'Poultry prices change every day. Rates and orders arrive as messages, and drivers carry both birds and cash. By evening someone has to work out who bought what, who paid, and what is left.',
        solution:
            'The system follows the working day. It reads rates and orders from WhatsApp, gives each driver a task list on their phone, and updates stock and balances with every delivery.',
        features: [
            {
                title: 'Rates and orders from WhatsApp',
                text: 'Vendors send their rates and customers send their orders as messages. Anything unclear waits for a person to check it.',
            },
            {
                title: 'A task list for each driver',
                text: 'Drivers see what to collect, where to deliver and how much money to take.',
            },
            {
                title: 'Payments matched to deliveries',
                text: 'Full and part payments are recorded against the delivery they belong to, so each balance can be explained.',
            },
            {
                title: 'Stock in the warehouse and on the road',
                text: 'Birds still out with drivers stay on the list until they are returned or written off as a loss.',
            },
            {
                title: 'A screen for each job',
                text: 'The owner, the manager, the cashier and the drivers each open only the pages their work needs.',
            },
            {
                title: 'Reports that close the day',
                text: 'Deliveries, collections and profit for a day, a week or a month, ready to print or open in Excel.',
            },
        ],
        steps: [
            {
                title: 'Compare the rates',
                text: 'Vendor rates for the day are sorted with the lowest on top, next to the vendors who still need a call.',
                shot: poultryShot(
                    'rates',
                    'Vendor rates sorted from the lowest, with vendors still to call',
                ),
            },
            {
                title: 'Take the orders',
                text: 'Orders from WhatsApp and the office share one list, with what is delivered and what is not paid yet.',
                shot: poultryShot(
                    'orders',
                    'Customer orders for the day with driver, amount and status',
                ),
            },
            {
                title: 'Plan what to buy',
                text: 'The plan sets orders against stock, so you buy what is missing and send the pickups to drivers.',
                shot: poultryShot(
                    'plan',
                    'Purchase plan comparing what was ordered with stock and pickups',
                ),
            },
            {
                title: 'Send the drivers out',
                text: 'On their phone, drivers mark each pickup and delivery and enter the money they receive.',
                shot: {
                    ...poultryShot(
                        'driver',
                        'Three phone screens: the driver’s tasks, a delivery and the form to mark it delivered',
                    ),
                    phones: true,
                },
            },
            {
                title: 'Collect the money',
                text: 'See who owes you, how old the debt is, and what was received today by the cashier and the drivers.',
                shot: poultryShot(
                    'payments',
                    'Payments page showing money owed, its age and money received today',
                ),
            },
            {
                title: 'Count the stock',
                text: 'The warehouse page shows what came in, what went out and what is still on the vehicles.',
                shot: poultryShot(
                    'warehouse',
                    'Warehouse stock for broiler, breeder and layer birds',
                ),
            },
        ],
        cover: poultryShot(
            'dashboard',
            'Abbasi Poultry Services dashboard with the steps of the day, sales and money owed',
        ),
        gallery: [
            poultryShot(
                'whatsapp',
                'WhatsApp page with a message that needs checking and ready-made templates',
            ),
            poultryShot(
                'urdu',
                'The orders page in Urdu, laid out right to left',
            ),
            poultryShot(
                'trips',
                'A trip with its driver, vehicle, pickups and deliveries',
            ),
            poultryShot(
                'report',
                'Summary report with sales, purchases, expenses and profit',
            ),
        ],
    },
    'sds-real-estate': {
        kind: 'Property website and admin panel',
        industry: 'Real estate',
        region: 'Dubai, United Arab Emirates',
        url: 'https://sdsrealestate.ae',
        challenge:
            'SDS sells, rents and manages everything from villas to labour camps. Buyers, tenants and landlords needed different answers from the same website.',
        solution:
            'The home page opens with a property search. Each service has its own page, every listing has an enquiry form, and the team adds, edits and publishes properties without a developer.',
        features: [
            {
                title: 'Search from the first screen',
                text: 'Visitors filter by sale or rent, property type, budget and location.',
            },
            {
                title: 'Listings the agency controls',
                text: 'Photos, details and a publish switch, all in the admin panel.',
            },
            {
                title: 'Enquiries in one list',
                text: 'Every form on the site lands in the admin panel, ready to follow up.',
            },
            {
                title: 'A page for each service',
                text: 'Off-plan, labour accommodation, commercial and management pages give search engines something specific to find.',
            },
            {
                title: 'The details buyers ask for',
                text: 'Each property has its own page with price, size, floor plan, payment plan and a map.',
            },
            {
                title: 'Nothing left unanswered',
                text: 'The team marks each enquiry as handled, so everyone can see which ones still need a reply.',
            },
        ],
        cover: shot(
            'sds-home',
            'SDS Real Estate home page with a property search over an aerial view of Dubai',
        ),
        gallery: [
            shot(
                'sds-service-list',
                'SDS services page listing off-plan, resale and labour accommodation',
            ),
            shot('sds-about', 'SDS about page with the office at dusk'),
        ],
    },
    'medz-solutions': {
        kind: 'Healthcare website and content system',
        industry: 'Healthcare',
        region: 'United States',
        url: 'https://medzsolutions.com',
        challenge:
            'Billing, coding and credentialing are hard to explain, and the people buying them are busy running a medical practice.',
        solution:
            'Each service has a plain-language page that leads to a booking form. Articles, job openings and applications are handled in an admin panel built for the team.',
        features: [
            {
                title: 'Booking on the home page',
                text: 'Practices pick a date and speciality and send their request in one short form.',
            },
            {
                title: 'Blog and resources',
                text: 'The team writes and publishes its own articles.',
            },
            {
                title: 'Careers with applications',
                text: 'Candidates apply online with a resume, and the team reviews them in the admin panel.',
            },
            {
                title: 'Cookie consent on record',
                text: 'Visitor choices are stored and can be exported when needed.',
            },
            {
                title: 'Articles on schedule',
                text: 'The team writes when it has time and picks the day each article goes live.',
            },
            {
                title: 'A partner programme',
                text: 'Affiliates apply on the website, and their applications wait in the admin panel next to the others.',
            },
        ],
        cover: shot(
            'medz-home',
            'Medz-Solutions home page with two clinicians and a call to book a review',
        ),
        gallery: [
            shot('medz-services', 'Medz-Solutions services page'),
            shot('medz-contact', 'Medz-Solutions contact page'),
        ],
    },
};

export const projects: Project[] = content.projects.map((project) => ({
    ...project,
    ...details[project.slug],
}));

export const [estateCamp, poultry, softStationery, sds, medz] = projects;

export const showcase = [
    {
        label: 'EstateCamp',
        icon: Building2,
        caption: 'Property management software',
        project: estateCamp,
        shot: estateCamp.cover,
    },
    {
        label: 'Abbasi Poultry',
        icon: Bird,
        caption: 'Poultry supply management software',
        project: poultry,
        shot: poultry.cover,
    },
    {
        label: 'Soft Stationery',
        icon: Store,
        caption: 'Desktop app for shops',
        project: softStationery,
        shot: softStationery.cover,
    },
    {
        label: 'SDS Real Estate',
        icon: House,
        caption: 'Property website and admin panel',
        project: sds,
        shot: sds.cover,
    },
    {
        label: 'ECScout AI',
        icon: Sparkles,
        caption: 'The AI assistant inside EstateCamp',
        project: estateCamp,
        shot: estateCamp.gallery[0],
    },
    {
        label: 'Medz-Solutions',
        icon: Stethoscope,
        caption: 'Healthcare website and content system',
        project: medz,
        shot: medz.cover,
    },
];

/** Software of our own making, shown on the products page and in the menu. */
export const products = [
    {
        id: 'estatecamp',
        name: estateCamp.name,
        kind: estateCamp.kind,
        title: estateCamp.headline,
        text: estateCamp.solution,
        points: [
            'Rooms, quotes, contracts and payments in one place',
            'Cheques tracked to the day they clear',
            'Maintenance with an alert before it falls due',
            'English and Arabic, with access set page by page',
        ],
        shot: estateCamp.cover,
        project: estateCamp,
    },
    {
        id: 'ecscout',
        name: 'ECScout AI',
        kind: 'The AI assistant inside EstateCamp',
        title: 'An assistant that asks first',
        text: 'Ask a question, or tell it what happened. ECScout finds the record and prepares the paperwork, then waits for your approval.',
        points: [
            'Answers questions about rooms, cheques and invoices',
            'Prepares contracts, payments and quotations',
            'Sees only what the person asking may open',
            'Saves nothing until someone approves it',
        ],
        shot: estateCamp.gallery[0],
        project: estateCamp,
    },
    {
        id: 'abbasi-poultry',
        name: poultry.name,
        kind: poultry.kind,
        title: poultry.headline,
        text: poultry.solution,
        points: [
            'Rates and orders read from WhatsApp',
            'A phone app with each driver’s tasks',
            'Payments matched to deliveries',
            'English and Urdu',
        ],
        shot: poultry.cover,
        project: poultry,
        steps: poultry.steps,
    },
    {
        id: 'soft-stationery',
        name: softStationery.name,
        kind: softStationery.kind,
        title: softStationery.headline,
        text: softStationery.solution,
        points: [
            'Sales, stock, credit and profit together',
            'Uniforms by size and gas by the cylinder',
            'Works without the internet',
            'Free to try for 7 days',
        ],
        shot: softStationery.cover,
        project: softStationery,
        /** Has its own page with the download. */
        app: 'soft-stationery',
    },
];

export const services = [
    {
        id: 'system-design',
        label: 'System design',
        icon: Network,
        result: 'A system plan and screens you can comment on',
        title: 'Plan the system before anyone writes code',
        text: 'We map who will use the system, what they record and what it must connect to. You get a plan you can read and question before development starts.',
        points: [
            {
                title: 'Architecture',
                text: 'Which parts the system needs, how they work together, and where they run as you grow.',
            },
            {
                title: 'Database design',
                text: 'How your records are stored and linked, so reports add up and nothing is typed twice.',
            },
            {
                title: 'APIs and integrations',
                text: 'How the system exchanges data with the tools you already use, such as WhatsApp.',
            },
        ],
        cta: 'Discuss your system',
    },
    {
        id: 'development',
        label: 'Development',
        icon: CodeXml,
        result: 'A working part to try at every stage',
        title: 'Build the product your team will use every day',
        text: 'Web and mobile apps, admin panels, websites and AI assistants, designed and built by the same people.',
        points: [
            {
                title: 'Web and mobile apps',
                text: 'The system your team works in all day, in the office or on the road.',
            },
            {
                title: 'Admin panels',
                text: 'Add, edit and publish your own content without calling a developer.',
            },
            {
                title: 'AI assistants',
                text: 'Records found and documents prepared, with a person approving each one.',
            },
        ],
        cta: 'Discuss your product',
    },
    {
        id: 'seo',
        label: 'SEO',
        icon: Search,
        result: 'Pages that search engines can read and rank',
        title: 'Get found by people already searching',
        text: 'Fast pages, clean structure and content that answers real questions. We build this in from the start.',
        points: [
            {
                title: 'Technical SEO',
                text: 'Titles, structured data, sitemaps and speed, so search engines can read every page.',
            },
            {
                title: 'Page structure',
                text: 'A clear page for each service or question that people search for.',
            },
            {
                title: 'Content planning',
                text: 'A list of what to write next, based on what your customers ask.',
            },
        ],
        cta: 'Discuss your SEO',
    },
    {
        id: 'marketing',
        label: 'Marketing',
        icon: ChartSpline,
        result: 'A report of which channel brought each customer',
        title: 'Turn visitors into enquiries',
        text: 'Campaigns that lead to a page made for them, with tracking that shows which channel brought each customer in.',
        points: [
            {
                title: 'Campaigns',
                text: 'Search, social and email, each with one clear message and one next step.',
            },
            {
                title: 'Landing pages',
                text: 'One offer and one form, with nothing to distract from them.',
            },
            {
                title: 'Reporting',
                text: 'Which channel each enquiry came from, so you know where to spend next.',
            },
        ],
        cta: 'Discuss your marketing',
    },
];

/** How we work, shown on the services page. */
export const principles = [
    {
        title: 'You see it before we build it',
        text: 'The system plan and the screens come first, while changing your mind is still quick and cheap.',
    },
    {
        title: 'You try it while we build it',
        text: 'Work arrives in stages. Each part is yours to open and test as soon as it is finished.',
    },
    {
        title: 'You run it without us',
        text: 'SDS Real Estate publishes its own properties and Medz-Solutions its own articles. Neither has to call a developer.',
    },
    {
        title: 'People decide, software prepares',
        text: 'ECScout, the assistant in EstateCamp, drafts contracts and payments. It saves nothing until someone approves it.',
    },
];

/** `needs` and `result` are shown on the services page only. */
export const steps = [
    {
        title: 'Discover',
        text: 'We go through a normal working day with you and find out what slows it down.',
        needs: 'Time with the people who do the work every day',
        result: 'A list of what to build first and what can wait',
    },
    {
        title: 'Design',
        text: 'You see the system plan and the screens before development starts.',
        needs: 'Your honest comments, while changes are still cheap',
        result: 'The plan of the system and every important screen',
    },
    {
        title: 'Build',
        text: 'We build in stages, and you try each part as soon as it is finished.',
        needs: 'Someone from your team who tries each part',
        result: 'A working part to open at the end of every stage',
    },
    {
        title: 'Grow',
        text: 'After launch we look after the product, improve it and bring people to it.',
        needs: 'What your customers ask for and what your team wants next',
        result: 'Updates, fixes and a report on where customers come from',
    },
];

/**
 * Everyday problems, what we do about each one, and the project in which the
 * answer is already at work. Shown on the home page.
 */
export const startingPoints = [
    {
        problem: 'Our spreadsheets never agree',
        answer: 'One record that everyone shares',
        text: 'Each room, client and contract is entered once. When one of them changes, every page and report changes with it.',
        project: estateCamp,
        shot: estateCamp.cover,
    },
    {
        problem: 'Orders get lost in WhatsApp',
        answer: 'Messages become an order list',
        text: 'Your customers keep writing as they do now. The system reads their messages into one list, and anything unclear waits for a person.',
        project: poultry,
        shot: poultry.gallery[0],
    },
    {
        problem: 'We cannot tell who has paid',
        answer: 'Every payment has a place',
        text: 'Money is matched to the delivery or invoice it belongs to, so you can explain each balance and see how old each debt is.',
        project: poultry,
        shot: poultry.steps![4].shot,
    },
    {
        problem: 'Typing paperwork takes all day',
        answer: 'An assistant prepares it, you approve it',
        text: 'Tell it what happened in plain words. It finds the record and fills in the document, and nothing is saved until you agree.',
        project: estateCamp,
        shot: estateCamp.gallery[0],
    },
    {
        problem: 'Every small change needs a developer',
        answer: 'Your team publishes its own content',
        text: 'Listings, photos, articles and job openings are added in an admin panel, with a switch that decides when they go live.',
        project: sds,
        shot: sds.cover,
    },
    {
        problem: 'Our website brings no enquiries',
        answer: 'Pages that answer, then ask',
        text: 'Each service gets a page in plain language that answers what visitors came to find out, and leads them to one short form.',
        project: medz,
        shot: medz.cover,
    },
];

export const faqs = [
    {
        question: 'What does SoftConverts do?',
        answer: 'We design software systems, build web and mobile products, and bring customers to them through SEO and campaigns. You can hire us for one of these or for all of them.',
    },
    {
        question: 'What does a project cost?',
        answer: 'That depends on what the system has to do, who will use it and what it must connect to. Tell us those three things and we will reply with questions, then with a plan that shows what each stage contains. Our blog has a one-page list that helps you prepare.',
    },
    {
        question: 'How long does it take?',
        answer: 'A website takes less time than a business system, so one number for both would be a guess. We agree on the stages before development starts, and you try the first part long before the last one is built.',
    },
    {
        question: 'Can you improve a system we already have?',
        answer: 'Yes. We start by reviewing the code, the data and how people use it, then suggest what to keep, what to fix and what to replace.',
    },
    {
        question: 'Which technologies do you use?',
        answer: 'Mostly Laravel and React, with TypeScript and Tailwind CSS. If your project needs something else, we will explain why before we choose it.',
    },
    {
        question: 'Can it work in Arabic or Urdu?',
        answer: 'Yes. EstateCamp works in English and Arabic, and Abbasi Poultry Services in English and Urdu. Arabic and Urdu pages are laid out from right to left, and each person picks their own language.',
    },
    {
        question: 'Can you add AI to our software?',
        answer: 'Yes. In EstateCamp we built an assistant that looks up records and prepares documents, and it waits for approval before saving anything.',
    },
    {
        question: 'What happens after launch?',
        answer: 'We can look after hosting, updates and fixes, and keep improving the product. Your team can also run it without us: SDS Real Estate publishes its own properties and Medz-Solutions its own articles.',
    },
    {
        question: 'How do we start?',
        answer: 'Send us the contact form with a few lines about your project. We will reply with questions and suggest a first step.',
    },
];

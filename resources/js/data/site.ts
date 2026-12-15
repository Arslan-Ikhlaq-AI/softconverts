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
} from 'lucide-react';

export type Shot = {
    src: string;
    alt: string;
    height: number;
    /** A picture of phones, so it gets no browser window around it. */
    phones?: boolean;
};

export type WorkStep = { title: string; text: string; shot: Shot };

export type Project = {
    slug: string;
    name: string;
    kind: string;
    /** Left out when there is only a private login page. */
    url?: string;
    headline: string;
    summary: string;
    challenge: string;
    solution: string;
    features: { title: string; text: string }[];
    /** How it works, one screen at a time. */
    steps?: WorkStep[];
    stack: string[];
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

export const projects: Project[] = [
    {
        slug: 'estatecamp',
        name: 'EstateCamp',
        kind: 'Property management software',
        url: 'https://estatecamp.com',
        headline: 'Staff accommodation, run from one screen',
        summary:
            'Rooms, contracts, cheques, payments and salaries in one system for companies that house workers in the UAE, with an AI assistant that prepares the paperwork.',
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
        ],
        stack: ['Laravel', 'React', 'Inertia', 'Tailwind CSS', 'Recharts'],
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
    {
        slug: 'abbasi-poultry',
        name: 'Abbasi Poultry Services',
        kind: 'Poultry supply management software',
        headline: 'A day of poultry supply, from rates to payments',
        summary:
            'Vendor rates, customer orders, drivers, payments and stock in one system for a poultry supplier in Pakistan, in English and Urdu.',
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
        stack: ['Laravel', 'React', 'Inertia', 'TypeScript', 'React Native'],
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
    {
        slug: 'sds-real-estate',
        name: 'SDS Real Estate',
        kind: 'Property website and admin panel',
        url: 'https://sdsrealestate.ae',
        headline: 'A Dubai agency its clients can search',
        summary:
            'A property website with search by type, budget and location, and an admin panel where the agency publishes its own listings.',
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
        ],
        stack: ['Laravel', 'React', 'Inertia', 'TypeScript', 'Tailwind CSS'],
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
    {
        slug: 'medz-solutions',
        name: 'Medz-Solutions',
        kind: 'Healthcare website and content system',
        url: 'https://medzsolutions.com',
        headline: 'A medical billing company, explained clearly',
        summary:
            'A marketing website for a US medical billing company, with its own blog, careers pages and consultation booking.',
        challenge:
            'Billing, coding and credentialing are hard to explain, and the people buying them are busy running a medical practice.',
        solution:
            'Each service and speciality gets a plain-language page that leads to a booking form. Articles, job openings and applications are handled in an admin panel built for the team.',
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
        ],
        stack: ['Laravel', 'React', 'Vite', 'PHP'],
        cover: shot(
            'medz-home',
            'Medz-Solutions home page with two clinicians and a call to book a review',
        ),
        gallery: [
            shot('medz-services', 'Medz-Solutions services page'),
            shot('medz-contact', 'Medz-Solutions contact page'),
        ],
    },
];

export const [estateCamp, poultry, sds, medz] = projects;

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
            'Rooms, contracts and payments in one place',
            'Cheques tracked to the day they clear',
            'English and Arabic',
            'Access set page by page',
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
            'Looks up records for you',
            'Prepares contracts, payments and quotations',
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
            'A task list on each driver’s phone',
            'Payments matched to deliveries',
            'English and Urdu',
        ],
        shot: poultry.cover,
        project: poultry,
        steps: poultry.steps,
    },
];

export const services = [
    {
        id: 'system-design',
        label: 'System design',
        icon: Network,
        result: 'A system plan and screens you can comment on',
        title: 'Plan the system before anyone writes code',
        text: 'We map your data, users and integrations, then choose an architecture that fits your budget and has room to grow.',
        points: [
            {
                title: 'Architecture',
                text: 'Which parts the system needs, how they work together and where they run.',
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
        text: 'Web apps, admin panels, customer websites and AI assistants, designed and built by the same people.',
        points: [
            {
                title: 'Web apps',
                text: 'The system your team works in all day, on a computer or a phone.',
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
        text: 'Campaigns, landing pages and tracking that show which channel brought each customer in.',
        points: [
            {
                title: 'Campaigns',
                text: 'Search, social and email campaigns that lead to a page made for them.',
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
        text: 'The system plan and the screens come first, while changing your mind is still easy.',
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

export const steps = [
    {
        title: 'Discover',
        text: 'We learn how your business works today and what needs to change.',
    },
    {
        title: 'Design',
        text: 'You see the system plan and the screens before development starts.',
    },
    {
        title: 'Build',
        text: 'We build in stages, so you can try each part as it is finished.',
    },
    {
        title: 'Grow',
        text: 'After launch we improve the product and bring people to it.',
    },
];

export const faqs = [
    {
        question: 'What does SoftConverts do?',
        answer: 'We design software systems, build web products and websites, and market them through SEO and campaigns. You can hire us for one of these or for all of them.',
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
        question: 'Can you add AI to our software?',
        answer: 'Yes. In EstateCamp we built an assistant that looks up records and prepares documents, and it waits for approval before saving anything.',
    },
    {
        question: 'How do we start?',
        answer: 'Send us the contact form with a few lines about your project. We will reply with questions and suggest a first step.',
    },
];

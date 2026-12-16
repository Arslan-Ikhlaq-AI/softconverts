import {
    BrainCircuit,
    ChartSpline,
    CodeXml,
    Compass,
    PenTool,
    ServerCog,
} from 'lucide-react';

/**
 * What we are good at, shown as tiles on the expertise page and in the menu.
 * The pictures are in components/site/expertise-visuals.tsx, in this order.
 */
export const expertise = [
    {
        id: 'strategy',
        label: 'Strategy',
        icon: Compass,
        title: 'Decide what to build first',
        text: 'We learn how your business works, then agree with you on what to build first and what can wait.',
        skills: [
            'Research',
            'Product strategy',
            'Customer experience',
            'Digital transformation',
            'Technical strategy',
            'Architecture planning',
        ],
        cta: { label: 'Plan your project', href: contact('system-design') },
    },
    {
        id: 'design',
        label: 'Design',
        icon: PenTool,
        title: 'Screens people understand',
        text: 'You see every important screen before development starts, in a style that belongs to your brand.',
        skills: [
            'Experience design',
            'Interaction design',
            'Design systems',
            'Brand extension',
            'Content design',
        ],
        cta: { label: 'Discuss your design', href: contact('system-design') },
    },
    {
        id: 'build',
        label: 'Build',
        icon: CodeXml,
        title: 'Websites, apps and stores',
        text: 'Web apps, mobile apps and online stores, delivered in stages that you can open and test yourself.',
        skills: [
            'Web apps',
            'Mobile apps',
            'Full-stack engineering',
            'Solution architecture',
            'Integrations',
            'Online stores',
        ],
        cta: { label: 'Discuss your product', href: contact('development') },
    },
    {
        id: 'grow',
        label: 'Grow',
        icon: ChartSpline,
        title: 'Bring in more customers',
        text: 'Search, content and campaigns, with reports that show which of them brought each customer in.',
        skills: [
            'Growth strategy',
            'SEO',
            'Data and analytics',
            'CRM',
            'Experiments',
            'Content marketing',
        ],
        cta: { label: 'Discuss your growth', href: contact('marketing') },
    },
    {
        id: 'artificial-intelligence',
        label: 'Artificial intelligence',
        icon: BrainCircuit,
        title: 'Assistants that ask first',
        text: 'Assistants that find records and prepare documents, with a person approving every result.',
        skills: [
            'AI consulting',
            'Implementation',
            'Integration',
            'Workflow automation',
            'AI-driven interfaces',
            'Language models',
        ],
        cta: { label: 'Discuss your idea', href: contact('development') },
    },
    {
        id: 'managed-services',
        label: 'Managed services',
        icon: ServerCog,
        title: 'Looked after once it is live',
        text: 'We look after hosting, updates and fixes once the product is live, so your team can get on with its own work.',
        skills: [
            'Site maintenance',
            'Cloud management',
            'DevOps',
            'Infrastructure',
            'Updates and fixes',
        ],
        cta: { label: 'Discuss your hosting', href: '/contact' },
    },
];

/** The contact page with a service from data/site.ts already chosen. */
function contact(service: string) {
    return `/contact?service=${service}`;
}

export const platformGroups = [
    { id: 'development', label: 'Development' },
    { id: 'mobile', label: 'Mobile apps' },
    { id: 'commerce', label: 'Stores and content' },
    { id: 'cloud', label: 'Hosting and data' },
    { id: 'marketing', label: 'SEO and marketing' },
] as const;

export type PlatformGroup = (typeof platformGroups)[number]['id'];

export type Platform = {
    name: string;
    group: PlatformGroup;
    /** The id of its logo in public/images/platforms.svg. */
    logo: string;
};

/** Platforms we build on or connect to. */
export const platforms: Platform[] = [
    { name: 'PHP', logo: 'php', group: 'development' },
    { name: 'Laravel', logo: 'laravel', group: 'development' },
    { name: 'Symfony', logo: 'symfony', group: 'development' },
    { name: 'React', logo: 'react', group: 'development' },
    { name: 'React Native', logo: 'react', group: 'mobile' },
    { name: 'Flutter', logo: 'flutter', group: 'mobile' },
    { name: 'Android', logo: 'android', group: 'mobile' },
    { name: 'WordPress', logo: 'wordpress', group: 'commerce' },
    { name: 'Shopify', logo: 'shopify', group: 'commerce' },
    { name: 'PrestaShop', logo: 'prestashop', group: 'commerce' },
    { name: 'Magento', logo: 'magento', group: 'commerce' },
    { name: 'Amazon Web Services', logo: 'amazonaws', group: 'cloud' },
    { name: 'Microsoft Azure', logo: 'microsoftazure', group: 'cloud' },
    { name: 'Vercel', logo: 'vercel', group: 'cloud' },
    { name: 'DigitalOcean', logo: 'digitalocean', group: 'cloud' },
    { name: 'Cloudflare', logo: 'cloudflare', group: 'cloud' },
    { name: 'Elasticsearch', logo: 'elasticsearch', group: 'cloud' },
    { name: 'Google Analytics', logo: 'googleanalytics', group: 'marketing' },
    {
        name: 'Google Search Console',
        logo: 'googlesearchconsole',
        group: 'marketing',
    },
    { name: 'Semrush', logo: 'semrush', group: 'marketing' },
    { name: 'HubSpot', logo: 'hubspot', group: 'marketing' },
    { name: 'Mailchimp', logo: 'mailchimp', group: 'marketing' },
];

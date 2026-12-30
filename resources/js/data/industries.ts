import {
    BellRing,
    Building2,
    CalendarCheck,
    House,
    Languages,
    LockKeyhole,
    MessageCircle,
    ReceiptText,
    Search,
    Smartphone,
    Stethoscope,
    Truck,
} from 'lucide-react';
import { estateCamp, medz, poultry, sds } from '@/data/site';

/** The industries we have built for, each with the project that shows it. */
export const industries = [
    {
        id: 'staff-accommodation',
        label: 'Staff accommodation',
        icon: Building2,
        title: 'Rooms, contracts and cheques',
        text: 'For companies that house workers in several camps and need one answer to who lives where, until when, and who has paid.',
        changes: [
            {
                before: 'Every camp keeps its own spreadsheet',
                after: 'One record of rooms, tenants and contracts for all camps',
            },
            {
                before: 'Cheque dates sit in a notebook',
                after: 'A reminder before each cheque or contract date',
            },
            {
                before: 'Anyone with the file sees everything',
                after: 'Access set page by page for each person',
            },
        ],
        project: estateCamp,
    },
    {
        id: 'real-estate',
        label: 'Real estate',
        icon: House,
        title: 'Listings people can search',
        text: 'For agencies that sell, rent and manage property, and want buyers, tenants and landlords to each find their own answer.',
        changes: [
            {
                before: 'Visitors scroll past homes that do not fit',
                after: 'Search by type, budget and location on the first screen',
            },
            {
                before: 'A new listing waits for a developer',
                after: 'The agency publishes its own photos and details',
            },
            {
                before: 'Enquiries land in different places',
                after: 'Every form arrives in one list, ready to follow up',
            },
        ],
        project: sds,
    },
    {
        id: 'food-supply',
        label: 'Food supply',
        icon: Truck,
        title: 'Orders, drivers and daily prices',
        text: 'For suppliers who buy in the morning, deliver all day, and need to know by evening what was sold, what was paid and what is left.',
        changes: [
            {
                before: 'Prices and orders arrive as messages',
                after: 'WhatsApp rates and orders read into one list',
            },
            {
                before: 'Drivers carry goods and cash on trust',
                after: 'A task list on each phone, with the money received',
            },
            {
                before: 'Stock is a guess until someone counts',
                after: 'Stock and balances updated with every delivery',
            },
        ],
        project: poultry,
    },
    {
        id: 'healthcare',
        label: 'Healthcare',
        icon: Stethoscope,
        title: 'Services explained clearly',
        text: 'For medical service companies whose clients are busy running a practice and have little time to read.',
        changes: [
            {
                before: 'Services are hard to explain',
                after: 'A plain-language page for each service',
            },
            {
                before: 'Visitors leave without getting in touch',
                after: 'A short booking form on the home page',
            },
            {
                before: 'Articles and job posts need a developer',
                after: 'An admin panel for articles, jobs and applications',
            },
        ],
        project: medz,
    },
];

/**
 * Parts that many businesses need, each already in daily use in a project.
 * Shown under the industries, for visitors whose own industry is not there.
 */
export const readyParts = [
    {
        icon: LockKeyhole,
        title: 'Access for each person',
        text: 'Everyone opens only the pages and places that belong to their job.',
        project: estateCamp,
    },
    {
        icon: BellRing,
        title: 'Reminders before a date',
        text: 'Cheques, contracts and maintenance visits call for attention in time.',
        project: estateCamp,
    },
    {
        icon: MessageCircle,
        title: 'Orders from WhatsApp',
        text: 'Messages are read into a list, and unclear ones wait for a person.',
        project: poultry,
    },
    {
        icon: Smartphone,
        title: 'An app for the road',
        text: 'Drivers see their tasks on a phone and enter the money they receive.',
        project: poultry,
    },
    {
        icon: ReceiptText,
        title: 'Payments and balances',
        text: 'Full and part payments, each matched to what it was paid for.',
        project: poultry,
    },
    {
        icon: Languages,
        title: 'Two languages',
        text: 'English beside Arabic or Urdu, with the page turned right to left.',
        project: estateCamp,
    },
    {
        icon: Search,
        title: 'Search that narrows down',
        text: 'Visitors filter by type, budget and place until only good matches are left.',
        project: sds,
    },
    {
        icon: CalendarCheck,
        title: 'Booking and applications',
        text: 'Requests, job applications and files arrive in one admin panel.',
        project: medz,
    },
];

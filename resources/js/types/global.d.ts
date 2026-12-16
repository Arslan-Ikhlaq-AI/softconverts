import type { Auth } from '@/types/auth';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            /** The address that the website shows to visitors. */
            contactEmail: string;
            /** Only on public pages. Comes from data/content.json. */
            meta: { title: string; description: string; url: string } | null;
            auth: Auth;
            /** Enquiries nobody has opened. Always 0 for visitors. */
            newEnquiries: number;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}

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
            auth: Auth;
            /** Enquiries nobody has opened. Always 0 for visitors. */
            newEnquiries: number;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}

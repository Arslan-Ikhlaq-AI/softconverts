import { Link, usePage } from '@inertiajs/react';
import { Globe, Inbox, LayoutGrid, Mail } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard, home } from '@/routes';
import { edit as emailSettings } from '@/routes/email-settings';
import { index as enquiries } from '@/routes/enquiries';
import type { NavItem } from '@/types';

const footerNavItems: NavItem[] = [
    {
        title: 'View website',
        href: home(),
        icon: Globe,
    },
];

export function AppSidebar() {
    const { newEnquiries } = usePage().props;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain
                    label="Work"
                    items={[
                        {
                            title: 'Dashboard',
                            href: dashboard(),
                            icon: LayoutGrid,
                        },
                        {
                            title: 'Enquiries',
                            href: enquiries(),
                            icon: Inbox,
                            badge: newEnquiries,
                        },
                    ]}
                />
                <NavMain
                    label="Setup"
                    items={[
                        {
                            title: 'Email settings',
                            href: emailSettings(),
                            icon: Mail,
                        },
                    ]}
                />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto p-0" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

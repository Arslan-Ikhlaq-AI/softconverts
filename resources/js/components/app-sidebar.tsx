import { Link, usePage } from '@inertiajs/react';
import {
    Download,
    Globe,
    Inbox,
    KeyRound,
    LayoutGrid,
    LogIn,
    Mail,
    Package,
    Users,
} from 'lucide-react';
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
import { account, dashboard, downloads, home } from '@/routes';
import { index as customers } from '@/routes/customers';
import { edit as emailSettings } from '@/routes/email-settings';
import { index as enquiries } from '@/routes/enquiries';
import { edit as googleSettings } from '@/routes/google-settings';
import { index as licences } from '@/routes/licences';
import { index as releases } from '@/routes/releases';
import type { NavItem } from '@/types';

const footerNavItems: NavItem[] = [
    {
        title: 'View website',
        href: home(),
        icon: Globe,
    },
];

export function AppSidebar() {
    const { newEnquiries, auth } = usePage().props;
    const isAdmin = Boolean(auth.user.is_admin);

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link
                                href={isAdmin ? dashboard() : account()}
                                prefetch
                            >
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                {isAdmin ? (
                    <>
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
                            label="Desktop apps"
                            items={[
                                {
                                    title: 'Licences',
                                    href: licences(),
                                    icon: KeyRound,
                                },
                                {
                                    title: 'Customers',
                                    href: customers(),
                                    icon: Users,
                                },
                                {
                                    title: 'Downloads',
                                    href: downloads(),
                                    icon: Download,
                                },
                                {
                                    title: 'Versions',
                                    href: releases(),
                                    icon: Package,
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
                                {
                                    title: 'Google login',
                                    href: googleSettings(),
                                    icon: LogIn,
                                },
                            ]}
                        />
                    </>
                ) : (
                    <NavMain
                        label="Customer"
                        items={[
                            {
                                title: 'My account',
                                href: account(),
                                icon: LayoutGrid,
                            },
                        ]}
                    />
                )}
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto p-0" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

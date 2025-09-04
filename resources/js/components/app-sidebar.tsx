import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, FolderKanban, LayoutDashboard, LayoutGrid, Notebook, Users } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Super Admin Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Manage Users',
        href: '/users',
        icon: FolderKanban,
    },
    {
        title: 'Manage Roles',
        href: '/roles',
        icon: Notebook,
    },
    {
        title: 'Admin',
        href: '/admin/dashboard',
        icon: LayoutDashboard,
        children: [
            { title: 'Dashboard', href: '/admin/dashboard' },
            { title: 'Residents', href: '/admin/residents' },
            { title: 'Announcements', href: '/admin/announcements' },
            { title: 'Complaints', href: '/admin/complaints' },
        ],
    },
    {
        title: 'Resident User',
        href: '/residentuser/dashboard',
        icon: Users,
        children: [
            { title: 'Dashboard', href: '/residentuser/dashboard' },
            { title: 'Announcements', href: '/residentuser/announcements' },
            { title: 'Request', href: '/residentuser/requests' },
            { title: 'Complaints', href: '/residentuser/complaints' },
        ],
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}

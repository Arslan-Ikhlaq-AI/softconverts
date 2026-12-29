import { Head, Link } from '@inertiajs/react';
import { Users } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import DataTable from '@/components/admin/data-table';
import Paging from '@/components/admin/paging';
import SearchForm from '@/components/admin/search-form';
import LicenceBadge from '@/components/licence-badge';
import { formatDateTime, timeAgo } from '@/lib/dates';
import { index, show } from '@/routes/customers';
import type { Customer, Licence, Page } from '@/types';

type Props = {
    customers: Page<
        Customer & {
            created_at: string;
            downloads_count: number;
            licences: Pick<Licence, 'id' | 'status'>[];
        }
    >;
    filters: { search: string };
};

export default function Customers({ customers, filters }: Props) {
    return (
        <>
            <Head title="Customers" />
            <AdminPage
                title="Customers"
                description="Everybody who made an account to download an app."
                actions={
                    <SearchForm
                        action={index().url}
                        label="Search customers"
                        placeholder="Name, shop, phone or email"
                        value={filters.search}
                    />
                }
            >
                <DataTable
                    head={[
                        'Customer',
                        'Phone',
                        'Email',
                        'Licences',
                        'Downloads',
                        'Joined',
                    ]}
                    empty={customers.data.length === 0}
                    emptyIcon={Users}
                    emptyText={
                        filters.search
                            ? 'No customers match this search.'
                            : 'Customers appear here when they make an account.'
                    }
                >
                    {customers.data.map((customer) => (
                        <tr key={customer.id}>
                            <td>
                                <Link
                                    href={show(customer.id)}
                                    className="font-medium hover:underline"
                                >
                                    {customer.name}
                                </Link>
                                <span className="block text-muted-foreground">
                                    {customer.company}
                                </span>
                            </td>
                            <td className="whitespace-nowrap">
                                {customer.phone ?? 'Not given'}
                            </td>
                            <td>{customer.email}</td>
                            <td>
                                <span className="flex flex-wrap gap-1.5">
                                    {customer.licences.length === 0 && 'None'}
                                    {customer.licences.map(({ id, status }) => (
                                        <LicenceBadge
                                            key={id}
                                            status={status}
                                        />
                                    ))}
                                </span>
                            </td>
                            <td className="tabular-nums">
                                {customer.downloads_count}
                            </td>
                            <td
                                className="whitespace-nowrap"
                                title={formatDateTime(customer.created_at)}
                            >
                                {timeAgo(customer.created_at)}
                            </td>
                        </tr>
                    ))}
                </DataTable>
                <Paging page={customers} />
            </AdminPage>
        </>
    );
}

Customers.layout = {
    breadcrumbs: [{ title: 'Customers', href: index() }],
};

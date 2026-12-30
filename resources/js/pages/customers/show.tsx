import { Head, Link } from '@inertiajs/react';
import { Download, KeyRound } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import DataTable from '@/components/admin/data-table';
import DownloadRows from '@/components/admin/download-rows';
import NewPassword from '@/components/admin/new-password';
import LicenceBadge from '@/components/licence-badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatDateTime } from '@/lib/dates';
import { index } from '@/routes/customers';
import { show as showLicence } from '@/routes/licences';
import type { AppDownload, Customer, Licence } from '@/types';

type Props = {
    customer: Customer & {
        created_at: string;
        email_verified_at: string | null;
        has_password: boolean;
        google: boolean;
        licences: Licence[];
    };
    downloads: AppDownload[];
};

export default function CustomerPage({ customer, downloads }: Props) {
    const details = [
        ['Phone', customer.phone ?? 'Not given'],
        [
            'Email',
            `${customer.email}${customer.email_verified_at ? '' : ' (not confirmed)'}`,
        ],
        ['Shop or company', customer.company ?? 'Not given'],
        [
            'Logs in with',
            [customer.has_password && 'Password', customer.google && 'Google']
                .filter(Boolean)
                .join(' and '),
        ],
        ['Joined', formatDateTime(customer.created_at)],
    ];

    return (
        <>
            <Head title={customer.name} />
            <AdminPage
                title={customer.name}
                description={customer.company ?? undefined}
                actions={<NewPassword customer={customer} />}
            >
                <Card>
                    <CardContent>
                        <dl className="grid gap-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                            {details.map(([label, value]) => (
                                <div key={label} className="grid gap-1">
                                    <dt className="text-xs text-muted-foreground">
                                        {label}
                                    </dt>
                                    <dd className="min-w-0 break-words">
                                        {value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </CardContent>
                </Card>

                <h2 className="text-lg font-semibold tracking-tight">
                    Licences
                </h2>
                <DataTable
                    head={['Application', 'Key', 'Status', 'Ends']}
                    empty={customer.licences.length === 0}
                    emptyIcon={KeyRound}
                    emptyText="This customer has no licence yet."
                >
                    {customer.licences.map((licence) => (
                        <tr key={licence.id}>
                            <td>
                                <Link
                                    href={showLicence(licence.id)}
                                    className="font-medium hover:underline"
                                >
                                    {licence.app_name}
                                </Link>
                            </td>
                            <td className="font-mono">…{licence.key_end}</td>
                            <td>
                                <LicenceBadge status={licence.status} />
                            </td>
                            <td>
                                {licence.expires_at
                                    ? formatDateTime(licence.expires_at)
                                    : licence.status === 'unused'
                                      ? `${licence.trial_days} days after first use`
                                      : 'Never'}
                            </td>
                        </tr>
                    ))}
                </DataTable>

                <h2 className="text-lg font-semibold tracking-tight">
                    Downloads
                </h2>
                <DataTable
                    head={['Application', 'System', 'When', 'IP address']}
                    empty={downloads.length === 0}
                    emptyIcon={Download}
                    emptyText="Nothing downloaded yet."
                >
                    <DownloadRows downloads={downloads} />
                </DataTable>
            </AdminPage>
        </>
    );
}

CustomerPage.layout = {
    breadcrumbs: [
        { title: 'Customers', href: index() },
        { title: 'Customer', href: '#' },
    ],
};

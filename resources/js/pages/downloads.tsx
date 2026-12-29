import { Head } from '@inertiajs/react';
import { Download } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import DataTable from '@/components/admin/data-table';
import DownloadRows from '@/components/admin/download-rows';
import Paging from '@/components/admin/paging';
import { downloads as downloadsPage } from '@/routes';
import type { AppDownload, Page } from '@/types';

type Props = {
    downloads: Page<AppDownload>;
    stats: {
        today: number;
        last30Days: number;
        windows: number;
        linux: number;
    };
};

export default function Downloads({ downloads, stats }: Props) {
    return (
        <>
            <Head title="Downloads" />
            <AdminPage
                title="Downloads"
                description="Who downloaded which app, when and for which system."
            >
                <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {[
                        ['Today', stats.today],
                        ['Last 30 days', stats.last30Days],
                        ['Windows, in all', stats.windows],
                        ['Ubuntu Linux, in all', stats.linux],
                    ].map(([label, value]) => (
                        <div
                            key={label}
                            className="rounded-xl border bg-card p-5 shadow-sm"
                        >
                            <dt className="text-sm text-muted-foreground">
                                {label}
                            </dt>
                            <dd className="mt-2 text-3xl font-semibold tracking-tight">
                                {value.toLocaleString('en')}
                            </dd>
                        </div>
                    ))}
                </dl>
                <DataTable
                    head={[
                        'Customer',
                        'Application',
                        'System',
                        'When',
                        'IP address',
                    ]}
                    empty={downloads.data.length === 0}
                    emptyIcon={Download}
                    emptyText="Downloads appear here as they happen."
                >
                    <DownloadRows downloads={downloads.data} withCustomer />
                </DataTable>
                <Paging page={downloads} />
            </AdminPage>
        </>
    );
}

Downloads.layout = {
    breadcrumbs: [{ title: 'Downloads', href: downloadsPage() }],
};

import { Form, Head, Link } from '@inertiajs/react';
import { KeyRound, Plus } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import DataTable from '@/components/admin/data-table';
import LicenceFields from '@/components/admin/licence-fields';
import Paging from '@/components/admin/paging';
import SearchForm from '@/components/admin/search-form';
import InputError from '@/components/input-error';
import LicenceBadge, { licenceStatuses } from '@/components/licence-badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { formatDateTime, timeAgo } from '@/lib/dates';
import { cn } from '@/lib/utils';
import { index, show, store } from '@/routes/licences';
import type { Licence, LicenceStatus, Page } from '@/types';

type Props = {
    licences: Page<
        Licence & {
            devices_count: number;
            devices_max_last_seen_at: string | null;
        }
    >;
    counts: Record<LicenceStatus, number>;
    apps: { slug: string; name: string }[];
    filters: { status: LicenceStatus | null; app: string; search: string };
};

function NewLicence({ apps }: Pick<Props, 'apps'>) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <Plus aria-hidden />
                    New licence
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-xl">
                <DialogTitle>New licence</DialogTitle>
                <DialogDescription>
                    Makes a full licence with a new key. If the customer already
                    has a trial key, open that licence instead and activate it,
                    so their app unlocks by itself.
                </DialogDescription>
                <Form {...store.form()} className="grid gap-5 sm:grid-cols-2">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid content-start gap-2">
                                <Label htmlFor="app">Application</Label>
                                <Select name="app" defaultValue={apps[0]?.slug}>
                                    <SelectTrigger id="app" className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {apps.map(({ slug, name }) => (
                                            <SelectItem key={slug} value={slug}>
                                                {name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.app} />
                            </div>
                            <div className="grid content-start gap-2">
                                <Label htmlFor="email">Customer’s email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    aria-describedby="email-help"
                                />
                                <p
                                    id="email-help"
                                    className="text-xs text-muted-foreground"
                                >
                                    Leave empty for someone without an account.
                                </p>
                                <InputError message={errors.email} />
                            </div>
                            <LicenceFields errors={errors} />
                            <DialogFooter className="sm:col-span-2">
                                <Button disabled={processing}>
                                    {processing && <Spinner />}
                                    Create key
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}

export default function Licences({ licences, counts, apps, filters }: Props) {
    const tabs = [
        {
            status: null,
            label: 'All',
            count: Object.values(counts).reduce((sum, count) => sum + count, 0),
        },
        ...(Object.keys(licenceStatuses) as LicenceStatus[]).map((status) => ({
            status,
            label: licenceStatuses[status].label,
            count: counts[status],
        })),
    ];

    return (
        <>
            <Head title="Licences" />
            <AdminPage
                title="Licences"
                description="Every trial and every key that was sold, for all desktop apps."
                actions={<NewLicence apps={apps} />}
            >
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <nav
                        aria-label="Filter by status"
                        className="flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted p-1"
                    >
                        {tabs.map(({ status, label, count }) => {
                            const isCurrent = filters.status === status;

                            return (
                                <Link
                                    key={label}
                                    href={index({
                                        query: {
                                            status: status ?? undefined,
                                            app: filters.app || undefined,
                                            search: filters.search || undefined,
                                        },
                                    })}
                                    aria-current={
                                        isCurrent ? 'page' : undefined
                                    }
                                    className={cn(
                                        'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring',
                                        isCurrent &&
                                            'bg-background text-foreground shadow-xs',
                                    )}
                                >
                                    {label}
                                    <span className="text-xs text-muted-foreground tabular-nums">
                                        {count}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>
                    <SearchForm
                        action={index().url}
                        label="Search licences"
                        placeholder="Name, shop, phone or end of key"
                        value={filters.search}
                        keep={{ status: filters.status, app: filters.app }}
                    />
                </div>

                <DataTable
                    head={[
                        'Customer',
                        'Application',
                        'Key',
                        'Status',
                        'Ends',
                        'Last online',
                    ]}
                    empty={licences.data.length === 0}
                    emptyIcon={KeyRound}
                    emptyText={
                        filters.search || filters.status
                            ? 'No licences match this filter.'
                            : 'A trial appears here when a customer downloads an app.'
                    }
                >
                    {licences.data.map((licence) => (
                        <tr key={licence.id}>
                            <td>
                                <Link
                                    href={show(licence.id)}
                                    className="font-medium hover:underline"
                                >
                                    {licence.user?.name ??
                                        licence.shop_name ??
                                        'No customer'}
                                </Link>
                                <span className="block text-muted-foreground">
                                    {licence.shop_name ??
                                        licence.user?.company ??
                                        licence.note}
                                </span>
                            </td>
                            <td>{licence.app_name}</td>
                            <td className="font-mono whitespace-nowrap">
                                …{licence.key_end}
                            </td>
                            <td>
                                <LicenceBadge status={licence.status} />
                            </td>
                            <td className="whitespace-nowrap">
                                {licence.expires_at
                                    ? formatDateTime(licence.expires_at)
                                    : licence.status === 'unused'
                                      ? `${licence.trial_days} days after first use`
                                      : 'Never'}
                            </td>
                            <td className="whitespace-nowrap">
                                {licence.devices_max_last_seen_at
                                    ? timeAgo(
                                          `${licence.devices_max_last_seen_at.replace(' ', 'T')}Z`,
                                      )
                                    : 'Never'}
                            </td>
                        </tr>
                    ))}
                </DataTable>
                <Paging page={licences} />
            </AdminPage>
        </>
    );
}

Licences.layout = {
    breadcrumbs: [{ title: 'Licences', href: index() }],
};

import { Form, Head, router } from '@inertiajs/react';
import { Package, Trash2 } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import DataTable from '@/components/admin/data-table';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogClose,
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
import { fileSize, platforms } from '@/data/apps';
import { formatDateTime } from '@/lib/dates';
import { destroy, index, store } from '@/routes/releases';
import type { Release } from '@/types';

type Props = {
    releases: Release[];
    apps: { slug: string; name: string }[];
    /** The largest file this server takes in a form, in bytes. */
    maxUpload: number;
};

function Choice({
    name,
    label,
    options,
    error,
}: {
    name: string;
    label: string;
    options: [value: string, label: string][];
    error?: string;
}) {
    return (
        <div className="grid content-start gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Select name={name} defaultValue={options[0]?.[0]}>
                <SelectTrigger id={name} className="w-full">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {options.map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                            {label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <InputError message={error} />
        </div>
    );
}

export default function Releases({ releases, apps, maxUpload }: Props) {
    return (
        <>
            <Head title="Versions" />
            <AdminPage
                title="Versions"
                description="The installers that customers download. The newest one for each system is offered."
            >
                <Card>
                    <CardHeader>
                        <CardTitle>Publish a version</CardTitle>
                        <CardDescription>
                            A .exe file for Windows or a .deb file for Ubuntu,
                            up to {fileSize(maxUpload)} here. For a larger file,
                            copy it to the server and run{' '}
                            <code>
                                php artisan apps:release {apps[0]?.slug} 2.1.0
                                file.exe
                            </code>
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form
                            {...store.form()}
                            resetOnSuccess
                            options={{ preserveScroll: true }}
                            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
                        >
                            {({ processing, progress, errors }) => (
                                <>
                                    <Choice
                                        name="app"
                                        label="Application"
                                        options={apps.map(({ slug, name }) => [
                                            slug,
                                            name,
                                        ])}
                                        error={errors.app}
                                    />
                                    <Choice
                                        name="platform"
                                        label="System"
                                        options={Object.entries(platforms)}
                                        error={errors.platform}
                                    />
                                    <div className="grid content-start gap-2">
                                        <Label htmlFor="version">Version</Label>
                                        <Input
                                            id="version"
                                            name="version"
                                            placeholder="2.1.0"
                                            required
                                        />
                                        <InputError message={errors.version} />
                                    </div>
                                    <div className="grid content-start gap-2">
                                        <Label htmlFor="file">File</Label>
                                        <Input
                                            id="file"
                                            name="file"
                                            type="file"
                                            accept=".exe,.deb"
                                            required
                                        />
                                        <InputError message={errors.file} />
                                    </div>
                                    <Button
                                        disabled={processing}
                                        className="justify-self-start"
                                    >
                                        {processing && <Spinner />}
                                        {progress
                                            ? `Uploading ${progress.percentage ?? 0}%`
                                            : 'Publish'}
                                    </Button>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>

                <DataTable
                    head={[
                        'Application',
                        'System',
                        'Size',
                        'Downloads',
                        'Published',
                        '',
                    ]}
                    empty={releases.length === 0}
                    emptyIcon={Package}
                    emptyText="Nothing is published yet, so the website shows “Coming soon”."
                >
                    {releases.map((release) => (
                        <tr key={release.id}>
                            <td className="font-medium">
                                {apps.find(({ slug }) => slug === release.app)
                                    ?.name ?? release.app}{' '}
                                {release.version}
                            </td>
                            <td>{platforms[release.platform]}</td>
                            <td>{fileSize(release.size)}</td>
                            <td className="tabular-nums">
                                {release.downloads_count}
                            </td>
                            <td className="whitespace-nowrap">
                                {formatDateTime(release.created_at)}
                            </td>
                            <td className="text-right">
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Delete ${release.file_name}`}
                                        >
                                            <Trash2 aria-hidden />
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogTitle>
                                            Delete {release.file_name}?
                                        </DialogTitle>
                                        <DialogDescription>
                                            The file is removed from the server
                                            and customers get the version before
                                            it. Installed apps keep working.
                                        </DialogDescription>
                                        <DialogFooter>
                                            <DialogClose asChild>
                                                <Button variant="outline">
                                                    Cancel
                                                </Button>
                                            </DialogClose>
                                            <DialogClose asChild>
                                                <Button
                                                    variant="destructive"
                                                    onClick={() =>
                                                        router.delete(
                                                            destroy(release.id)
                                                                .url,
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </Button>
                                            </DialogClose>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </td>
                        </tr>
                    ))}
                </DataTable>
            </AdminPage>
        </>
    );
}

Releases.layout = {
    breadcrumbs: [{ title: 'Versions', href: index() }],
};

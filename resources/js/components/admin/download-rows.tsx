import { Link } from '@inertiajs/react';
import { apps, platforms } from '@/data/apps';
import { formatDateTime } from '@/lib/dates';
import { show } from '@/routes/customers';
import type { AppDownload } from '@/types';

export default function DownloadRows({
    downloads,
    withCustomer = false,
}: {
    downloads: AppDownload[];
    withCustomer?: boolean;
}) {
    return downloads.map((download) => (
        <tr key={download.id}>
            {withCustomer && (
                <td>
                    {download.user ? (
                        <Link
                            href={show(download.user.id)}
                            className="font-medium hover:underline"
                        >
                            {download.user.name}
                        </Link>
                    ) : (
                        'Deleted account'
                    )}
                    <span className="block text-muted-foreground">
                        {download.user?.company}
                    </span>
                </td>
            )}
            <td>
                {apps.find(({ slug }) => slug === download.app)?.name ??
                    download.app}{' '}
                {download.version}
            </td>
            <td className="whitespace-nowrap">
                {platforms[download.platform]}
                <span className="block text-muted-foreground">
                    {download.via === 'command'
                        ? 'By the command'
                        : 'On the website'}
                </span>
            </td>
            <td className="whitespace-nowrap">
                {formatDateTime(download.created_at)}
            </td>
            <td title={download.user_agent ?? undefined}>{download.ip}</td>
        </tr>
    ));
}

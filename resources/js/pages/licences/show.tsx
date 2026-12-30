import { Form, Head, Link, router } from '@inertiajs/react';
import { Ban, Check, Copy, Monitor, RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';
import AdminPage from '@/components/admin/admin-page';
import LicenceFields from '@/components/admin/licence-fields';
import InputError from '@/components/input-error';
import LicenceBadge from '@/components/licence-badge';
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
import { Spinner } from '@/components/ui/spinner';
import { platforms } from '@/data/apps';
import { useClipboard } from '@/hooks/use-clipboard';
import { formatDateTime, timeAgo } from '@/lib/dates';
import { show as showCustomer } from '@/routes/customers';
import { block, extend, index, update } from '@/routes/licences';
import { destroy as releaseDevice } from '@/routes/licences/devices';
import type { Licence, LicenceDevice } from '@/types';

type Props = {
    licence: Licence & { key: string; devices: LicenceDevice[] };
};

function Detail({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="grid gap-1">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="min-w-0 break-words">{children}</dd>
        </div>
    );
}

/** Asks before something that stops a customer's app. */
function Confirm({
    trigger,
    title,
    text,
    action,
    onConfirm,
}: {
    trigger: ReactNode;
    title: string;
    text: string;
    action: string;
    onConfirm: () => void;
}) {
    return (
        <Dialog>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent>
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>{text}</DialogDescription>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button variant="destructive" onClick={onConfirm}>
                            {action}
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function LicencePage({ licence }: Props) {
    const [copied, copy] = useClipboard();
    const isTrial = licence.kind === 'trial';
    const blocked = licence.status === 'blocked';
    const setBlocked = (blocked: boolean) =>
        router.put(
            block(licence.id).url,
            { blocked },
            { preserveScroll: true },
        );

    return (
        <>
            <Head title={`Licence …${licence.key_end}`} />
            <AdminPage
                title={
                    licence.user?.name ??
                    licence.shop_name ??
                    'Licence without a customer'
                }
                description={licence.app_name}
                actions={
                    blocked ? (
                        <Button
                            variant="outline"
                            onClick={() => setBlocked(false)}
                        >
                            <RotateCcw aria-hidden />
                            Let it work again
                        </Button>
                    ) : (
                        <Confirm
                            trigger={
                                <Button variant="outline">
                                    <Ban aria-hidden />
                                    Block
                                </Button>
                            }
                            title="Block this licence?"
                            text="The app stops taking new records the next time it is online. The customer can still see, print and back up what is there."
                            action="Block"
                            onConfirm={() => setBlocked(true)}
                        />
                    )
                }
            >
                <Card>
                    <CardContent className="grid gap-6">
                        <div className="flex flex-wrap items-center gap-3">
                            <code className="font-mono text-lg font-semibold tracking-wider break-all sm:text-xl">
                                {licence.key}
                            </code>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => void copy(licence.key)}
                            >
                                {copied ? (
                                    <Check aria-hidden />
                                ) : (
                                    <Copy aria-hidden />
                                )}
                                {copied ? 'Copied' : 'Copy key'}
                            </Button>
                            <LicenceBadge status={licence.status} />
                        </div>
                        <dl className="grid grid-cols-2 gap-5 text-sm md:grid-cols-4">
                            <Detail label="Customer">
                                {licence.user ? (
                                    <Link
                                        href={showCustomer(licence.user.id)}
                                        className="font-medium text-brand hover:underline"
                                    >
                                        {licence.user.name}
                                    </Link>
                                ) : (
                                    'None'
                                )}
                            </Detail>
                            <Detail label="Phone">
                                {licence.user?.phone ?? 'Not given'}
                            </Detail>
                            <Detail label="Email">
                                {licence.user?.email ?? 'Not given'}
                            </Detail>
                            <Detail label="Shop">
                                {licence.shop_name ??
                                    licence.user?.company ??
                                    'Not known yet'}
                            </Detail>
                            <Detail label="Created">
                                {formatDateTime(licence.created_at)}
                            </Detail>
                            <Detail label="First used">
                                {licence.started_at
                                    ? formatDateTime(licence.started_at)
                                    : 'Not yet'}
                            </Detail>
                            <Detail label="Ends">
                                {licence.expires_at
                                    ? formatDateTime(licence.expires_at)
                                    : isTrial
                                      ? `${licence.trial_days} days after first use`
                                      : 'Never'}
                            </Detail>
                            <Detail label="Paid">
                                {licence.paid_at
                                    ? `Rs ${(licence.amount ?? 0).toLocaleString('en')} on ${formatDateTime(licence.paid_at)}`
                                    : 'Not recorded'}
                            </Detail>
                        </dl>
                    </CardContent>
                </Card>

                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {isTrial
                                    ? 'The customer paid'
                                    : 'Licence details'}
                            </CardTitle>
                            <CardDescription>
                                {isTrial
                                    ? 'Turns this trial into a full licence. The key stays the same, so the app unlocks by itself when it is next online.'
                                    : 'Changes reach the app the next time it is online.'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form
                                {...update.form(licence.id)}
                                key={licence.kind}
                                options={{ preserveScroll: true }}
                                className="grid gap-5 sm:grid-cols-2"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <LicenceFields
                                            licence={licence}
                                            errors={errors}
                                        />
                                        <Button
                                            disabled={processing}
                                            className="justify-self-start"
                                        >
                                            {processing && <Spinner />}
                                            {isTrial
                                                ? 'Activate full licence'
                                                : 'Save'}
                                        </Button>
                                    </>
                                )}
                            </Form>
                        </CardContent>
                    </Card>

                    {isTrial && (
                        <Card>
                            <CardHeader>
                                <CardTitle>More trial days</CardTitle>
                                <CardDescription>
                                    Also works when the trial has ended.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Form
                                    {...extend.form(licence.id)}
                                    options={{ preserveScroll: true }}
                                    className="grid gap-3"
                                >
                                    {({ processing, errors }) => (
                                        <>
                                            <Label htmlFor="days">Days</Label>
                                            <div className="flex gap-2">
                                                <Input
                                                    id="days"
                                                    name="days"
                                                    type="number"
                                                    min={1}
                                                    max={90}
                                                    defaultValue={7}
                                                    required
                                                />
                                                <Button
                                                    variant="outline"
                                                    disabled={processing}
                                                >
                                                    Extend
                                                </Button>
                                            </div>
                                            <InputError message={errors.days} />
                                        </>
                                    )}
                                </Form>
                            </CardContent>
                        </Card>
                    )}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Computers</CardTitle>
                        <CardDescription>
                            Remove one to let the customer use the key on
                            another computer.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {licence.devices.length === 0 && (
                            <p className="text-sm text-muted-foreground">
                                The key has not been entered on a computer yet.
                            </p>
                        )}
                        <ul className="divide-y text-sm">
                            {licence.devices.map((device) => (
                                <li
                                    key={device.id}
                                    className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4 first:pt-0 last:pb-0"
                                >
                                    <Monitor
                                        aria-hidden
                                        className="size-5 text-muted-foreground"
                                    />
                                    <div className="min-w-48 flex-1">
                                        <p className="font-medium">
                                            {device.name ?? 'Computer'}
                                        </p>
                                        <p className="text-muted-foreground">
                                            {platforms[device.platform]} ·
                                            version{' '}
                                            {device.app_version ?? 'unknown'} ·
                                            last online{' '}
                                            {timeAgo(device.last_seen_at)}
                                            {device.ip && ` from ${device.ip}`}
                                        </p>
                                    </div>
                                    {device.released_at ? (
                                        <span className="text-muted-foreground">
                                            Removed{' '}
                                            {timeAgo(device.released_at)}
                                        </span>
                                    ) : (
                                        <Confirm
                                            trigger={
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                >
                                                    Remove
                                                </Button>
                                            }
                                            title={`Remove ${device.name ?? 'this computer'}?`}
                                            text="The app on it stops taking new records the next time it is online, and the key can be used on another computer."
                                            action="Remove"
                                            onConfirm={() =>
                                                router.delete(
                                                    releaseDevice([
                                                        licence.id,
                                                        device.id,
                                                    ]).url,
                                                    { preserveScroll: true },
                                                )
                                            }
                                        />
                                    )}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </AdminPage>
        </>
    );
}

LicencePage.layout = {
    breadcrumbs: [
        { title: 'Licences', href: index() },
        { title: 'Licence', href: '#' },
    ],
};

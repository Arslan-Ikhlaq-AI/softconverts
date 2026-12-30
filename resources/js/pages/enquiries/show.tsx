import { Form, Head, Link, router } from '@inertiajs/react';
import {
    ArrowLeft,
    Check,
    CircleCheck,
    CircleDashed,
    Copy,
    Send,
    Trash2,
} from 'lucide-react';
import type { ReactNode } from 'react';
import AdminPage from '@/components/admin/admin-page';
import { statuses } from '@/components/admin/status-badge';
import InputError from '@/components/input-error';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { useClipboard } from '@/hooks/use-clipboard';
import { useInitials } from '@/hooks/use-initials';
import { formatDateTime } from '@/lib/dates';
import { edit as emailSettings } from '@/routes/email-settings';
import { destroy, index, update } from '@/routes/enquiries';
import { store as sendEmails } from '@/routes/enquiries/emails';
import { store as reply } from '@/routes/enquiries/replies';
import type { Enquiry, EnquiryReply, EnquiryStatus } from '@/types';

type Props = {
    enquiry: Enquiry & { replies: EnquiryReply[] };
    /** Whether the SMTP settings are saved. */
    emailReady: boolean;
};

const choices: EnquiryStatus[] = ['open', 'replied', 'closed'];

function Message({
    name,
    date,
    note,
    children,
}: {
    name: string;
    date: string;
    note: string;
    children: string;
}) {
    const getInitials = useInitials();

    return (
        <Card className="gap-4">
            <CardHeader className="flex-row items-center gap-3">
                <Avatar className="size-10">
                    <AvatarFallback className="text-sm font-medium">
                        {getInitials(name)}
                    </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{name}</p>
                    <p className="truncate text-sm text-muted-foreground">
                        {note}
                    </p>
                </div>
                <time
                    dateTime={date}
                    className="shrink-0 text-xs text-muted-foreground"
                >
                    {formatDateTime(date)}
                </time>
            </CardHeader>
            <CardContent>
                <p className="leading-relaxed break-words whitespace-pre-wrap">
                    {children}
                </p>
            </CardContent>
        </Card>
    );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="grid gap-1">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="min-w-0 break-words">{children}</dd>
        </div>
    );
}

function Delivery({ label, sentAt }: { label: string; sentAt: string | null }) {
    return (
        <li className="flex gap-2.5">
            {sentAt ? (
                <CircleCheck
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                />
            ) : (
                <CircleDashed
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                />
            )}
            <span>
                {label}
                <span className="block text-xs text-muted-foreground">
                    {sentAt ? `Sent ${formatDateTime(sentAt)}` : 'Not sent'}
                </span>
            </span>
        </li>
    );
}

export default function ShowEnquiry({ enquiry, emailReady }: Props) {
    const [copied, copy] = useClipboard();
    const isDelivered = enquiry.notified_at && enquiry.confirmed_at;

    return (
        <>
            <Head title={`Enquiry from ${enquiry.name}`} />
            <AdminPage
                title={enquiry.name}
                description={`Asked about: ${enquiry.service_label}`}
                actions={
                    <div className="flex items-center gap-2">
                        <Select
                            value={enquiry.status}
                            onValueChange={(status) =>
                                router.patch(
                                    update(enquiry.id),
                                    { status },
                                    { preserveScroll: true },
                                )
                            }
                        >
                            <SelectTrigger aria-label="Status" className="w-36">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {choices.map((status) => {
                                    const { label, icon: Icon } =
                                        statuses[status];

                                    return (
                                        <SelectItem key={status} value={status}>
                                            <Icon aria-hidden />
                                            {label}
                                        </SelectItem>
                                    );
                                })}
                            </SelectContent>
                        </Select>

                        <Dialog>
                            <DialogTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    aria-label="Delete enquiry"
                                >
                                    <Trash2 aria-hidden />
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogTitle>Delete this enquiry?</DialogTitle>
                                <DialogDescription>
                                    The message from {enquiry.name} and your
                                    replies will be removed for good. To keep a
                                    record, set the status to Closed instead.
                                </DialogDescription>
                                <DialogFooter className="gap-2">
                                    <DialogClose asChild>
                                        <Button variant="secondary">
                                            Cancel
                                        </Button>
                                    </DialogClose>
                                    <Button
                                        variant="destructive"
                                        onClick={() =>
                                            router.delete(destroy(enquiry.id))
                                        }
                                    >
                                        Delete enquiry
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                }
            >
                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
                    <div className="grid gap-4">
                        <Message
                            name={enquiry.name}
                            date={enquiry.created_at}
                            note={enquiry.email}
                        >
                            {enquiry.message}
                        </Message>

                        {enquiry.replies.map(
                            ({ id, body, created_at, user }) => (
                                <Message
                                    key={id}
                                    name={user?.name ?? 'Former team member'}
                                    date={created_at}
                                    note={`Replied to ${enquiry.email}`}
                                >
                                    {body}
                                </Message>
                            ),
                        )}

                        <Card className="gap-4">
                            <CardHeader>
                                <CardTitle>Reply by email</CardTitle>
                                <CardDescription>
                                    {emailReady ? (
                                        `Goes to ${enquiry.email}. Their answer arrives in your mailbox.`
                                    ) : (
                                        <>
                                            Add your{' '}
                                            <Link
                                                href={emailSettings()}
                                                className="font-medium text-brand underline underline-offset-4"
                                            >
                                                email settings
                                            </Link>{' '}
                                            to send replies from here.
                                        </>
                                    )}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Form
                                    {...reply.form(enquiry.id)}
                                    options={{ preserveScroll: true }}
                                    resetOnSuccess
                                    className="grid gap-3"
                                >
                                    {({ errors, processing }) => (
                                        <>
                                            <Label
                                                htmlFor="body"
                                                className="sr-only"
                                            >
                                                Your reply
                                            </Label>
                                            <textarea
                                                id="body"
                                                name="body"
                                                rows={7}
                                                required
                                                maxLength={10000}
                                                disabled={!emailReady}
                                                aria-invalid={Boolean(
                                                    errors.body,
                                                )}
                                                placeholder={`Hello ${enquiry.name.split(' ')[0]},`}
                                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive md:text-sm"
                                            />
                                            <InputError message={errors.body} />
                                            <Button
                                                disabled={
                                                    processing || !emailReady
                                                }
                                                className="justify-self-start"
                                            >
                                                {processing ? (
                                                    <Spinner />
                                                ) : (
                                                    <Send aria-hidden />
                                                )}
                                                Send reply
                                            </Button>
                                        </>
                                    )}
                                </Form>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid gap-4">
                        <Card className="gap-4">
                            <CardHeader>
                                <CardTitle>Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <dl className="grid gap-4 text-sm">
                                    <Detail label="Email">
                                        <span className="flex items-center gap-1">
                                            <a
                                                href={`mailto:${enquiry.email}`}
                                                className="min-w-0 break-all underline underline-offset-4"
                                            >
                                                {enquiry.email}
                                            </a>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="size-7 shrink-0"
                                                aria-label="Copy email address"
                                                onClick={() =>
                                                    void copy(enquiry.email)
                                                }
                                            >
                                                {copied === enquiry.email ? (
                                                    <Check aria-hidden />
                                                ) : (
                                                    <Copy aria-hidden />
                                                )}
                                            </Button>
                                        </span>
                                    </Detail>
                                    <Detail label="Service">
                                        {enquiry.service_label}
                                    </Detail>
                                    <Detail label="Received">
                                        {formatDateTime(enquiry.created_at)}
                                    </Detail>
                                </dl>
                            </CardContent>
                        </Card>

                        <Card className="gap-4">
                            <CardHeader>
                                <CardTitle>Automatic emails</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-4 text-sm">
                                <ul className="grid gap-3">
                                    <Delivery
                                        label="Notification to your team"
                                        sentAt={enquiry.notified_at}
                                    />
                                    <Delivery
                                        label={`Confirmation to ${enquiry.name}`}
                                        sentAt={enquiry.confirmed_at}
                                    />
                                </ul>
                                {enquiry.mail_error && (
                                    <p className="rounded-md bg-red-50 p-3 text-xs break-words text-red-800 dark:bg-red-400/10 dark:text-red-200">
                                        {enquiry.mail_error}
                                    </p>
                                )}
                                {!isDelivered && emailReady && (
                                    <Form
                                        {...sendEmails.form(enquiry.id)}
                                        options={{ preserveScroll: true }}
                                    >
                                        {({ processing }) => (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                disabled={processing}
                                            >
                                                {processing && <Spinner />}
                                                Send now
                                            </Button>
                                        )}
                                    </Form>
                                )}
                            </CardContent>
                        </Card>

                        <Button asChild variant="ghost" size="sm">
                            <Link href={index()}>
                                <ArrowLeft aria-hidden />
                                All enquiries
                            </Link>
                        </Button>
                    </div>
                </div>
            </AdminPage>
        </>
    );
}

ShowEnquiry.layout = {
    breadcrumbs: [
        { title: 'Enquiries', href: index() },
        { title: 'Message', href: '' },
    ],
};

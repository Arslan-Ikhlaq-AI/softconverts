import { Form, Head, usePage } from '@inertiajs/react';
import { CircleCheck, MailWarning, Send } from 'lucide-react';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import AdminPage from '@/components/admin/admin-page';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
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
import { formatDateTime } from '@/lib/dates';
import { cn } from '@/lib/utils';
import { edit, test, update } from '@/routes/email-settings';
import type { EmailSettings } from '@/types';

type Encryption = EmailSettings['encryption'];

/** The port that mail servers use for each kind of encryption. */
const ports: Record<Encryption, number> = { ssl: 465, tls: 587 };

function Field({
    name,
    label,
    hint,
    error,
    className,
    ...input
}: ComponentProps<'input'> & {
    name: string;
    label: string;
    hint?: string;
    error?: string;
}) {
    const Control = input.type === 'password' ? PasswordInput : Input;

    return (
        <div className={cn('grid content-start gap-2', className)}>
            <Label htmlFor={name}>{label}</Label>
            <Control
                id={name}
                name={name}
                aria-invalid={Boolean(error)}
                aria-describedby={hint ? `${name}-hint` : undefined}
                {...input}
            />
            {hint && (
                <p
                    id={`${name}-hint`}
                    className="text-xs text-muted-foreground"
                >
                    {hint}
                </p>
            )}
            <InputError message={error} />
        </div>
    );
}

export default function EmailSettingsPage({
    settings,
}: {
    settings: EmailSettings | null;
}) {
    const { auth, contactEmail, name } = usePage().props;
    const [encryption, setEncryption] = useState<Encryption>(
        settings?.encryption ?? 'ssl',
    );
    const [port, setPort] = useState(String(settings?.port ?? ports.ssl));

    return (
        <>
            <Head title="Email settings" />
            <AdminPage
                title="Email settings"
                description="The mailbox that sends confirmations, replies and notifications."
            >
                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
                    <Form
                        {...update.form()}
                        options={{ preserveScroll: true }}
                        resetOnSuccess={['password']}
                        className="grid gap-4"
                    >
                        {({ errors, processing }) => (
                            <>
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Mail server</CardTitle>
                                        <CardDescription>
                                            Your email provider lists these as
                                            SMTP or outgoing mail settings.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="grid gap-5 sm:grid-cols-6">
                                        <Field
                                            name="host"
                                            label="SMTP host"
                                            placeholder="smtp.example.com"
                                            defaultValue={settings?.host}
                                            error={errors.host}
                                            required
                                            autoComplete="off"
                                            spellCheck={false}
                                            className="sm:col-span-6"
                                        />
                                        <div className="grid content-start gap-2 sm:col-span-4">
                                            <Label htmlFor="encryption">
                                                Encryption
                                            </Label>
                                            <Select
                                                name="encryption"
                                                value={encryption}
                                                onValueChange={(
                                                    value: Encryption,
                                                ) => {
                                                    setEncryption(value);
                                                    setPort(
                                                        String(ports[value]),
                                                    );
                                                }}
                                            >
                                                <SelectTrigger
                                                    id="encryption"
                                                    className="w-full"
                                                >
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="ssl">
                                                        SSL/TLS
                                                    </SelectItem>
                                                    <SelectItem value="tls">
                                                        STARTTLS
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <InputError
                                                message={errors.encryption}
                                            />
                                        </div>
                                        <Field
                                            name="port"
                                            label="Port"
                                            type="number"
                                            min={1}
                                            max={65535}
                                            value={port}
                                            onChange={({ target }) =>
                                                setPort(target.value)
                                            }
                                            error={errors.port}
                                            required
                                            className="sm:col-span-2"
                                        />
                                        <Field
                                            name="username"
                                            label="Username"
                                            hint="Usually the full email address."
                                            placeholder={contactEmail}
                                            defaultValue={settings?.username}
                                            error={errors.username}
                                            required
                                            autoComplete="off"
                                            spellCheck={false}
                                            className="sm:col-span-3"
                                        />
                                        <Field
                                            name="password"
                                            label="Password"
                                            type="password"
                                            hint={
                                                settings
                                                    ? 'Saved. Leave empty to keep it.'
                                                    : 'Stored encrypted.'
                                            }
                                            error={errors.password}
                                            required={!settings}
                                            autoComplete="new-password"
                                            className="sm:col-span-3"
                                        />
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Addresses</CardTitle>
                                        <CardDescription>
                                            Who emails come from, and who hears
                                            about a new enquiry.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="grid gap-5 sm:grid-cols-2">
                                        <Field
                                            name="from_name"
                                            label="Sender name"
                                            defaultValue={
                                                settings?.from_name ?? name
                                            }
                                            error={errors.from_name}
                                            required
                                        />
                                        <Field
                                            name="from_address"
                                            label="Sender address"
                                            type="email"
                                            hint="Most providers only accept the address of the mailbox above."
                                            defaultValue={
                                                settings?.from_address ??
                                                contactEmail
                                            }
                                            error={errors.from_address}
                                            required
                                        />
                                        <Field
                                            name="notify_address"
                                            label="Send new enquiries to"
                                            type="email"
                                            hint="Use any inbox that you read."
                                            defaultValue={
                                                settings?.notify_address ??
                                                contactEmail
                                            }
                                            error={errors.notify_address}
                                            required
                                            className="sm:col-span-2"
                                        />
                                    </CardContent>
                                </Card>

                                <Button
                                    disabled={processing}
                                    className="justify-self-start"
                                >
                                    {processing && <Spinner />}
                                    Save settings
                                </Button>
                            </>
                        )}
                    </Form>

                    <Card className="gap-5">
                        <CardHeader>
                            <CardTitle>Test it</CardTitle>
                            <CardDescription>
                                {settings
                                    ? 'Uses the settings as they were last saved.'
                                    : 'Save your settings first.'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-5">
                            {settings &&
                                (settings.tested_at ? (
                                    <p className="flex gap-2.5 text-sm">
                                        <CircleCheck
                                            aria-hidden
                                            className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                                        />
                                        Working. Last test sent{' '}
                                        {formatDateTime(settings.tested_at)}.
                                    </p>
                                ) : (
                                    <p className="flex gap-2.5 text-sm">
                                        <MailWarning
                                            aria-hidden
                                            className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400"
                                        />
                                        These settings have not been tested.
                                    </p>
                                ))}
                            <Form
                                {...test.form()}
                                options={{ preserveScroll: true }}
                                className="grid gap-4"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <Field
                                            name="address"
                                            label="Send a test to"
                                            type="email"
                                            defaultValue={auth.user.email}
                                            error={errors.address}
                                            disabled={!settings}
                                            required
                                        />
                                        <Button
                                            variant="outline"
                                            disabled={processing || !settings}
                                        >
                                            {processing ? (
                                                <Spinner />
                                            ) : (
                                                <Send aria-hidden />
                                            )}
                                            Send test email
                                        </Button>
                                    </>
                                )}
                            </Form>
                        </CardContent>
                    </Card>
                </div>
            </AdminPage>
        </>
    );
}

EmailSettingsPage.layout = {
    breadcrumbs: [{ title: 'Email settings', href: edit() }],
};

import { Form, Head, router } from '@inertiajs/react';
import { CircleCheck } from 'lucide-react';
import AdminPage from '@/components/admin/admin-page';
import InputError from '@/components/input-error';
import CopyBox from '@/components/site/copy-box';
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
import { Spinner } from '@/components/ui/spinner';
import { formatDateTime } from '@/lib/dates';
import { destroy, edit, update } from '@/routes/google-settings';

type Props = {
    settings: { client_id: string; updated_at: string } | null;
    callback: string;
    origin: string;
};

export default function GoogleSettings({ settings, callback, origin }: Props) {
    return (
        <>
            <Head title="Google login" />
            <AdminPage
                title="Google login"
                description="Lets customers log in with their Google account. Admins always use their password."
            >
                <div className="grid items-start gap-4 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>1. Get the two codes</CardTitle>
                            <CardDescription>
                                Free, and only needed once.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-5 text-sm">
                            <ol className="grid list-decimal gap-3 pl-5">
                                <li>
                                    Open{' '}
                                    <a
                                        href="https://console.cloud.google.com/auth/clients"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="font-medium underline"
                                    >
                                        Google Cloud, Clients
                                    </a>{' '}
                                    and make a project if it asks for one.
                                </li>
                                <li>
                                    Fill in the app name and your email. Choose
                                    “External”, so that everybody can log in.
                                </li>
                                <li>
                                    Create a client of the type “Web
                                    application” and paste the two addresses
                                    below.
                                </li>
                                <li>
                                    Under “Audience”, press “Publish app”.
                                    Otherwise only test users can log in.
                                </li>
                            </ol>
                            <div className="grid gap-2">
                                <span className="font-medium">
                                    Authorised JavaScript origin
                                </span>
                                <CopyBox text={origin} label="the origin" />
                            </div>
                            <div className="grid gap-2">
                                <span className="font-medium">
                                    Authorised redirect URI
                                </span>
                                <CopyBox
                                    text={callback}
                                    label="the redirect address"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>2. Enter them here</CardTitle>
                            <CardDescription>
                                The Google button appears on the login page once
                                you save.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            {settings && (
                                <p className="flex gap-2.5 text-sm">
                                    <CircleCheck
                                        aria-hidden
                                        className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                                    />
                                    On. Last saved{' '}
                                    {formatDateTime(settings.updated_at)}.
                                </p>
                            )}
                            <Form
                                {...update.form()}
                                options={{ preserveScroll: true }}
                                resetOnSuccess={['client_secret']}
                                className="grid gap-5"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="client_id">
                                                Client ID
                                            </Label>
                                            <Input
                                                id="client_id"
                                                name="client_id"
                                                required
                                                autoComplete="off"
                                                spellCheck={false}
                                                placeholder="1234-abc.apps.googleusercontent.com"
                                                defaultValue={
                                                    settings?.client_id
                                                }
                                            />
                                            <InputError
                                                message={errors.client_id}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="client_secret">
                                                Client secret
                                            </Label>
                                            <Input
                                                id="client_secret"
                                                name="client_secret"
                                                type="password"
                                                required={!settings}
                                                autoComplete="new-password"
                                            />
                                            <p className="text-xs text-muted-foreground">
                                                {settings
                                                    ? 'Saved. Leave empty to keep it.'
                                                    : 'Stored encrypted.'}
                                            </p>
                                            <InputError
                                                message={errors.client_secret}
                                            />
                                        </div>
                                        <div className="flex flex-wrap gap-3">
                                            <Button disabled={processing}>
                                                {processing && <Spinner />}
                                                Save
                                            </Button>
                                            {settings && (
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() =>
                                                        router.delete(
                                                            destroy().url,
                                                        )
                                                    }
                                                >
                                                    Turn off
                                                </Button>
                                            )}
                                        </div>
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

GoogleSettings.layout = {
    breadcrumbs: [{ title: 'Google login', href: edit() }],
};

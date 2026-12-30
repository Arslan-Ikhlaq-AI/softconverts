import { Form, Head } from '@inertiajs/react';
import GoogleButton from '@/components/google-button';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login, privacy } from '@/routes';
import { store } from '@/routes/register';

const fields = [
    { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
    {
        name: 'company',
        label: 'Shop or company name (optional)',
        required: false,
        type: 'text',
        autoComplete: 'organization',
    },
    {
        name: 'phone',
        label: 'Phone or WhatsApp',
        type: 'tel',
        autoComplete: 'tel',
    },
    {
        name: 'email',
        label: 'Email address',
        type: 'email',
        autoComplete: 'email',
    },
];

export default function Register({ google }: { google: boolean }) {
    return (
        <>
            <Head title="Create an account" />
            {google && <GoogleButton divider />}
            <Form
                {...store.form()}
                resetOnError={['password', 'password_confirmation']}
                className="grid gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        {fields.map(({ name, label, ...input }, index) => (
                            <div key={name} className="grid gap-2">
                                <Label htmlFor={name}>{label}</Label>
                                <Input
                                    id={name}
                                    name={name}
                                    required
                                    autoFocus={index === 0}
                                    aria-invalid={Boolean(errors[name])}
                                    {...input}
                                />
                                <InputError message={errors[name]} />
                            </div>
                        ))}
                        <div className="grid gap-2">
                            <Label htmlFor="password">Password</Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                required
                                minLength={8}
                                autoComplete="new-password"
                                aria-describedby="password-help"
                                aria-invalid={Boolean(errors.password)}
                            />
                            <p id="password-help" className="text-sm">
                                At least 8 characters, with a letter and a
                                number.
                            </p>
                            <InputError message={errors.password} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password_confirmation">
                                Password again
                            </Label>
                            <PasswordInput
                                id="password_confirmation"
                                name="password_confirmation"
                                required
                                autoComplete="new-password"
                            />
                        </div>
                        <Button
                            type="submit"
                            className="mt-2 w-full"
                            disabled={processing}
                        >
                            {processing && <Spinner />}
                            Create account
                        </Button>
                        <p className="text-center text-sm">
                            We use these details for your licence and to help
                            you. See our{' '}
                            <TextLink href={privacy()}>privacy policy</TextLink>
                            .
                        </p>
                        <p className="text-center text-sm">
                            Already have an account?{' '}
                            <TextLink href={login()}>Log in</TextLink>
                        </p>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Create your *account*',
    description: 'Free. It gives you the download and your licence key.',
};

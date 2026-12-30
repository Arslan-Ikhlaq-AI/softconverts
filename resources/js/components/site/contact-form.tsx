import { Form, Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { services } from '@/data/site';
import { privacy } from '@/routes';
import { store } from '@/routes/project-enquiries';

function Field({
    id,
    label,
    error,
    children,
}: {
    id: string;
    label: string;
    error?: string;
    children: ReactNode;
}) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-2 block font-medium text-site-heading"
            >
                {label}
            </label>
            {children}
            <FieldError id={id} error={error} />
        </div>
    );
}

function FieldError({ id, error }: { id: string; error?: string }) {
    return (
        error && (
            <p id={`${id}-error`} className="mt-1.5 text-sm text-[#b71c1c]">
                {error}
            </p>
        )
    );
}

const fieldProps = (id: string, error?: string) => ({
    id,
    name: id,
    required: true,
    className: 'site-field',
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
});

const choices = [
    ...services.map(({ id, label }) => ({ id, label })),
    { id: 'not-sure', label: 'Not sure yet' },
];

/** The service a link asked for, as in /contact?service=seo. */
function useChosenService() {
    const query = usePage().url.split('?')[1];
    const chosen = new URLSearchParams(query).get('service');

    return choices.some(({ id }) => id === chosen) ? chosen! : 'not-sure';
}

function Sent({ onAgain }: { onAgain: () => void }) {
    return (
        <div className="grid justify-items-center py-10 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-site-deep text-site-on-deep-accent">
                <Check aria-hidden className="size-7" strokeWidth={2.4} />
            </span>
            <p className="site-title mt-6 text-3xl">Message sent</p>
            <p className="mt-3 max-w-[360px]">
                Thank you. We will read it and reply by email with our
                questions.
            </p>
            <button
                type="button"
                onClick={onAgain}
                className="site-btn site-btn-outline site-btn-sm mt-7"
            >
                Send another message
            </button>
        </div>
    );
}

export default function ContactForm() {
    const service = useChosenService();
    const [sent, setSent] = useState(false);

    return (
        <>
            <div role="status">
                {sent && <Sent onAgain={() => setSent(false)} />}
            </div>
            {!sent && (
                <Form
                    {...store.form()}
                    options={{ preserveScroll: true }}
                    onSuccess={() => setSent(true)}
                    className="grid gap-6"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <Field
                                    id="name"
                                    label="Name"
                                    error={errors.name}
                                >
                                    <input
                                        {...fieldProps('name', errors.name)}
                                        autoComplete="name"
                                        maxLength={120}
                                    />
                                </Field>
                                <Field
                                    id="email"
                                    label="Email"
                                    error={errors.email}
                                >
                                    <input
                                        {...fieldProps('email', errors.email)}
                                        type="email"
                                        autoComplete="email"
                                    />
                                </Field>
                            </div>
                            <fieldset>
                                <legend className="mb-2 font-medium text-site-heading">
                                    What do you need?
                                </legend>
                                <div className="flex flex-wrap gap-2">
                                    {choices.map(({ id, label }) => (
                                        <label key={id} className="site-choice">
                                            <input
                                                type="radio"
                                                name="service"
                                                value={id}
                                                defaultChecked={id === service}
                                                className="sr-only"
                                            />
                                            {label}
                                        </label>
                                    ))}
                                </div>
                                <FieldError
                                    id="service"
                                    error={errors.service}
                                />
                            </fieldset>
                            <Field
                                id="message"
                                label="About your project"
                                error={errors.message}
                            >
                                <textarea
                                    {...fieldProps('message', errors.message)}
                                    rows={5}
                                    minLength={10}
                                    maxLength={5000}
                                    placeholder="What your business does, what slows it down, and what you would like instead."
                                />
                            </Field>
                            {/* Only bots fill this in, and their messages are dropped. */}
                            <div aria-hidden className="hidden">
                                <input
                                    type="text"
                                    name="leave_blank"
                                    tabIndex={-1}
                                    autoComplete="off"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="site-btn w-full"
                            >
                                {processing ? 'Sending...' : 'Send message'}
                                <ArrowUpRight aria-hidden />
                            </button>
                            <p className="-mt-2 text-sm">
                                We use these details only to answer you. Read
                                our{' '}
                                <Link
                                    href={privacy()}
                                    className="font-medium text-site-heading underline underline-offset-4"
                                >
                                    privacy policy
                                </Link>
                                .
                            </p>
                        </>
                    )}
                </Form>
            )}
        </>
    );
}

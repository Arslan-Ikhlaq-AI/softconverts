import { Form, Head, Link, usePage } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { update } from '@/routes/account/details';

export default function Details({ next }: { next: string }) {
    const { user } = usePage().props.auth;

    const fields = [
        {
            name: 'company',
            label: 'Shop or company name',
            autoComplete: 'organization',
            defaultValue: user.company ?? '',
        },
        {
            name: 'phone',
            label: 'Phone or WhatsApp',
            type: 'tel',
            autoComplete: 'tel',
            defaultValue: user.phone ?? '',
        },
    ];

    return (
        <>
            <Head title="Your shop" />
            <Form {...update.form()} className="grid gap-5">
                {({ processing, errors }) => (
                    <>
                        {fields.map(({ name, label, ...input }, index) => (
                            <div key={name} className="grid gap-2">
                                <Label htmlFor={name}>{label}</Label>
                                <Input
                                    id={name}
                                    name={name}
                                    autoFocus={index === 0}
                                    aria-invalid={Boolean(errors[name])}
                                    {...input}
                                />
                                <InputError message={errors[name]} />
                            </div>
                        ))}
                        <Button className="mt-2 w-full" disabled={processing}>
                            {processing && <Spinner />}
                            Save
                        </Button>
                        <Button variant="ghost" className="w-full" asChild>
                            <Link href={next}>Skip for now</Link>
                        </Button>
                    </>
                )}
            </Form>
        </>
    );
}

Details.layout = {
    title: 'Tell us about your *shop*',
    description: 'Optional. It helps us when you need support.',
};

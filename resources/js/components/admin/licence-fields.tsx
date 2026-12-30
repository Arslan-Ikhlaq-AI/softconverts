import InputError from '@/components/input-error';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Licence } from '@/types';

/** What was sold: shared by a new licence and an existing one. */
export default function LicenceFields({
    licence,
    errors,
}: {
    licence?: Licence;
    errors: Partial<Record<string, string>>;
}) {
    // The end of a trial is not the end of the licence that replaces it
    const end = licence?.kind === 'full' ? licence.expires_at : null;

    const fields = [
        {
            name: 'amount',
            label: 'Amount received, in Rs',
            type: 'number',
            min: 0,
            defaultValue: licence?.amount ?? '',
            help: 'Only you see this.',
        },
        {
            name: 'max_devices',
            label: 'Computers',
            type: 'number',
            min: 1,
            max: 100,
            required: true,
            defaultValue: licence?.max_devices ?? 1,
            help: 'How many can use this key at the same time.',
        },
        {
            name: 'expires_at',
            label: 'Ends on',
            type: 'date',
            defaultValue: end?.slice(0, 10) ?? '',
            help: 'Leave empty for a licence without an end.',
        },
        {
            name: 'note',
            label: 'Note',
            type: 'text',
            maxLength: 2000,
            defaultValue: licence?.note ?? '',
            help: 'Such as how it was paid. Only you see this.',
        },
    ];

    return (
        <>
            {fields.map(({ name, label, help, ...input }) => (
                <div key={name} className="grid content-start gap-2">
                    <Label htmlFor={name}>{label}</Label>
                    <Input
                        id={name}
                        name={name}
                        aria-describedby={`${name}-help`}
                        {...input}
                    />
                    <p
                        id={`${name}-help`}
                        className="text-xs text-muted-foreground"
                    >
                        {help}
                    </p>
                    <InputError message={errors[name]} />
                </div>
            ))}
            <div className="flex items-center gap-3 sm:col-span-2">
                <Checkbox id="send_email" name="send_email" value="1" />
                <Label htmlFor="send_email">
                    Email the key to the customer
                </Label>
            </div>
        </>
    );
}

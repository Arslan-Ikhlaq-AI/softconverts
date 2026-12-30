import { Form } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

type Props = {
    action: string;
    label: string;
    placeholder: string;
    value: string;
    /** Other filters to keep. */
    keep?: Record<string, string | null>;
};

export default function SearchForm({
    action,
    label,
    placeholder,
    value,
    keep = {},
}: Props) {
    return (
        <Form
            action={action}
            method="get"
            role="search"
            className="relative w-full sm:w-72"
        >
            <Search
                aria-hidden
                className="pointer-events-none absolute top-2.5 left-3 size-4 text-muted-foreground"
            />
            <Input
                key={value}
                type="search"
                name="search"
                aria-label={label}
                placeholder={placeholder}
                defaultValue={value}
                className="pl-9"
            />
            {Object.entries(keep).map(
                ([name, kept]) =>
                    kept && (
                        <input
                            key={name}
                            type="hidden"
                            name={name}
                            value={kept}
                        />
                    ),
            )}
        </Form>
    );
}

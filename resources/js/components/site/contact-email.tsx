import { usePage } from '@inertiajs/react';
import { Check, Copy } from 'lucide-react';
import { useClipboard } from '@/hooks/use-clipboard';

/** The company's email address, with a button that copies it. */
export default function ContactEmail() {
    const { contactEmail } = usePage().props;
    const [copied, copy] = useClipboard();

    return (
        <span className="flex items-center gap-2">
            <a
                href={`mailto:${contactEmail}`}
                className="min-w-0 text-lg font-semibold break-words underline decoration-site-accent decoration-2 underline-offset-[6px] transition-colors duration-300 hover:text-site-accent"
            >
                {contactEmail}
            </a>
            <button
                type="button"
                onClick={() => void copy(contactEmail)}
                aria-label="Copy email address"
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-300 hover:bg-current/10"
            >
                {copied ? (
                    <Check aria-hidden className="size-4.5" />
                ) : (
                    <Copy aria-hidden className="size-4.5" />
                )}
            </button>
            <span role="status" className="sr-only">
                {copied && 'Email address copied'}
            </span>
        </span>
    );
}

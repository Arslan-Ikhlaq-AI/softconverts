import { Check, Copy } from 'lucide-react';
import { useClipboard } from '@/hooks/use-clipboard';
import { cn } from '@/lib/utils';

/** A key or a command, with a button that copies it. */
export default function CopyBox({
    text,
    label,
    large = false,
}: {
    text: string;
    /** What is copied, for screen readers. */
    label: string;
    large?: boolean;
}) {
    const [copied, copy] = useClipboard();
    const done = copied === text;

    return (
        <div className="flex items-start gap-3 rounded-2xl bg-site-deep p-2 pl-5 text-site-on-deep">
            <code
                className={cn(
                    'min-w-0 flex-1 self-center py-2 font-mono break-all',
                    large
                        ? 'text-lg font-semibold tracking-wider sm:text-xl'
                        : 'text-sm leading-relaxed',
                )}
            >
                {text}
            </code>
            <button
                type="button"
                onClick={() => void copy(text)}
                aria-label={`Copy ${label}`}
                className="flex shrink-0 items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/20"
            >
                {done ? (
                    <Check aria-hidden className="size-4" />
                ) : (
                    <Copy aria-hidden className="size-4" />
                )}
                <span aria-live="polite">{done ? 'Copied' : 'Copy'}</span>
            </button>
        </div>
    );
}

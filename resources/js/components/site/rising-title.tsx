import { Fragment } from 'react';
import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';

type Props = {
    as?: 'h1' | 'h2';
    /** Wrap words in *asterisks* to give them the accent colour. */
    text: string;
    className?: string;
    accentClassName?: string;
};

/** A heading whose words rise into place one after another. */
export default function RisingTitle({
    as: Tag = 'h2',
    text,
    className,
    accentClassName = 'text-site-accent',
}: Props) {
    const [ref, shown] = useInView<HTMLHeadingElement>();
    const parts = text
        .split('*')
        .map((part) => part.split(' ').filter(Boolean));

    return (
        <Tag ref={ref} data-shown={shown} className={className}>
            <span className="sr-only">{text.replaceAll('*', '')}</span>
            <span aria-hidden>
                {parts.map((words, part) => {
                    const accent = part % 2 === 1;
                    const before = parts.slice(0, part).flat().length;

                    return (
                        <Fragment key={part}>
                            <span
                                className={cn(
                                    accent && 'whitespace-nowrap',
                                    accent && accentClassName,
                                )}
                            >
                                {words.map((word, index) => (
                                    <Fragment key={index}>
                                        {index > 0 && ' '}
                                        <span className="site-word">
                                            <span
                                                style={
                                                    {
                                                        '--i': before + index,
                                                    } as React.CSSProperties
                                                }
                                            >
                                                {word}
                                            </span>
                                        </span>
                                    </Fragment>
                                ))}
                            </span>{' '}
                        </Fragment>
                    );
                })}
            </span>
        </Tag>
    );
}

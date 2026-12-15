import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';

type Props = {
    /** One or two words above the title. */
    label: string;
    /** Wrap words in *asterisks* to give them the accent colour. */
    title: string;
    text?: string;
};

/** The centred heading of a section. */
export default function SectionTitle({ label, title, text }: Props) {
    return (
        <Reveal className="mx-auto max-w-[820px] text-center">
            <p className="font-medium text-site-accent-text">{label}</p>
            <RisingTitle
                className="site-title mt-3 text-[clamp(2rem,4.2vw,3.4rem)]"
                text={title}
            />
            {text && (
                <p className="mx-auto mt-5 max-w-[600px] text-lg text-balance">
                    {text}
                </p>
            )}
        </Reveal>
    );
}

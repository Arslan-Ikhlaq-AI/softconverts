import { Head, usePage } from '@inertiajs/react';

/** The title, description and main address of a public page, from content.json. */
export default function PageMeta() {
    const { meta } = usePage().props;

    return (
        meta && (
            <Head title={meta.title}>
                <meta
                    head-key="description"
                    name="description"
                    content={meta.description}
                />
                <link head-key="canonical" rel="canonical" href={meta.url} />
            </Head>
        )
    );
}

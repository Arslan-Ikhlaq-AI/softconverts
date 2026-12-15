import { Head } from '@inertiajs/react';
import Contact from '@/components/site/contact';
import PageIntro from '@/components/site/page-intro';
import PostCard from '@/components/site/post-card';
import Reveal from '@/components/site/reveal';
import { posts } from '@/data/blog';

export default function Blog() {
    const [newest, ...others] = posts;

    return (
        <>
            <Head title="Blog">
                <meta
                    head-key="description"
                    name="description"
                    content="Short articles on business software, AI assistants and SEO, written from projects SoftConverts has built."
                />
            </Head>
            <PageIntro
                page="Blog"
                title="Notes from *real projects*"
                text="Short, practical articles on planning software, using AI with care and being found in search."
            />

            <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-28">
                <Reveal>
                    <PostCard post={newest} wide />
                </Reveal>
                <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-24 lg:grid-cols-3">
                    {others.map((post, index) => (
                        <li key={post.slug}>
                            <Reveal delay={index * 100}>
                                <PostCard post={post} />
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>

            <Contact />
        </>
    );
}

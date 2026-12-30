import BrowserFrame from '@/components/site/browser-frame';
import PageIntro from '@/components/site/page-intro';
import PillLink from '@/components/site/pill-link';
import PostCard from '@/components/site/post-card';
import Reveal from '@/components/site/reveal';
import RisingTitle from '@/components/site/rising-title';
import { markedTitle, postDate, posts, readingTime } from '@/data/blog';
import { cn } from '@/lib/utils';

export default function BlogPost({ slug }: { slug: string }) {
    const index = Math.max(
        0,
        posts.findIndex((post) => post.slug === slug),
    );
    const post = posts[index];
    const next = [1, 2].map((step) => posts[(index + step) % posts.length]);

    return (
        <div key={post.slug}>
            <article>
                <PageIntro
                    page={post.topic}
                    parent={{ label: 'Blog', href: '/blog' }}
                    title={markedTitle(post)}
                    text={post.summary}
                >
                    <p className="flex flex-wrap items-center justify-center gap-x-3">
                        <time dateTime={post.date}>{postDate(post)}</time>
                        <span
                            aria-hidden
                            className="size-1 rounded-full bg-site-on-deep-accent"
                        />
                        {readingTime(post)}
                    </p>
                </PageIntro>

                <div className="mx-auto max-w-[760px] px-5 py-16 text-lg sm:px-8 lg:py-24">
                    {post.sections.map(
                        ({ heading, paragraphs, list, shot }, section) => (
                            <section
                                key={heading ?? section}
                                className={
                                    heading ? 'mt-12' : 'mt-5 first:mt-0'
                                }
                            >
                                {heading && (
                                    <h2 className="site-title mb-4 text-[clamp(1.5rem,2.6vw,2rem)]">
                                        {heading}
                                    </h2>
                                )}
                                {paragraphs?.map((paragraph) => (
                                    <p
                                        key={paragraph}
                                        className="mt-5 first:mt-0"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                                {list && (
                                    <ul
                                        className={cn(
                                            'grid gap-4',
                                            paragraphs && 'mt-6',
                                        )}
                                    >
                                        {list.map(({ title, text }) => (
                                            <li
                                                key={text}
                                                className="border-l-2 border-site-highlight pl-5"
                                            >
                                                <strong className="font-semibold text-site-heading">
                                                    {title}
                                                </strong>{' '}
                                                {text}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {shot && (
                                    <Reveal className="my-10 lg:-mx-16">
                                        <BrowserFrame shot={shot} />
                                    </Reveal>
                                )}
                            </section>
                        ),
                    )}
                    <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-site-card bg-site-soft p-7 sm:p-9">
                        <p className="max-w-[340px] text-xl leading-snug font-semibold tracking-[-0.02em] text-site-heading">
                            Working on something like this? Tell us about it.
                        </p>
                        <PillLink href="/contact">Contact us</PillLink>
                    </div>
                </div>
            </article>

            <aside className="border-t border-site-line">
                <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-28">
                    <RisingTitle
                        className="site-title text-[clamp(2rem,4vw,3.25rem)]"
                        text="Keep reading"
                    />
                    <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
                        {next.map((other, position) => (
                            <li key={other.slug}>
                                <Reveal delay={position * 100}>
                                    <PostCard post={other} />
                                </Reveal>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>
        </div>
    );
}

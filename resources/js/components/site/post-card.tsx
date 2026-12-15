import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import PostCover from '@/components/site/post-cover';
import type { Post } from '@/data/blog';
import { postDate, readingTime } from '@/data/blog';
import { cn } from '@/lib/utils';
import { show } from '@/routes/blog';

/** An article in a list. `wide` puts the text beside the picture. */
export default function PostCard({
    post,
    wide = false,
}: {
    post: Post;
    wide?: boolean;
}) {
    return (
        <Link
            href={show(post.slug)}
            viewTransition
            className={cn(
                'group block',
                wide && 'lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center',
            )}
        >
            <PostCover
                post={post}
                className={wide ? 'aspect-[1.6]' : 'aspect-[1.5]'}
            />
            <div className={cn('pt-6', wide && 'lg:py-0 lg:pl-14')}>
                <p className="font-medium text-site-accent-text">
                    {post.topic}
                </p>
                <h2
                    className={cn(
                        'site-title mt-2 transition-colors duration-300 group-hover:text-site-accent',
                        wide
                            ? 'text-[clamp(1.8rem,3.2vw,2.75rem)]'
                            : 'text-[clamp(1.4rem,2vw,1.7rem)]',
                    )}
                >
                    {post.title}
                </h2>
                <p className={cn('mt-3', wide && 'text-lg')}>{post.summary}</p>
                <p className="mt-5 flex flex-wrap items-center gap-x-3 text-[15px]">
                    <time dateTime={post.date}>{postDate(post)}</time>
                    <span
                        aria-hidden
                        className="size-1 rounded-full bg-site-accent"
                    />
                    {readingTime(post)}
                </p>
                {wide && (
                    <span className="mt-7 inline-flex items-center gap-2 font-semibold text-site-heading">
                        Read the article
                        <ArrowUpRight
                            aria-hidden
                            className="size-5 text-site-accent transition-transform duration-300 group-hover:rotate-45"
                        />
                    </span>
                )}
            </div>
        </Link>
    );
}

import BrowserFrame from '@/components/site/browser-frame';
import type { Post } from '@/data/blog';
import { posts } from '@/data/blog';
import { cn } from '@/lib/utils';

/** The picture of an article: a screen that runs off a coloured tile. */
export default function PostCover({
    post,
    className,
}: {
    post: Post;
    className?: string;
}) {
    const card = (posts.indexOf(post) % 4) + 1;

    return (
        <div
            aria-hidden
            style={{ background: `var(--site-card-${card})` }}
            className={cn(
                'relative overflow-hidden rounded-site-card',
                className,
            )}
        >
            <BrowserFrame
                shot={post.cover}
                className="absolute top-[14%] left-[10%] w-full origin-top-left transition-transform duration-1000 ease-site group-hover:scale-[1.04]"
            />
        </div>
    );
}

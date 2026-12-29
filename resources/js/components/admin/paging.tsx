import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Page } from '@/types';

function PageButton({
    href,
    label,
    icon: Icon,
}: {
    href: string | null;
    label: string;
    icon: typeof ChevronLeft;
}) {
    return href ? (
        <Button asChild variant="outline" size="icon">
            <Link href={href} aria-label={label} preserveScroll>
                <Icon aria-hidden />
            </Link>
        </Button>
    ) : (
        <Button variant="outline" size="icon" aria-label={label} disabled>
            <Icon aria-hidden />
        </Button>
    );
}

/** Where you are in a long list, with the buttons to move through it. */
export default function Paging({ page }: { page: Page<unknown> }) {
    return (
        page.total > 0 && (
            <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
                <p>
                    {page.from ?? 0}–{page.to ?? 0} of {page.total}
                </p>
                <div className="flex gap-2">
                    <PageButton
                        href={page.prev_page_url}
                        label="Previous page"
                        icon={ChevronLeft}
                    />
                    <PageButton
                        href={page.next_page_url}
                        label="Next page"
                        icon={ChevronRight}
                    />
                </div>
            </div>
        )
    );
}

import type { ReactNode } from 'react';

type Props = {
    title: string;
    description?: string;
    /** Buttons beside the title. */
    actions?: ReactNode;
    children: ReactNode;
};

/** The title and spacing that every page of the admin panel shares. */
export default function AdminPage({
    title,
    description,
    actions,
    children,
}: Props) {
    return (
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 md:p-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="text-2xl font-semibold tracking-tight break-words">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-1 text-sm text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
                {actions}
            </header>
            {children}
        </div>
    );
}

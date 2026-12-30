import content from '@/data/content.json';
import type { Shot, WorkStep } from '@/data/site';
import { softStationery } from '@/data/site';

export type Platform = 'windows' | 'linux';

export type DesktopApp = (typeof content.apps)[number] & {
    cover: Shot;
    features: { title: string; text: string }[];
    steps: WorkStep[];
    requirements: Record<Platform, string>;
};

/** The name, headline, summary and trial of each app are in content.json. */
const details: Record<
    string,
    Omit<DesktopApp, keyof (typeof content.apps)[number]>
> = {
    'soft-stationery': {
        cover: softStationery.cover,
        features: softStationery.features,
        steps: softStationery.steps ?? [],
        requirements: {
            windows: 'Windows 10 or 11, 64-bit',
            linux: 'Ubuntu 22.04 or newer, 64-bit',
        },
    },
};

export const apps: DesktopApp[] = content.apps.map((app) => ({
    ...app,
    ...details[app.slug],
}));

export const platforms: Record<Platform, string> = {
    windows: 'Windows',
    linux: 'Ubuntu Linux',
};

export const findApp = (slug: string) =>
    apps.find((app) => app.slug === slug) ?? apps[0];

/** Such as "58 MB". */
export const fileSize = (bytes: number) =>
    `${Math.max(1, Math.round(bytes / 1_000_000))} MB`;

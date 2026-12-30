import type { User } from './auth';

/** One page of a long list, as Laravel sends it. */
export type Page<T> = {
    data: T[];
    from: number | null;
    to: number | null;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

export type LicenceStatus =
    | 'unused'
    | 'trial'
    | 'active'
    | 'expired'
    | 'blocked';

export type LicenceDevice = {
    id: number;
    device_id: string;
    name: string | null;
    platform: 'windows' | 'linux';
    app_version: string | null;
    ip: string | null;
    last_seen_at: string;
    released_at: string | null;
    created_at: string;
};

export type Customer = Pick<
    User,
    'id' | 'name' | 'email' | 'phone' | 'company'
>;

export type Licence = {
    id: number;
    user_id: number | null;
    app: string;
    app_name: string;
    kind: 'trial' | 'full';
    status: LicenceStatus;
    /** The last four letters. The whole key is only on the page of the licence. */
    key_end: string;
    max_devices: number;
    trial_days: number | null;
    started_at: string | null;
    expires_at: string | null;
    shop_name: string | null;
    amount: number | null;
    paid_at: string | null;
    note: string | null;
    created_at: string;
    user?: Customer | null;
};

export type AppDownload = {
    id: number;
    app: string;
    platform: 'windows' | 'linux';
    version: string;
    via: 'website' | 'command';
    ip: string | null;
    user_agent: string | null;
    created_at: string;
    /** Empty once that customer's account is deleted. */
    user?: Customer | null;
};

export type Release = {
    id: number;
    app: string;
    platform: 'windows' | 'linux';
    version: string;
    file_name: string;
    size: number;
    sha256: string;
    downloads_count: number;
    created_at: string;
};

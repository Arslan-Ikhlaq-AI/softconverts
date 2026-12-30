export type User = {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    company?: string | null;
    /** Admins are the SoftConverts team. Everybody else is a customer. */
    is_admin?: boolean;
    /** False for a customer who has only ever used Google. */
    has_password?: boolean;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    /** Null for visitors. Pages behind the login can rely on it. */
    user: User;
};

export type Passkey = {
    id: number;
    name: string;
    authenticator: string | null;
    created_at_diff: string;
    last_used_at_diff: string | null;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};

export type EnquiryStatus = 'new' | 'open' | 'replied' | 'closed';

export type Enquiry = {
    id: number;
    name: string;
    email: string;
    service: string;
    service_label: string;
    message: string;
    status: EnquiryStatus;
    /** When the team was emailed about it. */
    notified_at: string | null;
    /** When the visitor got a confirmation. */
    confirmed_at: string | null;
    mail_error: string | null;
    created_at: string;
};

export type EnquiryReply = {
    id: number;
    body: string;
    created_at: string;
    /** Empty once that person's account is deleted. */
    user: { id: number; name: string } | null;
};

export type EmailSettings = {
    host: string;
    port: number;
    encryption: 'ssl' | 'tls';
    username: string;
    from_address: string;
    from_name: string;
    notify_address: string;
    tested_at: string | null;
};

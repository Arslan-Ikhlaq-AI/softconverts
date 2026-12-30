const full = new Intl.DateTimeFormat('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
});
const day = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });
const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

/** Such as "15 Dec 2026, 14:05". */
export const formatDateTime = (date: string) => full.format(new Date(date));

/** Such as "3 hours ago". After a week, the date. */
export function timeAgo(date: string) {
    const minutes = Math.round((Date.parse(date) - Date.now()) / 60_000);

    if (minutes > -60) {
        return relative.format(Math.min(minutes, 0), 'minute');
    }

    if (minutes > -60 * 24) {
        return relative.format(Math.round(minutes / 60), 'hour');
    }

    if (minutes > -60 * 24 * 7) {
        return relative.format(Math.round(minutes / 60 / 24), 'day');
    }

    return day.format(new Date(date));
}

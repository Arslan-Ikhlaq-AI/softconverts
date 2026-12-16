import type { SVGAttributes } from 'react';

/**
 * The code brackets `<` and `>`, moved together so that they draw the S of
 * SoftConverts. Two lines with soft corners, in one colour each.
 * For sizes under 24px, pass a `strokeWidth` of about 3.8.
 */
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            strokeWidth={3.2}
            strokeLinecap="round"
            {...props}
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M19 3.6L7.3 11.19A2.4 2.4 0 0 0 7.3 15.21L13.2 19.04"
                fill="none"
                style={{ stroke: 'var(--logo-first, currentColor)' }}
            />
            <path
                d="M13 28.4L24.7 20.81A2.4 2.4 0 0 0 24.7 16.79L18.8 12.96"
                fill="none"
                style={{ stroke: 'var(--logo-second, currentColor)' }}
            />
        </svg>
    );
}

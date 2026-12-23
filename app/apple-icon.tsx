import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// Same mark as icon.svg on a full-bleed square: iOS rounds the corners itself.
export default function AppleIcon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#0a1a44',
                }}
            >
                <svg width="140" height="140" viewBox="0 0 32 32">
                    <defs>
                        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0" stopColor="#60a5fa" />
                            <stop offset="1" stopColor="#22b8f5" />
                        </linearGradient>
                    </defs>
                    <circle cx="16" cy="16" r="14" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="3" />
                    <path d="M16 2a14 14 0 1 1-14 14" fill="none" stroke="url(#ring)" strokeWidth="3" strokeLinecap="round" />
                    <path fill="#fff" d="M10 8h8v4h-2v8h4v-2h4v6H10v-4h2v-8h-2z" />
                </svg>
            </div>
        ),
        {
            ...size,
        }
    );
}

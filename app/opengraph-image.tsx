import { ImageResponse } from 'next/og';
import { Mark, ogBackdrop, OgFrame, ogFonts, ogSize } from '@/lib/og';

export const alt = 'Liam Russell, Technical Lead. Dependable software in the AI-native era. liamr.co';
export const size = ogSize;
export const contentType = 'image/png';

const LIT = ['react', 'typescript', 'nextjs', 'dotnet', 'docker'];

export default async function OgImage() {
    const backdrop = await ogBackdrop(LIT);

    return new ImageResponse(
        (
            <OgFrame backdrop={backdrop}>
                <Mark size={92} />
                <div style={{ display: 'flex', marginTop: 22, fontSize: 148, lineHeight: 1.15, letterSpacing: -6 }}>
                    <span style={{ fontWeight: 600 }}>Liam</span>
                    <span
                        style={{
                            marginLeft: 34,
                            // Room for the negative tracking, which the clipped gradient would otherwise cut.
                            paddingRight: 10,
                            fontWeight: 300,
                            backgroundImage: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 40%, #0ea5e9 100%)',
                            backgroundClip: 'text',
                            color: 'transparent',
                        }}
                    >
                        Russell
                    </span>
                </div>
                <div style={{ display: 'flex', marginTop: 10, fontSize: 42, fontWeight: 600 }}>Technical Lead</div>
                <div style={{ display: 'flex', marginTop: 12, fontSize: 28, fontWeight: 300, color: '#b6c2d4' }}>Dependable software in the AI-native era</div>
            </OgFrame>
        ),
        { ...size, fonts: await ogFonts() },
    );
}

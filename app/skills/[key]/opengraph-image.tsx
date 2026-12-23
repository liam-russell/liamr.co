import { ImageResponse } from 'next/og';
import { Mark, ogBackdrop, OgFrame, OgSkillRing, ogFonts, ogSize } from '@/lib/og';
import { areaById } from '@/skills/areas';
import { browserData, browserSkillByKey } from '@/skills/browser-data';
import { proficiencyLabel } from '@/skills/proficiency-style';

export const alt = 'A skill from Liam Russell, Technical Lead';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
    return browserData.skills.map(({ key }) => ({ key }));
}

export default async function OgImage({ params }: { params: Promise<{ key: string }> }) {
    const { key } = await params;
    const skill = browserSkillByKey[key];
    const title = skill?.title ?? 'Skill not found';
    const backdrop = await ogBackdrop();

    return new ImageResponse(
        (
            <OgFrame backdrop={backdrop}>
                {skill && <OgSkillRing skill={skill} size={168} />}
                <div style={{ display: 'flex', justifyContent: 'center', maxWidth: 860, marginTop: 28, textAlign: 'center', fontSize: title.length > 22 ? 62 : 88, fontWeight: 600, lineHeight: 1.12, letterSpacing: -2.5 }}>
                    {title}
                </div>
                {skill && (
                    <div style={{ display: 'flex', marginTop: 14, fontSize: 30, fontWeight: 300, color: '#b6c2d4' }}>
                        {`${proficiencyLabel(skill.proficiency)} · ${areaById[skill.area].title}`}
                    </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', marginTop: 40, fontSize: 30 }}>
                    <Mark size={46} />
                    <span style={{ marginLeft: 16, fontWeight: 600 }}>Liam</span>
                    <span style={{ marginLeft: 9, fontWeight: 300, color: '#60a5fa' }}>Russell</span>
                </div>
            </OgFrame>
        ),
        { ...size, fonts: await ogFonts() },
    );
}

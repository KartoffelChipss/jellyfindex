import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { root } from 'astro:config/server';
import satori from 'satori';
import sharp from 'sharp';
import { parse as parseYaml } from 'yaml';
import { isBareLogo } from '@/lib/logo-shape';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export type OgCollection = 'clients' | 'plugins' | 'themes';

export type OgImageOptions =
    | {
          kind: 'page';
          eyebrow?: string;
          title: string;
          subtitle?: string;
      }
    | {
          kind: 'entry';
          collection: OgCollection;
          id: string;
          name: string;
          developerName: string;
          shortDescription: string;
      };

const require = createRequire(import.meta.url);
const font = (weight: number) =>
    readFileSync(require.resolve(`@fontsource/geist/files/geist-latin-${weight}-normal.woff`));

const fonts = [
    { name: 'Geist', data: font(400), weight: 400, style: 'normal' },
    { name: 'Geist', data: font(600), weight: 600, style: 'normal' },
    { name: 'Geist', data: font(700), weight: 700, style: 'normal' },
] as const;

const BACKGROUND = '#0a0a0a';
const FOREGROUND = '#fafafa';
const MUTED = 'rgba(250, 250, 250, 0.68)';

const ENTRY_LABELS: Record<OgCollection, string> = {
    clients: 'Jellyfin Client',
    plugins: 'Jellyfin Plugin',
    themes: 'Jellyfin Theme',
};

const WAVE =
    'M475.233,489.798C475.233,489.798 426.945,615.921 486.246,713.344C540.729,802.853 490.482,887.01 475.233,959.866';
const WAVE_OFFSETS = [
    [-505.445, 1423.466],
    [-515.864, 1211.222],
    [-500.314, 988.29],
];

function logoMarkSvg(color: string): string {
    const paths = WAVE_OFFSETS.map(
        ([x, y]) => `<path d="${WAVE}" transform="matrix(0,-1.401885,1.401885,0,${x},${y})"/>`
    ).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1081" fill="none"><g transform="matrix(1.168,0,0,1.168,-53.39,-75.5)" stroke="${color}" stroke-width="61">${paths}</g></svg>`;
}

const LOGO_MARK = `data:image/svg+xml;base64,${Buffer.from(logoMarkSvg(FOREGROUND)).toString('base64')}`;

const toDataUri = (buffer: Buffer, mime: string) =>
    `data:${mime};base64,${buffer.toString('base64')}`;

function readMeta(collection: OgCollection, id: string) {
    const entryDir = new URL(`../../content/${collection}/${id}/`, root);
    const meta = parseYaml(readFileSync(new URL('meta.yaml', entryDir), 'utf-8')) as {
        logo?: string;
        previewImages?: (string | { image: string })[];
    };
    const resolve = (path: string) => fileURLToPath(new URL(path, entryDir));
    const firstPreview = meta.previewImages?.[0];
    return {
        logoPath: meta.logo ? resolve(meta.logo) : undefined,
        previewPath: firstPreview
            ? resolve(typeof firstPreview === 'string' ? firstPreview : firstPreview.image)
            : undefined,
    };
}

async function backdrop(path: string): Promise<string> {
    const buffer = await sharp(path)
        .resize(120, 63, { fit: 'cover' })
        .blur(12)
        .modulate({ saturation: 1.5, brightness: 0.75 })
        .png()
        .toBuffer();
    return toDataUri(buffer, 'image/png');
}

async function imageAsPng(path: string, width: number, height: number, fit: 'contain' | 'cover') {
    const buffer = await sharp(path)
        .resize(width, height, { fit, background: '#0000' })
        .png()
        .toBuffer();
    return toDataUri(buffer, 'image/png');
}

function truncate(text: string, max: number): string {
    if (text.length <= max) return text;
    return `${text.slice(0, max).replace(/\s+\S*$/, '')}…`;
}

function Brand({ size = 44 }: { size?: number }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.32 }}>
            <img src={LOGO_MARK} width={size} height={size} />
            <span
                style={{
                    fontSize: size * 0.72,
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                    color: FOREGROUND,
                }}
            >
                jellyfindex
            </span>
        </div>
    );
}

function Frame({ background, children }: { background?: string; children: React.ReactNode }) {
    return (
        <div
            style={{
                width: OG_WIDTH,
                height: OG_HEIGHT,
                display: 'flex',
                position: 'relative',
                backgroundColor: BACKGROUND,
                fontFamily: 'Geist',
                color: FOREGROUND,
            }}
        >
            {background && (
                <img
                    src={background}
                    width={OG_WIDTH}
                    height={OG_HEIGHT}
                    style={{ position: 'absolute', inset: 0, opacity: 0.55 }}
                />
            )}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `linear-gradient(180deg, rgba(10,10,10,0.1) 0%, rgba(10,10,10,0.85) 100%)`,
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    padding: 72,
                }}
            >
                {children}
            </div>
        </div>
    );
}

function PageImage({ eyebrow, title, subtitle }: Extract<OgImageOptions, { kind: 'page' }>) {
    return (
        <Frame>
            <img
                src={LOGO_MARK}
                width={560}
                height={560}
                style={{ position: 'absolute', right: -90, top: 35, opacity: 0.07 }}
            />
            <Brand />
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    marginTop: 'auto',
                    maxWidth: 920,
                }}
            >
                {eyebrow && (
                    <span
                        style={{
                            fontSize: 26,
                            fontWeight: 600,
                            color: MUTED,
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            marginBottom: 18,
                        }}
                    >
                        {eyebrow}
                    </span>
                )}
                <span
                    style={{
                        fontSize: title.length > 32 ? 68 : 84,
                        fontWeight: 700,
                        letterSpacing: '-0.045em',
                        lineHeight: 1.02,
                    }}
                >
                    {title}
                </span>
                {subtitle && (
                    <span style={{ fontSize: 32, color: MUTED, marginTop: 24, lineHeight: 1.3 }}>
                        {truncate(subtitle, 140)}
                    </span>
                )}
            </div>
        </Frame>
    );
}

function EntryImage({
    collection,
    name,
    developerName,
    shortDescription,
    background,
    logo,
    preview,
}: Extract<OgImageOptions, { kind: 'entry' }> & {
    background?: string;
    logo?: { src: string; bare: boolean };
    preview?: string;
}) {
    const nameSize = name.length > 28 ? 60 : name.length > 18 ? 72 : 88;
    return (
        <Frame background={background}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Brand />
                <span
                    style={{
                        fontSize: 24,
                        fontWeight: 600,
                        padding: '10px 22px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(250,250,250,0.1)',
                        border: '1px solid rgba(250,250,250,0.18)',
                    }}
                >
                    {ENTRY_LABELS[collection]}
                </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 48, marginTop: 'auto' }}>
                {logo && (
                    <div
                        style={{
                            display: 'flex',
                            width: 216,
                            height: 216,
                            flexShrink: 0,
                            borderRadius: 48,
                            overflow: 'hidden',
                            backgroundColor: logo.bare ? '#171717' : '#ffffff',
                            border: '1px solid rgba(250,250,250,0.14)',
                            boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
                            padding: logo.bare ? 26 : 0,
                        }}
                    >
                        <img src={logo.src} width="100%" height="100%" />
                    </div>
                )}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                        minWidth: 0,
                    }}
                >
                    <span
                        style={{
                            fontSize: nameSize,
                            fontWeight: 700,
                            letterSpacing: '-0.045em',
                            lineHeight: 1.02,
                        }}
                    >
                        {name}
                    </span>
                    <span style={{ fontSize: 30, color: MUTED, marginTop: 14 }}>
                        by {developerName}
                    </span>
                    <span
                        style={{
                            fontSize: 30,
                            lineHeight: 1.35,
                            marginTop: 22,
                            color: 'rgba(250,250,250,0.88)',
                        }}
                    >
                        {truncate(shortDescription, preview ? 110 : 150)}
                    </span>
                </div>
                {preview && (
                    <div
                        style={{
                            display: 'flex',
                            width: 440,
                            height: 300,
                            flexShrink: 0,
                            borderRadius: 20,
                            overflow: 'hidden',
                            border: '1px solid rgba(250,250,250,0.18)',
                            boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
                        }}
                    >
                        <img src={preview} width={440} height={300} />
                    </div>
                )}
            </div>
        </Frame>
    );
}

async function renderEntry(options: Extract<OgImageOptions, { kind: 'entry' }>) {
    const { logoPath, previewPath } = readMeta(options.collection, options.id);
    const artworkPath = options.collection === 'themes' ? previewPath : logoPath;

    const [background, logo, preview] = await Promise.all([
        artworkPath ? backdrop(artworkPath) : undefined,
        options.collection !== 'themes' && logoPath
            ? (async () => {
                  const bare = await isBareLogo(
                      options.collection as 'clients' | 'plugins',
                      options.id
                  );
                  return { src: await imageAsPng(logoPath, 432, 432, 'contain'), bare };
              })()
            : undefined,
        options.collection === 'themes' && previewPath
            ? imageAsPng(previewPath, 880, 600, 'cover')
            : undefined,
    ]);

    return <EntryImage {...options} background={background} logo={logo} preview={preview} />;
}

export async function renderOgImage(options: OgImageOptions): Promise<Buffer> {
    const element = options.kind === 'entry' ? await renderEntry(options) : PageImage(options);
    const svg = await satori(element, {
        width: OG_WIDTH,
        height: OG_HEIGHT,
        fonts: fonts.map((f) => ({ ...f })),
    });
    return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

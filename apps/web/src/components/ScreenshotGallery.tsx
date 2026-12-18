import { useRef, useState } from 'react';
import { Lightbox } from '@/components/Lightbox';

export interface Screenshot {
    src: string;
    srcSet: string;
    fullSrc: string;
    width: number;
    height: number;
    title?: string;
    alt: string;
}

interface ScreenshotGalleryProps {
    screenshots: Screenshot[];
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const openerRef = useRef<HTMLButtonElement>(null);

    if (screenshots.length === 0) return null;

    return (
        <>
            <div className="flex gap-4 overflow-x-auto pb-2">
                {screenshots.map((screenshot, index) => (
                    <figure key={index} className="w-40 shrink-0 sm:w-52">
                        <button
                            type="button"
                            onClick={(event) => {
                                openerRef.current = event.currentTarget;
                                setOpenIndex(index);
                            }}
                            aria-label={`Enlarge ${screenshot.alt}`}
                            className="block w-full cursor-zoom-in overflow-hidden rounded-2xl ring-1 ring-foreground/10 outline-none transition-shadow hover:shadow-lg focus-visible:ring-3 focus-visible:ring-ring"
                        >
                            <img
                                src={screenshot.src}
                                srcSet={screenshot.srcSet}
                                width={screenshot.width}
                                height={screenshot.height}
                                alt={screenshot.alt}
                                loading="lazy"
                                className="h-auto w-full"
                            />
                        </button>
                        {screenshot.title && (
                            <figcaption className="mt-2 text-xs text-pretty text-muted-foreground">
                                {screenshot.title}
                            </figcaption>
                        )}
                    </figure>
                ))}
            </div>

            <Lightbox
                images={screenshots}
                index={openIndex}
                openerRef={openerRef}
                onClose={() => setOpenIndex(null)}
            />
        </>
    );
}

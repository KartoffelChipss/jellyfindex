import { useRef, useState, type CSSProperties } from 'react';
import { Lightbox, altOf } from '@/components/Lightbox';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    useCarousel,
} from '@/components/ui/carousel';

export interface PreviewImage {
    src: string;
    srcSet: string;
    fullSrc: string;
    width: number;
    height: number;
    title?: string;
}

interface PreviewCarouselProps {
    images: PreviewImage[];
}

const aspectOf = (image: PreviewImage) => image.width / image.height;

function getStripAspect(images: PreviewImage[]): number {
    const aspects = images.map(aspectOf).sort((a, b) => a - b);
    const median = aspects[Math.floor(aspects.length / 2)];
    return Math.min(median, aspects[0] < 0.8 ? 1.25 : 16 / 9);
}

export function PreviewCarousel({ images }: PreviewCarouselProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const openerRef = useRef<HTMLButtonElement>(null);

    if (images.length === 0) return null;

    return (
        <div
            className="@container [--strip-max:20rem] sm:[--strip-max:24rem] lg:[--strip-max:30rem]"
            style={{ '--strip-aspect': getStripAspect(images) } as CSSProperties}
        >
            <Carousel opts={{ align: 'start', slidesToScroll: 'auto' }}>
                <CarouselContent>
                    {images.map((image, index) => (
                        <CarouselItem key={index} className="basis-auto">
                            <figure
                                className="w-[min(100cqw,var(--strip-height)*var(--aspect))] [--strip-height:min(var(--strip-max),100cqw/var(--strip-aspect))]"
                                style={{ '--aspect': aspectOf(image) } as CSSProperties}
                            >
                                <button
                                    type="button"
                                    onClick={(event) => {
                                        openerRef.current = event.currentTarget;
                                        setOpenIndex(index);
                                    }}
                                    aria-label={`Enlarge ${altOf(image, index)}`}
                                    className="relative block h-(--strip-height) w-full cursor-zoom-in overflow-hidden rounded-xl bg-muted/50 outline-none after:absolute after:inset-0 after:rounded-xl after:ring-1 after:ring-foreground/10 after:ring-inset focus-visible:after:ring-3 focus-visible:after:ring-ring"
                                >
                                    {aspectOf(image) > 1 && (
                                        <img
                                            src={image.src}
                                            alt=""
                                            loading="lazy"
                                            className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-2xl"
                                        />
                                    )}
                                    <img
                                        src={image.src}
                                        srcSet={image.srcSet}
                                        width={image.width}
                                        height={image.height}
                                        alt={altOf(image, index)}
                                        loading={index < 3 ? 'eager' : 'lazy'}
                                        className="relative size-full object-contain"
                                    />
                                </button>
                                {image.title && (
                                    <figcaption className="mt-2 truncate text-center text-xs text-muted-foreground">
                                        {image.title}
                                    </figcaption>
                                )}
                            </figure>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                {images.length > 1 && <StripControls />}
            </Carousel>

            <Lightbox
                images={images}
                index={openIndex}
                openerRef={openerRef}
                onClose={() => setOpenIndex(null)}
            />
        </div>
    );
}

function StripControls() {
    const { canScrollPrev, canScrollNext } = useCarousel();

    return (
        <div
            className={`mt-3 flex justify-end gap-2 ${canScrollPrev || canScrollNext ? '' : 'invisible'}`}
        >
            <CarouselPrevious size="icon-lg" className="static my-0" />
            <CarouselNext size="icon-lg" className="static my-0" />
        </div>
    );
}

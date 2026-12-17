import { useRef, useState, type CSSProperties, type RefObject } from 'react';
import { X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { Button } from '@/components/ui/button';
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
const altOf = (image: PreviewImage, index: number) => image.title ?? `Preview ${index + 1}`;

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

interface LightboxProps {
    images: PreviewImage[];
    index: number | null;
    openerRef: RefObject<HTMLButtonElement | null>;
    onClose: () => void;
}

function Lightbox({ images, index, openerRef, onClose }: LightboxProps) {
    const carouselRef = useRef<HTMLDivElement>(null);

    return (
        <Dialog.Root open={index !== null} onOpenChange={(open) => !open && onClose()}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm data-open:animate-in data-open:fade-in-0" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed inset-0 z-50 text-white outline-none data-open:animate-in data-open:fade-in-0"
                    onOpenAutoFocus={(event) => {
                        // The carousel handles the arrow keys, so it needs the focus.
                        event.preventDefault();
                        carouselRef.current?.focus();
                    }}
                    onCloseAutoFocus={(event) => {
                        event.preventDefault();
                        openerRef.current?.focus({ preventScroll: true });
                    }}
                >
                    <Dialog.Title className="sr-only">Previews</Dialog.Title>
                    <Carousel
                        ref={carouselRef}
                        tabIndex={-1}
                        opts={{ startIndex: index ?? 0, loop: true }}
                        className="h-full outline-none"
                    >
                        <CarouselContent className="ml-0 h-dvh">
                            {images.map((image, i) => (
                                <CarouselItem
                                    key={i}
                                    className="flex flex-col items-center justify-center gap-3 px-4 py-16 sm:px-20"
                                    onClick={(event) => {
                                        if (event.target === event.currentTarget) onClose();
                                    }}
                                >
                                    <img
                                        src={image.fullSrc}
                                        width={image.width}
                                        height={image.height}
                                        alt={altOf(image, i)}
                                        loading="lazy"
                                        className="h-auto min-h-0 w-auto max-w-full rounded-lg object-contain"
                                    />
                                    <p className="shrink-0 text-center text-sm text-white/70">
                                        {image.title && `${image.title} · `}
                                        {i + 1} of {images.length}
                                    </p>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        {images.length > 1 && (
                            <>
                                <CarouselPrevious
                                    size="icon-lg"
                                    className={`${LIGHTBOX_BUTTON} top-auto bottom-4 left-4 sm:inset-y-0`}
                                />
                                <CarouselNext
                                    size="icon-lg"
                                    className={`${LIGHTBOX_BUTTON} top-auto right-4 bottom-4 sm:inset-y-0`}
                                />
                            </>
                        )}
                    </Carousel>
                    <Dialog.Close asChild>
                        <Button
                            variant="outline"
                            size="icon-lg"
                            className={`${LIGHTBOX_BUTTON} absolute top-4 right-4 rounded-full`}
                        >
                            <X />
                            <span className="sr-only">Close</span>
                        </Button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

const LIGHTBOX_BUTTON =
    'border-white/20 bg-black/60 text-white hover:bg-white/20 hover:text-white dark:border-white/20 dark:bg-black/60 dark:hover:bg-white/20';

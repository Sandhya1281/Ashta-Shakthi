import Image from 'next/image';

interface CommunityPhotoFeatureProps {
  src: string;
  alt: string;
  caption: string;
}

export default function CommunityPhotoFeature({ src, alt, caption }: CommunityPhotoFeatureProps) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <figure className="relative w-full aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-3xl border border-cream-300 shadow-md bg-charcoal-950/5">
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 768px) 100vw, 90vw"
          className="object-cover blur-2xl scale-110 opacity-45"
        />
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 90vw"
          className="relative z-10 object-contain"
        />
        <div aria-hidden="true" className="absolute inset-0 z-20 bg-gradient-to-t from-charcoal-950/70 via-charcoal-950/10 to-transparent" />
        <figcaption className="absolute bottom-4 left-4 right-4 z-30 text-white text-xs sm:text-sm font-medium drop-shadow-md">
          {caption}
        </figcaption>
      </figure>
    </section>
  );
}

import Image from "next/image";

type HeroImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export function HeroImage({ src, alt, priority = false, className = "" }: HeroImageProps) {
  return (
    <div className={`hero-image ${className}`.trim()}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}

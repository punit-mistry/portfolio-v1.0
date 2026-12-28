interface Props {
  slug: string;
  name: string;
  alt: string;
  sizes: string;
  mobile?: boolean;
  eager?: boolean;
  className?: string;
}

/** Responsive AVIF/WebP capture from public/work. */
export function Picture({ slug, name, alt, sizes, mobile, eager, className }: Props) {
  const widths = mobile ? [390, 780] : [640, 1280, 1920];
  const set = (ext: string) => widths.map((w) => `/work/${slug}/${name}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={`/work/${slug}/${name}-${widths[1]}.webp`} srcSet={set('webp')} sizes={sizes} alt={alt}
        width={mobile ? 390 : 1440} height={mobile ? 844 : 900} loading={eager ? 'eager' : 'lazy'} decoding="async"
        fetchPriority={eager ? 'high' : undefined}
      />
    </picture>
  );
}

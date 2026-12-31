type Props = {
  name: string;
  w: number;
  h: number;
  alt: string;
  /** Rough share of the screen the picture fills, so phones can load the small file. */
  sizes: string;
  phone?: boolean;
  first?: boolean;
};

export default function Picture({ name, w, h, alt, sizes, phone, first }: Props) {
  const [small, large] = phone ? [390, 780] : [900, 1684];
  return (
    <img
      src={`/work/${name}-${large}.webp`}
      srcSet={`/work/${name}-${small}.webp ${small}w, /work/${name}-${large}.webp ${large}w`}
      sizes={sizes} width={w} height={h} alt={alt} loading={first ? undefined : "lazy"}
    />
  );
}

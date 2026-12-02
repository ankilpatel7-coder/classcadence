import Image from "next/image";

// The logo file is the full lockup (mark + "ClassCadence" + "Learning
// System") — there's no clean way to crop just the mark without cutting
// into the wordmark, so every usage renders this one image at its native
// aspect ratio rather than pairing a separate icon with coded text.
const LOGO_ASPECT = 1831 / 1076;

type Props = {
  size?: number;
  className?: string;
};

export function Logo({ size = 32, className = "" }: Props) {
  return (
    <Image
      src="/logo.png"
      alt="ClassCadence"
      width={Math.round(size * LOGO_ASPECT)}
      height={size}
      priority
      className={className}
    />
  );
}

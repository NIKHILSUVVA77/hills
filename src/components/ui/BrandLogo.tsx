import Image from "next/image";

type Props = {
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
};

export function BrandLogo({
  className = "",
  priority = false,
  width = 480,
  height = 96,
}: Props) {
  return (
    <Image
      src="/innovatex-logo.png"
      alt="InnovateX Digital"
      width={width}
      height={height}
      priority={priority}
      className={`h-auto max-w-full object-contain ${className}`}
    />
  );
}

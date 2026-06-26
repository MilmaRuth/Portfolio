import Image from "next/image";

/**
 * Retrato circular com anel grosso — fiel ao wireframe (imagem 2).
 * Anel = border espesso (~6% do diâmetro) na cor #D8C3B0.
 * Folga mínima (p-1.5); a foto preenche o círculo interior.
 */
export default function FramedPortrait({
  src,
  alt,
  size = "lg",
  className = "",
}: {
  src: string;
  alt: string;
  size?: "lg" | "md";
  className?: string;
}) {
  const dims =
    size === "lg"
      ? "h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
      : "h-[220px] w-[220px] sm:h-[260px] sm:w-[260px]";

  const ring =
    size === "lg"
      ? "border-[18px] sm:border-[22px] lg:border-[26px]"
      : "border-[14px] sm:border-[16px]";

  return (
    <div
      className={`relative aspect-square ${dims} ${ring} rounded-full border-[#D8C3B0] p-1.5 animate-ring-in ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 80vw, 420px"
          className="object-cover object-top"
          priority
        />
      </div>
    </div>
  );
}
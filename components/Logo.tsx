import Image from "next/image";

/** A company or school logo on a white tile, so its real colours work in both themes. */
export default function Logo({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="logo">
      <Image src={src} alt={alt} width={120} height={60} />
    </span>
  );
}

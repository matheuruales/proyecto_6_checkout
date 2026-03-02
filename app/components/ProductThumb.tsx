import type { ReactNode } from "react";
import Image from "next/image";

const frames = {
  base: "flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm",
  inner: "flex h-11 w-11 items-center justify-center rounded-lg bg-slate-50",
};

function ProductImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={44}
      height={44}
      className="h-11 w-11 rounded-lg object-cover"
    />
  );
}

export function ProductThumb({ children }: { children: ReactNode }) {
  return (
    <div className={frames.base}>
      <div className={frames.inner}>{children}</div>
    </div>
  );
}

export function CaseThumb() {
  return (
    <ProductThumb>
      <ProductImage src="/icons/Silicone%20Case%20for%20iPhone%207.webp" alt="Silicone Case for iPhone 7" />
    </ProductThumb>
  );
}

export function PhoneThumb() {
  return (
    <ProductThumb>
      <ProductImage src="/icons/Tempered%20Glass%20for%20iPhone.jpg" alt="Tempered Glass for iPhone" />
    </ProductThumb>
  );
}

import Image from "next/image";

export default function HeroImage({ src, alt, className = "", unoptimized = false }) {
  return (
    <div className={`group relative mx-auto w-full max-w-[620px] ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-200/60 to-cyan-100/70 blur-2xl"
      />
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/80 bg-slate-100 shadow-[0_30px_90px_-35px_rgba(37,99,235,0.38)]">
        <Image
          src={src}
          alt={alt}
          fill
          preload
          unoptimized={unoptimized}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 620px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07152f]/15 via-transparent to-white/10"
        />
      </div>
    </div>
  );
}

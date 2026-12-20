import { asset, demo } from "@/lib/content";

export function Demo() {
  return (
    <section id="demo" className="bg-gray-5 px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="text-[32px] leading-[1.35] font-bold text-gray-90 sm:text-[48px]">
          {demo.title}
        </h1>
        <p className="mt-3 text-base text-balance leading-relaxed text-gray-70 sm:text-lg">
          {demo.lead}
        </p>
        <video
          aria-label={demo.title}
          className="mt-7 block h-auto w-full rounded-xl bg-black shadow-box sm:mt-10 sm:rounded-[20px]"
          width={1280}
          height={720}
          controls
          playsInline
          preload="metadata"
          poster={asset(demo.poster)}
        >
          <source src={asset(demo.src)} type="video/mp4" />
          <a href={asset(demo.src)}>시연 영상 파일 열기</a>
        </video>
      </div>
    </section>
  );
}

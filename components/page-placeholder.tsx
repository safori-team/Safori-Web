/** 단계별 개편 중 아직 만들지 않은 페이지에 잠시 보여 줍니다. */
export function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="bg-gray-5 px-5 pt-40 pb-32 text-center sm:pt-48">
      <h1 className="text-[40px] leading-[1.5] font-bold text-gray-90">
        {title}
      </h1>
      <p className="mt-4 text-[17px] leading-[1.5] text-gray-70">
        새 단장 중이에요. 곧 만나요!
      </p>
    </section>
  );
}

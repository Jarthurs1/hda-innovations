const screenshot = {
  src: "/simple-salon-calendar.webp",
  width: 473,
  height: 1024,
  alt: "Simple Salon calendar for Thursday, December 17",
} as const;

export function ProductScreenshot() {
  return (
    <div className="flex justify-center xl:-translate-x-[4.5rem]">
      <div className="relative w-fit max-w-full">
        <span
          aria-hidden="true"
          className="absolute top-[4.4rem] left-0 h-7 w-[3px] rounded-l-sm bg-[#5c656f] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
        />
        <span
          aria-hidden="true"
          className="absolute top-[6.7rem] left-0 h-11 w-[3px] rounded-l-sm bg-[#5c656f] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
        />
        <div className="rounded-[1.65rem] bg-[linear-gradient(160deg,#d5dbe2_0%,#8e98a3_12%,#3a424c_38%,#2a3138_70%,#8b949e_100%)] p-px shadow-[0_22px_40px_-18px_rgba(15,28,42,0.32),0_8px_16px_-12px_rgba(15,28,42,0.2)]">
          <div className="rounded-[1.6rem] bg-[#343b44] p-[5px]">
            <div className="rounded-[1.35rem] bg-[#12161b] p-px">
              <img
                src={screenshot.src}
                alt={screenshot.alt}
                width={screenshot.width}
                height={screenshot.height}
                decoding="async"
                className="h-auto w-auto max-h-[calc(100dvh-20.5rem)] max-w-[min(14.25rem,68vw)] rounded-[1.3rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

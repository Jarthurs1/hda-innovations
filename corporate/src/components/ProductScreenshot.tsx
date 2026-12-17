const screenshot = {
  src: "/simple-salon-calendar.webp",
  width: 473,
  height: 1024,
  alt: "Simple Salon calendar for Thursday, December 17",
} as const;

export function ProductScreenshot() {
  return (
    <div className="flex justify-center">
      <div className="relative w-fit max-w-full">
        <span
          aria-hidden="true"
          className="absolute top-[4.6rem] -left-[2px] h-8 w-[3px] rounded-l-sm bg-[#3a414a]"
        />
        <span
          aria-hidden="true"
          className="absolute top-[7.2rem] -left-[2px] h-12 w-[3px] rounded-l-sm bg-[#3a414a]"
        />
        <div className="rounded-[1.85rem] bg-[linear-gradient(165deg,#a3abb6_0%,#4a525c_16%,#171b20_52%,#6a727c_100%)] p-px shadow-[0_18px_34px_-16px_rgba(12,27,42,0.38)]">
          <div className="rounded-[1.8rem] bg-[#1c2128] p-[6px]">
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              decoding="async"
              className="h-auto w-[min(15rem,72vw)] rounded-[1.45rem]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

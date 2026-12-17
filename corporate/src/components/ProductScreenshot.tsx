const screenshot = {
  src: "/simple-salon-calendar.webp",
  width: 473,
  height: 1024,
  alt: "Simple Salon calendar for Thursday, December 17",
} as const;

export function ProductScreenshot() {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[300px] rounded-[2.15rem] border border-navy-900/10 bg-white p-1.5 shadow-[0_18px_40px_rgba(12,27,42,0.12)]">
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          decoding="async"
          className="h-auto w-full rounded-[1.75rem]"
        />
      </div>
    </div>
  );
}

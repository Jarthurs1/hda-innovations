type AppPhoneProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  emphasis?: boolean;
};

export function AppPhone({ src, alt, width, height, emphasis = false }: AppPhoneProps) {
  const frame = emphasis ? "w-[min(15.7rem,74vw)]" : "w-[min(14.25rem,68vw)]";

  return (
    <div className={`relative ${frame}`}>
      <span
        aria-hidden="true"
        className="absolute top-[4.2rem] left-0 h-6 w-[3px] rounded-l-sm bg-[#5c656f]"
      />
      <span
        aria-hidden="true"
        className="absolute top-[6.4rem] left-0 h-10 w-[3px] rounded-l-sm bg-[#5c656f]"
      />
      <div className="rounded-[1.55rem] bg-[linear-gradient(160deg,#d7dde3_0%,#8e98a3_12%,#3a424c_40%,#2a3138_72%,#8b949e_100%)] p-px shadow-[0_18px_32px_-16px_rgba(42,38,34,0.38),0_8px_14px_-12px_rgba(42,38,34,0.24)]">
        <div className="rounded-[1.5rem] bg-[#343b44] p-1">
          <div className="rounded-[1.28rem] bg-[#12161b] p-px">
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              decoding="async"
              loading="eager"
              className="h-auto w-full rounded-[1.22rem]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { site } from "../config/site.ts";
import { pages } from "../content/pages.ts";
import { Container } from "../components/Container.tsx";
import { Seo } from "../components/Seo.tsx";

const sculptureMask = {
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 16%, black 84%, transparent), linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
  maskImage:
    "linear-gradient(to right, transparent, black 16%, black 84%, transparent), linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
} as const;

export function HomePage() {
  return (
    <>
      <Seo title={pages.home.title} description={pages.home.description} path={pages.home.path} />
      <section className="relative flex flex-1 items-center overflow-hidden bg-[linear-gradient(165deg,#ffffff_0%,#f5f8fb_46%,#e5edf3_100%)]">
        <img
          src="/hero-sculpture.jpg"
          alt=""
          width={1200}
          height={900}
          className="pointer-events-none absolute top-1/2 left-[max(34rem,calc(50%-1rem))] hidden w-[min(40vw,560px)] -translate-y-1/2 select-none lg:block"
          style={sculptureMask}
        />
        <Container className="relative z-10 py-14 lg:py-0">
          <div className="max-w-lg">
            <h1 className="font-serif text-[2.05rem] leading-[1.14] tracking-tight text-navy-900 sm:text-[2.7rem] lg:text-[2.85rem] xl:text-[3.15rem]">
              <span className="block lg:whitespace-nowrap">Building solutions.</span>{" "}
              <span className="block lg:whitespace-nowrap">Simplifying business.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted md:text-lg md:leading-8">
              {site.supporting}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={pages.services.path}
                className="inline-flex items-center bg-navy-900 px-6 py-3 text-sm tracking-wide text-white transition-colors duration-200 hover:bg-navy-800"
              >
                View services
              </Link>
              <Link
                to={pages.products.path}
                className="inline-flex items-center border border-navy-900/80 bg-white/80 px-6 py-3 text-sm tracking-wide text-navy-900 transition-colors duration-200 hover:bg-navy-900 hover:text-white"
              >
                View products
              </Link>
            </div>
          </div>
          <img
            src="/hero-sculpture.jpg"
            alt=""
            width={1200}
            height={900}
            className="mx-auto mt-12 w-full max-w-md lg:hidden"
            style={sculptureMask}
          />
        </Container>
      </section>
    </>
  );
}

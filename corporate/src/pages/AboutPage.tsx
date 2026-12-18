import { pages } from "../content/pages.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { Section } from "../components/Section.tsx";
import { Seo } from "../components/Seo.tsx";

export function AboutPage() {
  return (
    <>
      <Seo title={pages.about.title} description={pages.about.description} path={pages.about.path} />
      <PageHeader title="About" />
      <Section tone="paper" containerClassName="flex flex-1 items-center py-6 md:py-8">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          <div>
            <h2 className="font-serif text-3xl tracking-tight text-navy-900">Technology with purpose.</h2>
            <div className="mt-5 max-w-xl space-y-5 text-base leading-8 text-muted">
              <p>
                HDA Innovations is an independent technology consulting and software development
                business based in Atlanta, Georgia.
              </p>
              <p>
                We focus on building practical software solutions that simplify business operations,
                improve efficiency and solve real-world challenges.
              </p>
              <p>
                Our approach combines product thinking, modern cloud architecture, artificial
                intelligence and hands-on software development to turn ideas into functional, scalable
                solutions.
              </p>
            </div>
          </div>
          <img
            src="/about-sculpture.webp"
            alt="Interlocking navy, slate, and silver geometric forms."
            width={960}
            height={720}
            decoding="async"
            className="mx-auto h-auto w-full max-w-xs lg:mr-0 lg:ml-auto"
          />
        </div>
      </Section>
    </>
  );
}

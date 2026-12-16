import { Link } from "react-router-dom";
import { pages } from "../content/pages.ts";
import { Container } from "../components/Container.tsx";
import { Seo } from "../components/Seo.tsx";

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found | HDA Innovations"
        description="The page you requested is not on the HDA Innovations website."
        path="/404"
        noIndex
      />
      <Container className="py-24">
        <p className="text-xs tracking-[0.16em] text-brand uppercase">404</p>
        <h1 className="mt-3 font-serif text-4xl text-navy-900">This page is not on the site.</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          The address may be mistyped, or the page may have moved.
        </p>
        <Link
          to={pages.home.path}
          className="mt-8 inline-flex bg-navy-900 px-5 py-2.5 text-sm text-white"
        >
          Back to home
        </Link>
      </Container>
    </>
  );
}

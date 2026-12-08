import { site } from "@/content/site";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Orbit from "@/components/ui/Orbit";
import Button from "@/components/ui/Button";

export const metadata = {
  title: site.blog.meta.title,
  description: site.blog.meta.description,
};

// Static "coming soon" page. When the blog API is ready, posts get listed here.
export default function BlogPage() {
  const { blog } = site;
  return (
    <>
      <Nav current="blog" />
      <main id="main" tabIndex={-1} className="outline-none">
        <section
          aria-labelledby="blog-title"
          className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-bg pt-32 pb-24 md:pt-40 md:pb-32"
        >
          <Orbit disc className="-right-[45vw] -bottom-[25vw] w-[120vw] opacity-80 lg:-right-[15vw] lg:-bottom-[20vw] lg:w-[min(1100px,75vw)]" speed="48s" />
          <Container className="relative">
            <Eyebrow>{blog.eyebrow}</Eyebrow>
            <h1 id="blog-title" className="text-h1 mt-6 max-w-[14ch] text-balance">
              {blog.title}
            </h1>
            <p className="text-body mt-8 max-w-[52ch] text-mute">{blog.intro}</p>

            {blog.topics.length > 0 && (
              <ul className="mt-10 flex flex-wrap gap-2">
                {blog.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-btn border border-line-strong px-3 py-1.5 font-mono text-[12px] tracking-[0.02em] text-fg/80"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-14 text-[15px] text-fg/85">{blog.note}</p>
            <div className="mt-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Button href={blog.cta.href} arrow className="w-full sm:w-auto">
                {blog.cta.label}
              </Button>
              <Button href={blog.back.href} variant="text">
                {blog.back.label}
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer current="blog" />
    </>
  );
}

import Image from "next/image";

const posts = [
  {
    title: "Editorial prompts: a practical framework",
    excerpt:
      "How to keep output minimal and premium while scaling volume with AI.",
    date: "Mar 2026",
    image: "/post-1.svg",
  },
  {
    title: "Creative testing without creative burnout",
    excerpt: "A lightweight loop for hooks, variants, and performance feedback.",
    date: "Mar 2026",
    image: "/post-2.svg",
  },
  {
    title: "From content to pipeline: the quiet metrics",
    excerpt:
      "What to measure when your marketing is designed to feel effortless.",
    date: "Mar 2026",
    image: "/post-3.svg",
  },
];

function BlogCard({
  title,
  excerpt,
  date,
  image,
}: {
  title: string;
  excerpt: string;
  date: string;
  image: string;
}) {
  return (
    <article className="overflow-hidden rounded-3xl border border-black/10 bg-white/80 shadow-[0_18px_60px_rgba(0,0,0,0.07)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white">
      <div className="relative h-44 w-full bg-zinc-100">
        <Image
          src={image}
          alt=""
          width={1200}
          height={600}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(800px_240px_at_50%_0%,rgba(0,0,0,0.12),transparent_65%)]" />
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
          {date}
        </p>
        <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-950">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-zinc-700">{excerpt}</p>
        <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950">
          Read
          <span aria-hidden="true" className="text-zinc-500">
            →
          </span>
        </div>
      </div>
    </article>
  );
}

export function Blog() {
  return (
    <section id="blog" className="border-t border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
              Нийтлэл
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl tracking-tight text-zinc-950 sm:text-4xl">
              Нийтлэлүүд
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-700">
          AI маркетинг, сошиал медиа стратеги, контент бүтээлт болон дижитал маркетингийн шинэ трендүүдийн талаар хэрэгтэй нийтлэл, зөвлөмжүүд.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {posts.map((p) => (
            <BlogCard
              key={p.title}
              title={p.title}
              excerpt={p.excerpt}
              date={p.date}
              image={p.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


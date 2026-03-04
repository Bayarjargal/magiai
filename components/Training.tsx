const courses = [
  {
    title: "Facebook & Instagram Hack 2026",
    description:
      "A modern playbook for creative testing, hooks, and conversion-first campaigns.",
    tag: "Live cohort",
  },
  {
    title: "AI Content Hack 2026",
    description:
      "Prompts, workflows, and guardrails to ship content daily without losing taste.",
    tag: "Self-paced",
  },
];

function CourseCard({
  title,
  description,
  tag,
}: {
  title: string;
  description: string;
  tag: string;
}) {
  return (
    <div className="rounded-3xl border border-black/10 bg-white/80 p-7 shadow-[0_20px_70px_rgba(0,0,0,0.08)] backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
          Training
        </p>
        <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-zinc-700">
          {tag}
        </span>
      </div>
      <h3 className="mt-4 font-[var(--font-serif)] text-2xl tracking-tight text-zinc-950">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-zinc-700">{description}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_45px_rgba(0,0,0,0.22)] transition hover:bg-zinc-900 active:bg-zinc-950"
        >
          Request syllabus
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-zinc-950 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition hover:bg-zinc-50 active:bg-white"
        >
          Ask a question
        </a>
      </div>
    </div>
  );
}

export function Training() {
  return (
    <section id="training" className="border-t border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
              Training
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl tracking-tight text-zinc-950 sm:text-4xl">
              Teach your team the system.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-700">
            Two compact courses that turn AI from “tools” into a consistent,
            tasteful content engine.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {courses.map((c) => (
            <CourseCard
              key={c.title}
              title={c.title}
              description={c.description}
              tag={c.tag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


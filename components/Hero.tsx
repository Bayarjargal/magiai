import Image from "next/image";
import Link from "next/link";

function IconGoogle(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={props.className ?? "h-5 w-5"}
    >
      <path
        d="M21.6 12.273c0-.81-.073-1.587-.209-2.332H12v4.41h5.38a4.6 4.6 0 0 1-1.995 3.018v2.86h3.23c1.89-1.742 2.985-4.31 2.985-7.956Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.7 0 4.965-.895 6.62-2.43l-3.23-2.86c-.895.6-2.04.955-3.39.955-2.607 0-4.816-1.76-5.605-4.12H3.06v2.95A9.998 9.998 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.395 13.545A5.99 5.99 0 0 1 6.08 12c0-.536.093-1.055.315-1.545V7.505H3.06A10.002 10.002 0 0 0 2 12c0 1.61.385 3.13 1.06 4.495l3.335-2.95Z"
        fill="#FBBC05"
      />
      <path
        d="M12 6.335c1.47 0 2.79.505 3.83 1.495l2.87-2.87C16.96 3.33 14.695 2 12 2 8.095 2 4.72 4.24 3.06 7.505l3.335 2.95c.79-2.36 2.998-4.12 5.605-4.12Z"
        fill="#EA4335"
      />
    </svg>
  );
}

function IconDots(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={props.className ?? "h-5 w-5"}
      fill="none"
    >
      <circle cx="6.25" cy="12" r="1.35" fill="currentColor" opacity="0.55" />
      <circle cx="12" cy="12" r="1.35" fill="currentColor" opacity="0.8" />
      <circle cx="17.75" cy="12" r="1.35" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

function IconArrow(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={props.className ?? "h-5 w-5"}
      fill="none"
    >
      <path
        d="M7 17L17 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M10 7h7v7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Watermark() {
  const lines = [
    "Draft a campaign that feels human, not automated.",
    "Write 10 hooks for a product launch. Keep it minimal.",
    "Repurpose long-form into shorts + carousels + emails.",
    "Optimize for clarity, intent, and customer outcomes.",
    "Generate variants. Keep the brand voice consistent.",
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -left-20 -top-24 h-[140%] w-[140%] rotate-[-14deg]">
        <div className="grid gap-6 opacity-[0.055]">
          {Array.from({ length: 10 }).map((_, row) => (
            <div
              key={row}
              className="flex gap-10 whitespace-nowrap font-[var(--font-mono)] text-[11px] tracking-tight text-zinc-950"
            >
              {Array.from({ length: 6 }).map((__, col) => (
                <span key={col} className="text-zinc-950">
                  {lines[(row + col) % lines.length]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative">
      <Watermark />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-14 pt-12 sm:px-6 md:grid-cols-2 md:gap-12 md:pb-20 md:pt-16">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 shadow-[0_10px_30px_rgba(0,0,0,0.04)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6C63FF]" />
            Хиймэл оюун ухаант дижитал маркетингийн агентлаг
          </p>

          <h1 className="font-[var(--font-serif)] text-4xl leading-[1.05] tracking-tight text-zinc-950 sm:text-5xl md:text-6xl">
          AI ашиглан 
            <br />
          маркетингээ автоматжуул.
          </h1>



          <div className="mt-8 w-full max-w-md rounded-2xl border border-black/10 bg-white/80 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.08)] backdrop-blur">
          <ul>
            <li>- Social хуудас хариуцах үйлчилгээ</li>
            <li>- AI content бүтээх</li>
            <li>- Чатбот хийх үйлчилгээ</li>
          </ul>

            <p className="mt-4 text-xs leading-5 text-zinc-600">
              Хиймэл оюун ухаанд суурилсан анхны дижитал маркетингийн агентлаг
            </p>
          </div>
{/* 
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-700">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              Content systems
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              Social automation
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              Performance creatives
            </span>
          </div> */}
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_30px_90px_rgba(0,0,0,0.12)]">
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_-20%,rgba(0,0,0,0.08),transparent_60%)]" />

            <Image
              src="/hero.png"
              alt="Monochrome cinematic marketing visual"
              width={1200}
              height={900}
              priority
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />

            <div className="absolute inset-x-5 bottom-5">
              <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/35 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur-xl">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black/10 text-white">
                  <IconDots className="h-5 w-5 text-white" />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white/90">
                    Ask Magic AI…
                  </p>
                </div>

                <Link
                  href="#contact"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/20 active:bg-white/15"
                  aria-label="Open"
                >
                  <IconArrow className="h-5 w-5" />
                </Link>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-zinc-600">
            <span className="font-[var(--font-mono)] tracking-tight">
              marketing.magicai.mn
            </span>
            {/* <span className="hidden sm:inline">Editorial. Minimal. Premium.</span> */}
          </div>
        </div>
      </div>
    </section>
  );
}


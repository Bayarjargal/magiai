import Link from "next/link";

function IconFacebook(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={props.className ?? "h-5 w-5"}
      fill="none"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M13.5 8.2H15v-2h-1.5C11.6 6.2 10.5 7.3 10.5 9v1.2H9v2h1.5V18h2.1v-5.8H15v-2h-2.4V9c0-.5.3-.8.9-.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconX(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={props.className ?? "h-5 w-5"}
      fill="none"
    >
      <path
        d="M8 6h3.2l2.5 3.4L16.8 6H19l-4.1 5.2L19 18h-3.2l-2.7-3.7L9.3 18H7l4.4-5.6L8 6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconLinkedIn(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={props.className ?? "h-5 w-5"}
      fill="none"
    >
      <path
        d="M6.5 9.5V18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M6.5 6.6h.01"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M10.5 18v-4.6c0-2.5 3.5-2.7 3.5 0V18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M14 11.7c.7-1.1 2.6-1.5 3.5-.4.4.5.5 1.2.5 1.9V18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconMail(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={props.className ?? "h-5 w-5"}
      fill="none"
    >
      <path
        d="M5.5 8.5h13v9h-13v-9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M6 9l6 5 6-5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-tight text-zinc-950">
              Magic AI Marketing
            </p>
            <p className="mt-1 text-sm text-zinc-600">AI ашиглан
            маркетингээ автоматжуул.</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-700">
            <Link href="#services" className="hover:text-zinc-950">
              Манай үйлчилгээ
            </Link>
            {/* <Link href="#training" className="hover:text-zinc-950">
              Training
            </Link> */}
            <Link href="#blog" className="hover:text-zinc-950">
              Нийтлэл
            </Link>
            <Link href="#contact" className="hover:text-zinc-950">
              Холбоо барих
            </Link>
          </div>

          <div className="flex items-center gap-3 text-zinc-600">
            <a
              href="https://www.facebook.com/profile.php?id=61586186406089"
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-black/10 bg-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition hover:bg-white hover:text-zinc-950"
            >
              <IconFacebook className="h-5 w-5" />
            </a>

            <a
              href="mailto:hello@magicai.mn"
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-black/10 bg-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition hover:bg-white hover:text-zinc-950"
            >
              <IconMail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-black/5 pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Magic AI Marketing. All rights reserved.</p>
          <p className="font-[var(--font-mono)] tracking-tight">
            marketing.magicai.mn
          </p>
        </div>
      </div>
    </footer>
  );
}


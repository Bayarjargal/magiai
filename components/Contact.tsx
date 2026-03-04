function Input({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-black/10 bg-white/90 px-4 py-3 text-sm text-zinc-950 shadow-[0_10px_30px_rgba(0,0,0,0.06)] outline-none transition placeholder:text-zinc-400 focus:border-black/20 focus:bg-white"
      />
    </label>
  );
}

function Textarea({
  label,
  placeholder,
}: {
  label: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
        {label}
      </span>
      <textarea
        placeholder={placeholder}
        rows={5}
        className="mt-2 w-full resize-none rounded-2xl border border-black/10 bg-white/90 px-4 py-3 text-sm text-zinc-950 shadow-[0_10px_30px_rgba(0,0,0,0.06)] outline-none transition placeholder:text-zinc-400 focus:border-black/20 focus:bg-white"
      />
    </label>
  );
}

export function Contact() {
  return (
    <section id="contact" className="border-t border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
              Холбоо барих
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl tracking-tight text-zinc-950 sm:text-4xl">
              Илүү дэлгэрэнгүй танилцуулга авах бол
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-700">
            Таны бизнесийг илүү хурдан өсгөнө, хөгжүүлэхэд бид таны туслах болно.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-black/10 bg-white/80 p-7 shadow-[0_20px_70px_rgba(0,0,0,0.08)] backdrop-blur">
            <form className="grid grid-cols-1 gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input label="Нэр" placeholder="Таны нэр" />
                <Input label="Имэйл" placeholder="you@company.com" type="email" />
              </div>
              <Input label="Компани / брэнд" placeholder="Компани / брэнд" />
              <Textarea
                label="Таны хийх зүйл"
                placeholder="Та юуг хөгжүүлэхийг хичээж байна вэ? Ямар санал байна вэ?"
              />
              <button
                type="button"
                className="mt-2 inline-flex items-center justify-center rounded-2xl bg-[#6C63FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_60px_rgba(108,99,255,0.25)] transition hover:brightness-105 active:brightness-95"
              >
                Send message
              </button>
              <p className="text-xs leading-5 text-zinc-600">
                Бид ихэвчлэн ажлын 1 өдрийн дотор хариу өгдөг.
              </p>
            </form>
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl border border-black/10 bg-white/75 p-7 shadow-[0_18px_60px_rgba(0,0,0,0.07)] backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
                    Company
                  </p>
                  <p className="mt-2 text-sm font-semibold text-zinc-950">
                    Magic AI Marketing
                  </p>
                  <p className="mt-1 text-sm text-zinc-700">
                    AI digital marketing agency
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
                    Email
                  </p>
                  <p className="mt-2 text-sm text-zinc-950">hello@magicai.mn</p>
                  <p className="mt-1 text-sm text-zinc-700">
                    marketing.magicai.mn
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-700">
                <span className="rounded-full border border-black/10 bg-white px-3 py-1">
                  Strategy
                </span>
                <span className="rounded-full border border-black/10 bg-white px-3 py-1">
                  Content
                </span>
                <span className="rounded-full border border-black/10 bg-white px-3 py-1">
                  Paid social
                </span>
                <span className="rounded-full border border-black/10 bg-white px-3 py-1">
                  Automation
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white/80 shadow-[0_20px_70px_rgba(0,0,0,0.08)]">
              <div className="relative aspect-[16/10] w-full">
                <iframe
                  title="Google Map"
                  src="https://www.google.com/maps?q=Ulaanbaatar&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


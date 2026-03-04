const services = [
  {
    title: "Social хуудас хариуцах үйлчилгээ",
    description: "Facebook, Instagram болон бусад сошиал сувгуудыг бүрэн хариуцан ажиллаж, AI ашиглан контент бүтээж, хэрэглэгчийн харилцааг автоматжуулж, таны бизнесийг илүү хурдан өсгөнө.",
  },
  {
    title: "AI content бүтээх",
    description: "Бид хиймэл оюун ухаан ашиглан таны бизнесийн онцлогт тохирсон маркетингийн контент бүтээж, сошиал пост, блог нийтлэл, бүтээгдэхүүний тайлбар болон сурталчилгааны текстийг хурдан, чанартай бэлтгэнэ.",
  },
  {
    title: "AI зураг бүтээх",
    description: "AI ашиглан таны брэндийн онцлогт тохирсон сошиал медиа зураг, рекламны креатив болон маркетингийн визуал контентуудыг хурдан, өвөрмөц байдлаар бүтээнэ.",
  },
  {
    title: "AI Poster бүтээх",
    description: "AI технологи ашиглан сурталчилгаа, урамшуулал болон маркетингийн кампанит ажилд зориулсан орчин үеийн poster, рекламны дизайн хурдан бүтээх үйлчилгээ.",
  },
  {
    title: "AI видео бүтээх",
    description: "AI технологи ашиглан сошиал медиа, сурталчилгаа болон маркетингийн зорилгод тохирсон богино хэмжээний видео контентуудыг хурдан бүтээх үйлчилгээ.",
  },
  {
    title: "Чатбот хийх үйлчилгээ",
    description: "AI болон автоматжуулалтын технологи ашиглан Facebook, Instagram болон веб сайтанд зориулсан чатбот хөгжүүлж, хэрэглэгчийн асуултад 24/7 хариу өгч, борлуулалтыг нэмэгдүүлнэ.",
  },
];

function ServiceCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-3xl border border-black/10 bg-white/75 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.07)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-zinc-950">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-zinc-700">{description}</p>
        </div>
        {/* <div className="mt-0.5 h-10 w-10 rounded-2xl border border-black/10 bg-zinc-50 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition group-hover:bg-white" /> */}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="border-t border-black/5">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
              Манай үйлчилгээ
            </p>
            <h2 className="mt-3 font-[var(--font-serif)] text-3xl tracking-tight text-zinc-950 sm:text-4xl">
              Бидний бүтээж буй шийдлүүд
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-700">
          Хиймэл оюун ухаан ашиглан бизнесийн маркетингийг илүү хурдан, үр дүнтэй болгох контент бүтээлт, автоматжуулалт болон хэрэглэгчийн харилцааны шийдлүүдийг бид хөгжүүлж байна.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard
              key={s.title}
              title={s.title}
              description={s.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


import Link from "next/link";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium tracking-tight text-zinc-700 transition-colors hover:text-zinc-950"
    >
      {children}
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#F5F5F4]/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Link
            href="#home"
            className="text-sm font-semibold tracking-tight text-zinc-950"
          >
            Magic AI
            <span className="text-zinc-600"> Marketing</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink href="#home">Нүүр хуудас</NavLink>
          <NavLink href="#services">Манай үйлчилгээ</NavLink>
          {/* <NavLink href="#training">Сургалт</NavLink> */}
          <NavLink href="#blog">Нийтлэл</NavLink>
          <NavLink href="#contact">Холбоо барих</NavLink>
        </nav>

        <div className="flex items-center gap-3">
      
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#6C63FF] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(108,99,255,0.25)] transition hover:brightness-105 active:brightness-95"
          >
           Үнийн санал авах
          </Link>
        </div>
      </div>
    </header>
  );
}


import Link from "next/link";

const FOOTER_NAV = [
  {
    label: "Opportunities",
    items: [
      { label: "Browse opportunities", href: "/marketplace" },
      { label: "Post an opportunity", href: "/marketplace/post" },
      { label: "See a demo", href: "/demo" },
    ],
  },
  {
    label: "Hitch",
    items: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy notice", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t-[0.5px] border-graphite bg-void">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {FOOTER_NAV.map((category) => (
            <div key={category.label}>
              <h2 className="text-label font-[510] text-ash">{category.label}</h2>
              <ul className="mt-2 flex flex-col">
                {category.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="inline-flex min-h-[44px] items-center text-body-sm text-mist transition-colors hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-graphite pt-8 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-hitch.svg" alt="Hitch" width={2748} height={798} className="h-7 w-auto self-start" />
          <p className="text-caption text-ash">© {new Date().getFullYear()} Hitch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

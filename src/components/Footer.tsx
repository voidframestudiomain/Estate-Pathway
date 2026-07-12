import Link from "next/link";
import { siteConfig } from "@/lib/realestate/config";

const COLUMNS: Array<[string, Array<[string, string]>]> = [
  [
    "Explore",
    [
      ["Buy", "/properties"],
      ["Rent", "/properties?type=rent"],
      ["Agents", "/agents"],
    ],
  ],
  [
    "Company",
    [
      ["About", "/about"],
      ["Contact", "/contact"],
    ],
  ],
];

const CITIES = ["Mumbai", "Bengaluru", "Gurgaon", "Pune", "Goa", "Jaipur"];

export default function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <p className="label">Practice</p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-neutral-500">
              Verified homes, honest pricing, one specialist from shortlist to
              registration.
            </p>
          </div>
          {COLUMNS.map(([title, links]) => (
            <div key={title}>
              <p className="label">{title}</p>
              <ul className="mt-4 space-y-2">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="link-sweep text-[13px]">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="label">Cities</p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-neutral-500">
              {CITIES.join(" · ")}
            </p>
            <p className="label mt-6">Hours</p>
            <p className="mt-2 text-[13px] text-neutral-500">
              Mon–Sat · 9:30–19:00 IST
            </p>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden
          className="font-display mt-20 select-none whitespace-nowrap text-[12.5vw] leading-none text-[#e3e0d9] md:text-[9vw]"
        >
          {siteConfig.name}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-6 text-[11px] text-neutral-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. RERA registered.
          </p>
          <p>Privacy · Terms</p>
        </div>
      </div>
    </footer>
  );
}

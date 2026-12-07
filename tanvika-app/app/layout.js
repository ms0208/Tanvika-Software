
import Link from "next/link";
import Image from "next/image";
import "./global.css";
import { Poppins } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Clock3,
  Globe,
  Megaphone,
  Palette,
  Bot,
  Layers3,
} from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});
// ==========================================
// WEBSITE NAVIGATION
// ==========================================

const services = [
  {
    title: "Web development",
    description: "Web applications, cloud infrastructure and scalable platforms.",
    href: "/services/web-development",
    icon: Globe,
  },
  {
    title: "Digital Marketing & SEO",
    description: "SEO, digital campaigns and performance-driven growth.",
    href: "/services/digital-marketing",
    icon: Megaphone,
  },
  {
    title: "Graphic Design & UI Systems",
    description: "Brand identity, creative design and digital experiences.",
    href: "/services/graphic-design",
    icon: Palette,
  },
  {
    title: "AI Agents & Chatbots",
    description: "Intelligent automation, AI agents and conversational systems.",
    href: "/services/ai-agents",
    icon: Bot,
  },
  {
    title: "WordPress & WooCommerce",
    description: "Custom WordPress websites and e-commerce solutions.",
    href: "/services/wordpress",
    icon: Layers3,
  },
];

const navigation = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Careers", href: "/careers" },
  {title: "Work/Case Studies", href: "/work" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Industries", href: "/industries" },
  { title: "Contact", href: "/contact" },
];

const footerLinks = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  { title: "Careers", href: "/careers" },
  { title: "Our Services", href: "/services" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Industries", href: "/industries" },
  { title: "Contact", href: "/contact" },
];

// ==========================================
// BRAND LOGO
// ==========================================

function BrandLogo({ dark = false }) {
  return (
    <Link
      href="/"
      aria-label="Tanvika Software Home"
      className="group relative inline-flex shrink-0 items-center gap-1.5"
    >
      {dark ? (
        <>
          <span className="text-[27px] font-black tracking-[-1.5px] text-white transition-colors duration-300 group-hover:text-blue-500">
            Tanvika
          </span>
          <span className="text-[27px] font-medium tracking-[-1.5px] text-slate-400 transition-colors duration-300 group-hover:text-blue-500">
            Software
          </span>
          <span className="absolute -bottom-1 left-0 h-[3px] w-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500 group-hover:w-full" />
        </>
      ) : (
        <Image
          src="/images/Tanvika-logo.png"
          alt=""
          width={200}
          height={100}
          className="h-auto w-[115px] object-contain sm:w-[150px]"
        />
      )}
    </Link>
  );
}

// ==========================================
// SERVICES DROPDOWN
// ==========================================

function ServicesDropdown() {
  return (
    <details className="group/services relative list-none">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 py-4 text-[15px] font-bold text-slate-600 transition-colors hover:text-blue-600 [&::-webkit-details-marker]:hidden">
        Services
        <ChevronDown
          size={16}
          className="transition-transform duration-300 group-open/services:rotate-180"
        />
      </summary>

      <div className="invisible absolute left-1/2 top-full z-50 w-[410px] -translate-x-1/2 translate-y-3 rounded-2xl border border-slate-100 bg-white p-3 opacity-0 shadow-[0_20px_60px_rgba(15,23,42,0.13)] transition-all duration-300 group-open/services:visible group-open/services:translate-y-0 group-open/services:opacity-100">
        <div className="px-3 py-3">
          <p className="text-[10px] font-extrabold uppercase tracking-[2px] text-blue-600">
            Our Expertise
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Technology solutions for ambitious businesses.
          </p>
        </div>

        <div className="space-y-1">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.href}
                href={service.href}
                className="group/item flex items-center gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-blue-50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover/item:bg-blue-600 group-hover/item:text-white">
                  <Icon size={21} strokeWidth={1.8} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-slate-800 transition-colors group-hover/item:text-blue-600">
                    {service.title}
                  </span>

                  <span className="mt-1 block text-[10px] leading-4 text-slate-500">
                    {service.description}
                  </span>
                </span>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-slate-300 transition-all group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-blue-600"
                />
              </Link>
            );
          })}
        </div>

        <div className="mt-2 border-t border-slate-100 px-3 pt-3">
          <Link
            href="/services"
            className="flex items-center justify-between py-2 text-[13px] font-bold text-blue-600 hover:text-cyan-600"
          >
            Explore All Services
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </details>
  );
}

// ==========================================
// GLOBAL HEADER
// ==========================================

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-[0_2px_15px_rgba(15,23,42,0.025)] backdrop-blur-xl">
      <div className="mx-auto flex h-[82px] w-full max-w-[1400px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">

        {/* LOGO */}

        <BrandLogo />

        {/* DESKTOP NAVIGATION */}

        <nav className="hidden items-center gap-7 xl:flex">
          {navigation.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-4 text-[15px] font-bold text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-600"
            >
              {item.title}
            </Link>
          ))}

          <ServicesDropdown />

          {navigation.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-4 text-[15px] font-bold text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-blue-600"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* DESKTOP CTA */}

        <Link
          href="/contact"
          className="hidden min-h-[47px] shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-[13px] font-bold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 xl:inline-flex"
        >
          Book a Consultation
          <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU */}

        <details className="group/mobile relative list-none xl:hidden">
          <summary
            aria-label="Open navigation menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-600 [&::-webkit-details-marker]:hidden"
          >
            <Menu
              size={23}
              className="group-open/mobile:hidden"
            />

            <X
              size={23}
              className="hidden group-open/mobile:block"
            />
          </summary>

          <div className="invisible absolute right-[-20px] top-[58px] max-h-[calc(100vh-100px)] w-[min(92vw,390px)] translate-y-3 overflow-y-auto rounded-b-2xl border border-slate-100 bg-white p-5 opacity-0 shadow-2xl transition-all duration-300 group-open/mobile:visible group-open/mobile:translate-y-0 group-open/mobile:opacity-100 sm:right-[-32px]">
            <nav className="flex flex-col gap-1">
              {navigation.slice(0, 2).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-4 py-3 text-[15px] font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  {item.title}
                </Link>
              ))}

              {/* MOBILE SERVICES */}

              <details className="group/mobile-services list-none">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-[15px] font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 [&::-webkit-details-marker]:hidden">
                  Services

                  <ChevronDown
                    size={18}
                    className="transition-transform group-open/mobile-services:rotate-180"
                  />
                </summary>

                <div className="ml-3 space-y-1 border-l-2 border-blue-100 py-2 pl-3">
                  {services.map((service) => {
                    const Icon = service.icon;

                    return (
                      <Link
                        key={service.href}
                        href={service.href}
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Icon size={18} className="shrink-0 text-blue-600" />
                        {service.title}
                      </Link>
                    );
                  })}

                  <Link
                    href="/services"
                    className="flex items-center gap-2 px-3 py-3 text-[13px] font-bold text-blue-600"
                  >
                    All Services
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </details>

              {navigation.slice(2).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-4 py-3 text-[15px] font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  {item.title}
                </Link>
              ))}

              <Link
                href="/contact"
                className="mt-3 flex min-h-[49px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Book a Consultation
                <ArrowUpRight size={17} />
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}

// ==========================================
// GLOBAL FOOTER
// ==========================================

function Footer() {
  return (
    <footer className="dark-dynamic relative overflow-hidden bg-[#081629] text-white">

      {/* FOOTER BACKGROUND */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">

        {/* TOP CTA */}

        <div className="grid gap-7 rounded-2xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-xl md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-10">
          <div>
            <span className="text-[10px] font-bold tracking-[2px] text-cyan-400">
              LET'S BUILD SOMETHING GREAT
            </span>

            <h2 className="mt-3 max-w-xl text-2xl font-extrabold leading-tight tracking-tight text-white md:text-3xl">
              Have an idea? Let's turn it into a powerful digital product.
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">
              Partner with Tanvika Software to create modern digital
              experiences, intelligent systems and scalable technology.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Start a Project
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/portfolio"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-bold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Our Work
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* FOOTER COLUMNS */}

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.2fr_1.1fr]">

          {/* COMPANY */}

          <div>
            <BrandLogo dark />

            <p className="mt-6 max-w-[290px] text-[13px] leading-7 text-slate-400">
              Tanvika Software builds modern digital products, intelligent
              software platforms and scalable technology solutions for
              ambitious businesses.
            </p>
          </div>
          {/* QUICK LINKS */}

          <div>
            <h3 className="text-[15px] font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-[13px] text-slate-400 transition-colors hover:text-cyan-400"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* SERVICES */}

          <div>
            <h3 className="text-[15px] font-bold text-white">
              Our Services
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="w-fit text-[13px] text-slate-400 transition-colors hover:text-cyan-400"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}

          <div>
            <h3 className="text-[15px] font-bold text-white">
              Get in Touch
            </h3>

            <div className="mt-6 space-y-5">

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-cyan-400" />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href="mailto:info@tanvikasoftware.com"
                    className="mt-1 block break-all text-[13px] text-slate-300 transition hover:text-cyan-400"
                  >
                    info@tanvikasoftware.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-cyan-400" />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <p className="mt-1 text-[13px] text-slate-300">
                    Contact us for details
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-cyan-400" />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Location
                  </p>
                  <p className="mt-1 text-[13px] text-slate-300">
                    India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 size={18} className="mt-0.5 shrink-0 text-cyan-400" />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    Working Hours
                  </p>
                  <p className="mt-1 text-[13px] text-slate-300">
                    Monday – Friday
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}

        <div className="mt-14 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 md:flex-row md:items-center">

          <div className="flex flex-wrap gap-6 text-[12px] text-slate-500">
            <Link
              href="/privacy-policy"
              className="transition hover:text-cyan-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-cyan-400"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-cyan-400"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}

// ==========================================
// ROOT LAYOUT
// ==========================================

export const metadata = {
  title: "Tanvika Software | Digital Products & AI Engineering",
  description:
    "Tanvika Software delivers modern web development, cloud platforms, digital marketing, graphic design and AI-powered software solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} min-h-screen bg-[#f8faff] font-[family-name:var(--font-poppins)] antialiased selection:bg-blue-100 selection:text-blue-900`}
      >
        <Header />

        <main className="min-h-[60vh]">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { scrollToId } from "@/utils/scroll";
import { WHATSAPP_NUMBER } from "@/data/content";
import Logo from "@/components/Logo";

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["philosophy", t("nav_philosophy")],
    ["method", t("nav_method")],
    ["duration", t("nav_duration")],
    ["results", t("nav_results")],
    ["faq", t("nav_faq")],
  ];

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      data-testid="navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-nav border-b border-charcoal/[0.06] shadow-[0_8px_30px_rgba(28,25,23,0.06)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => go("hero")}
          className="cursor-pointer"
          aria-label="Nirmal Ayurveda home"
          data-testid="nav-brand"
        >
          <Logo />
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([id, label]) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="group relative text-[13px] font-medium tracking-wide text-charcoal/80 transition-colors hover:text-forest"
              data-testid={`nav-link-${id}`}
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div
            className="flex items-center rounded-full border border-charcoal/10 bg-white/70 p-0.5"
            data-testid="language-toggle-button"
          >
            {["en", "hi"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  lang === l
                    ? "bg-forest text-ivory shadow-sm"
                    : "text-charcoal/60 hover:text-forest"
                }`}
                data-testid={`lang-${l}`}
              >
                {l === "en" ? "EN" : "हिंदी"}
              </button>
            ))}
          </div>

          <button
            onClick={() => go("intake-form")}
            className="hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[13px] font-semibold text-ivory shadow-lg shadow-forest/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep sm:flex"
            data-testid="nav-cta-review"
          >
            <MessageCircle className="h-4 w-4 text-gold" />
            {t("nav_cta")}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white/70 text-forest lg:hidden"
            aria-label={open ? t("nav_menu_close") : t("nav_menu_open")}
            data-testid="nav-mobile-toggle"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-nav border-t border-charcoal/[0.06] px-6 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col">
            {links.map(([id, label]) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="border-b border-charcoal/[0.05] py-3.5 text-left font-serif text-lg text-charcoal"
                data-testid={`nav-mobile-link-${id}`}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => go("intake-form")}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-forest py-3.5 text-sm font-semibold text-ivory"
              data-testid="nav-mobile-cta"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              {t("nav_cta")}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

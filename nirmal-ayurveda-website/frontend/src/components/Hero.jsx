import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf, ShieldCheck, Truck, BadgeCheck, MessageCircle } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { scrollToId } from "@/utils/scroll";
import { IMAGES, WHATSAPP_NUMBER } from "@/data/content";

const trustIcons = [Leaf, ShieldCheck, Truck, BadgeCheck];

export default function Hero() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yBadge = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const lines = t("hero_h1_lines");
  const badges = t("trust_badges");

  return (
    <section
      id="hero"
      ref={ref}
      data-testid="hero-section"
      className="relative overflow-hidden pb-20 pt-[120px] sm:pb-24 lg:pb-28 lg:pt-[150px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-gold-soft/70 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-1/3 h-[480px] w-[480px] rounded-full bg-forest-light/50 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold-soft/60 px-4 py-2"
            data-testid="hero-eyebrow"
          >
            <Leaf className="h-3.5 w-3.5 text-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
              {t("hero_eyebrow")}
            </span>
          </motion.div>

          <h1
            data-testid="hero-headline"
            className="font-serif text-[2.6rem] font-medium leading-[1.06] tracking-tight text-charcoal sm:text-6xl lg:text-[4.35rem]"
          >
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${
                    i === 1 ? "italic text-forest" : ""
                  }`}
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.95,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.18 + i * 0.14,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-earth sm:text-base"
            data-testid="hero-subheadline"
          >
            {t("hero_sub")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              onClick={() => scrollToId("intake-form")}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-ivory shadow-xl shadow-forest/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep"
              data-testid="hero-cta-review"
            >
              {t("hero_cta_primary")}
              <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform duration-300 group-hover:scale-150" />
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-forest/25 bg-white/60 px-7 py-4 text-sm font-semibold text-forest backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/50 hover:bg-white"
              data-testid="hero-cta-whatsapp"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              {t("hero_cta_secondary")}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.95 }}
            className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 border-t border-charcoal/[0.08] pt-6 sm:flex sm:flex-wrap sm:gap-x-7"
            data-testid="trust-badges-row"
          >
            {badges.map((badge, i) => {
              const Icon = trustIcons[i % trustIcons.length];
              return (
                <div key={badge} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0 text-gold" />
                  <span className="text-xs font-medium text-charcoal/75 sm:text-[13px]">
                    {badge}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-[420px]"
          >
            <motion.div
              style={{ y: yImg }}
              className="relative rounded-t-[140px] rounded-b-3xl border border-gold/30 bg-sand/70 p-2.5 shadow-[0_40px_80px_-30px_rgba(28,25,23,0.25)] sm:rounded-t-[180px]"
              data-testid="hero-visual"
            >
              <div className="overflow-hidden rounded-t-[128px] rounded-b-2xl sm:rounded-t-[168px]">
                <img
                  src={IMAGES.heroMain}
                  alt="Vaidya hand-grinding fresh Ayurvedic herbs in a stone mortar and pestle"
                  className="h-[380px] w-full object-cover sm:h-[480px] lg:h-[540px]"
                  loading="eager"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-t-[140px] rounded-b-3xl shadow-[inset_0_0_60px_rgba(28,25,23,0.14)] sm:rounded-t-[180px]" />
            </motion.div>

            <motion.div
              style={{ y: yBadge }}
              className="absolute -left-4 top-14 sm:-left-10"
            >
              <div className="glass-nav flex items-center gap-3 rounded-2xl border border-gold/25 px-4 py-3 shadow-lg shadow-charcoal/10">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest">
                  <Leaf className="h-4 w-4 text-gold" />
                </span>
                <span className="max-w-[140px] text-[11px] font-semibold leading-snug text-forest">
                  {t("hero_floating_badge")}
                </span>
              </div>
            </motion.div>

            <div className="absolute -bottom-8 -right-3 w-40 sm:-right-10 sm:w-48">
              <div className="animate-float-soft overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-xl shadow-charcoal/15">
                <img
                  src={IMAGES.heroJars}
                  alt="Glass apothecary jars filled with dried Ayurvedic herbs"
                  className="h-24 w-full object-cover sm:h-28"
                  loading="eager"
                />
                <div className="px-3 py-2.5">
                  <p className="font-serif text-sm font-semibold text-forest">
                    {t("hero_jar_title")}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-tight text-earth">
                    {t("hero_jar_sub")}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-16 -left-12 hidden sm:block">
              <div className="relative h-24 w-24 animate-spin-slow">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <defs>
                    <path
                      id="seal-circle"
                      d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text className="fill-forest" style={{ fontSize: "9px", letterSpacing: "1.6px", fontWeight: 600 }}>
                    <textPath href="#seal-circle">
                      NIRMAL AYURVEDA · HAND GROUND ·
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 m-auto flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold-soft">
                  <Leaf className="h-4 w-4 text-gold" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

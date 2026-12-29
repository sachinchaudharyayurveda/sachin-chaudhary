import { motion } from "framer-motion";
import { X, Check, Sparkles, PackageX } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { fadeUpStagger, fadeUpItem } from "@/utils/motion";

export default function Comparison() {
  const { t } = useLang();
  const massPoints = t("mass_points");
  const customPoints = t("custom_points");

  return (
    <section id="philosophy" className="py-20 sm:py-24 lg:py-32" data-testid="comparison-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("comparison_eyebrow")}
          title={t("comparison_title")}
          sub={t("comparison_sub")}
        />

        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8"
        >
          <motion.div
            variants={fadeUpItem}
            className="rounded-3xl border border-charcoal/[0.08] bg-white/60 p-8 sm:p-10"
            data-testid="comparison-mass-market-card"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sand">
                <PackageX className="h-5 w-5 text-earth" />
              </span>
              <span className="rounded-full bg-sand px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-earth">
                {t("mass_tag")}
              </span>
            </div>
            <h3 className="mt-6 font-serif text-2xl font-semibold text-charcoal/70 sm:text-[1.7rem]">
              {t("mass_title")}
            </h3>
            <ul className="mt-7 space-y-4">
              {massPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal/[0.06]">
                    <X className="h-3 w-3 text-earth" />
                  </span>
                  <span className="text-sm leading-relaxed text-earth sm:text-[15px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUpItem}
            className="relative overflow-hidden rounded-3xl bg-forest p-8 text-ivory shadow-2xl shadow-forest/30 sm:p-10 lg:-translate-y-3"
            data-testid="comparison-custom-card"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
            />
            <div className="relative flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15">
                <Sparkles className="h-5 w-5 text-gold" />
              </span>
              <span className="rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                {t("custom_tag")}
              </span>
            </div>
            <h3 className="relative mt-6 font-serif text-2xl font-semibold sm:text-[1.7rem]">
              {t("custom_title")}
            </h3>
            <ul className="relative mt-7 space-y-4">
              {customPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <Check className="h-3 w-3 text-gold" />
                  </span>
                  <span className="text-sm leading-relaxed text-ivory/90 sm:text-[15px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

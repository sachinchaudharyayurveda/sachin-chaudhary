import { motion } from "framer-motion";
import { Info, Check, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";
import { fadeUpStagger, fadeUpItem } from "@/utils/motion";

export default function DurationGuide({ onRequestReference }) {
  const { t } = useLang();
  const cards = t("duration_cards");
  const cardTestIds = {
    ref15: "duration-card-15-days",
    ref30: "duration-card-30-days",
    vaidya: "duration-card-vaidya-choice",
  };
  const btnTestIds = {
    ref15: "btn-select-15-days",
    ref30: "btn-select-30-days",
    vaidya: "btn-select-custom-duration",
  };

  return (
    <section
      id="duration"
      className="relative py-20 sm:py-24 lg:py-32"
      data-testid="duration-guide-section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("duration_eyebrow")}
          title={t("duration_title")}
          sub={t("duration_sub")}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-8 flex w-fit max-w-2xl items-center gap-3 rounded-full border border-gold/30 bg-gold-soft/70 px-5 py-2.5"
          data-testid="duration-note-pill"
        >
          <Info className="h-4 w-4 shrink-0 text-gold" />
          <span className="text-xs font-medium leading-snug text-charcoal/80 sm:text-[13px]">
            {t("duration_note")}
          </span>
        </motion.div>

        <motion.div
          variants={fadeUpStagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8"
        >
          {cards.map((card) => (
            <motion.div
              key={card.v}
              variants={fadeUpItem}
              className="group flex h-full flex-col rounded-3xl border border-charcoal/[0.08] bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-xl hover:shadow-charcoal/[0.07]"
              data-testid={cardTestIds[card.v]}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-[2.6rem] font-medium leading-none text-forest">
                  {card.big}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  {card.unit}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal">
                {card.title}
              </h3>
              <span className="mt-2 w-fit rounded-full bg-sand px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-earth">
                {card.tag}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-earth">
                {card.desc}
              </p>
              <ul className="mb-7 mt-5 space-y-2.5">
                {card.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
                    <span className="text-[13px] text-charcoal/75">{b}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onRequestReference(card.v)}
                className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/30 py-3.5 text-sm font-semibold text-forest transition-all duration-300 hover:bg-forest hover:text-ivory"
                data-testid={btnTestIds[card.v]}
              >
                {card.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

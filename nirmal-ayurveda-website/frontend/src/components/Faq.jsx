import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import SectionHeading from "@/components/SectionHeading";

export default function Faq() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState(0);
  const items = t("faq_items");

  return (
    <section id="faq" className="py-20 sm:py-24 lg:py-32" data-testid="faq-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("faq_eyebrow")}
          title={t("faq_title")}
        />

        <div className="mx-auto mt-12 max-w-3xl">
          {items.map((item, i) => {
            const open = openIndex === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.07 }}
                className="border-b border-charcoal/[0.08]"
                data-testid={`faq-accordion-item-${i + 1}`}
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  data-testid={`faq-question-${i + 1}`}
                  aria-expanded={open}
                >
                  <span
                    className={`font-serif text-lg font-semibold leading-snug transition-colors duration-300 sm:text-xl ${
                      open ? "text-forest" : "text-charcoal"
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                      open
                        ? "rotate-45 border-gold bg-gold-soft"
                        : "border-charcoal/15"
                    }`}
                  >
                    <Plus
                      className={`h-4 w-4 ${open ? "text-gold" : "text-charcoal/60"}`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-sm leading-relaxed text-earth sm:text-[15px]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

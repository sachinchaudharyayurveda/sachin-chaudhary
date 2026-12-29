import { motion } from "framer-motion";
import { useLang } from "@/context/LanguageContext";

export default function SectionHeading({ eyebrow, title, sub, dark = false, align = "center" }) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={`flex flex-col ${alignCls}`}
    >
      <span
        className={`mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] ${
          dark ? "text-gold" : "text-gold"
        }`}
      >
        <span className="h-px w-6 bg-gold/60" />
        {eyebrow}
        {align === "center" && <span className="h-px w-6 bg-gold/60" />}
      </span>
      <h2
        className={`max-w-2xl font-serif text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-ivory" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-4 max-w-xl text-[15px] leading-relaxed sm:text-base ${
            dark ? "text-ivory/70" : "text-earth"
          }`}
        >
          {sub}
        </p>
      )}
    </motion.div>
  );
}

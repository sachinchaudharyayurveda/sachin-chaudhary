import { motion } from "framer-motion";
import { fadeUp } from "@/utils/motion";

export default function BotanicalDivider() {
  return (
    <motion.div
      {...fadeUp}
      className="mx-auto flex max-w-4xl items-center gap-6 px-8 py-14"
      aria-hidden="true"
    >
      <span className="gold-hairline h-px flex-1" />
      <svg width="46" height="20" viewBox="0 0 46 20" fill="none">
        <path
          d="M23 17C23 10 17 3 4 3c0 8 7 14 19 14z"
          stroke="#C49A45"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M23 17c0-7 6-14 19-14 0 8-7 14-19 14z"
          stroke="#1E3A2F"
          strokeOpacity="0.55"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="23" cy="17.5" r="1.4" fill="#C49A45" />
      </svg>
      <span className="gold-hairline h-px flex-1" />
    </motion.div>
  );
}

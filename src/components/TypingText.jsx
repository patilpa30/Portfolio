import { motion } from "framer-motion";

const text = "Software Developer";

export default function TypingText() {
  return (
    <h3 className="typing-wrapper">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: i * 0.08,
            duration: 0.3,
            ease: "easeOut",
          }}
          className="typing-char"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </h3>
  );
}

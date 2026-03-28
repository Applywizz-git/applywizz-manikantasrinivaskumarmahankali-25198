import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export const AnimatedCounter = ({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, value]);

  return (
    <motion.div ref={ref} className="text-3xl md:text-4xl font-heading font-extrabold gold-text">
      {Number.isInteger(value) ? Math.round(count) : count.toFixed(1)}
      {suffix}
    </motion.div>
  );
};

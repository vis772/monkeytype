"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import styles from "./ServicesHero.module.css";

interface ServicesHeroProps {
  title: string;
  description: string;
}

export function ServicesHero({ title, description }: ServicesHeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const fadeInUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: prefersReducedMotion ? 0 : 0.6 },
  };

  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <motion.h1 className={styles.title} {...fadeInUp}>
            {title}
          </motion.h1>
          <motion.p
            className={styles.description}
            {...fadeInUp}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.1,
            }}
          >
            {description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}

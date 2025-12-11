"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { HeroData } from "@/data/home";
import styles from "./Hero.module.css";

interface HeroProps {
  data: HeroData;
}

export function Hero({ data }: HeroProps) {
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
          <motion.h1 className={styles.tagline} {...fadeInUp}>
            {data.tagline}
          </motion.h1>
          <motion.p
            className={styles.subtext}
            {...fadeInUp}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.1,
            }}
          >
            {data.subtext}
          </motion.p>
          <motion.div
            className={styles.ctaGroup}
            {...fadeInUp}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.2,
            }}
          >
            <Link href={data.ctaPrimary.href} className={styles.ctaPrimary}>
              {data.ctaPrimary.text}
            </Link>
            <Link href={data.ctaSecondary.href} className={styles.ctaSecondary}>
              {data.ctaSecondary.text}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

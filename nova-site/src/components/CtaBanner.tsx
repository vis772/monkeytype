"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { CtaBannerData } from "@/data/home";
import styles from "./CtaBanner.module.css";

interface CtaBannerProps {
  data: CtaBannerData;
}

export function CtaBanner({ data }: CtaBannerProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className={styles.cta}>
      <div className="container">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
        >
          <h2 className={styles.title}>{data.title}</h2>
          <p className={styles.description}>{data.description}</p>
          <div className={styles.ctaGroup}>
            <Link href={data.ctaPrimary.href} className={styles.ctaPrimary}>
              {data.ctaPrimary.text}
            </Link>
            {data.ctaSecondary && (
              <Link
                href={data.ctaSecondary.href}
                className={styles.ctaSecondary}
              >
                {data.ctaSecondary.text}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

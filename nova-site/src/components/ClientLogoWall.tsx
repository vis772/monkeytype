"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { ClientLogo } from "@/data/home";
import styles from "./ClientLogoWall.module.css";

interface ClientLogoWallProps {
  logos: ClientLogo[];
}

export function ClientLogoWall({ logos }: ClientLogoWallProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className={styles.clients}>
      <div className="container">
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
        >
          Trusted by Leading Brands
        </motion.h2>
        <div className={styles.logoGrid}>
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              className={styles.logoContainer}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.05,
              }}
            >
              <div className={styles.logoPlaceholder}>{logo.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

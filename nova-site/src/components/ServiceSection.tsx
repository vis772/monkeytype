"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { ServiceDetail } from "@/data/services";
import styles from "./ServiceSection.module.css";

interface ServiceSectionProps {
  service: ServiceDetail;
  index: number;
}

export function ServiceSection({ service, index }: ServiceSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isEven = index % 2 === 0;

  return (
    <section id={service.id} className={styles.section}>
      <div className="container">
        <div
          className={`${styles.content} ${isEven ? styles.even : styles.odd}`}
        >
          <motion.div
            className={styles.textContent}
            initial={{
              opacity: 0,
              x: prefersReducedMotion ? 0 : isEven ? -30 : 30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
          >
            <h2 className={styles.title}>{service.title}</h2>
            <p className={styles.description}>{service.description}</p>

            <div className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>Key Benefits</h3>
              <ul className={styles.list}>
                {service.benefits.map((benefit, i) => (
                  <li key={i}>{benefit}</li>
                ))}
              </ul>
            </div>

            <div className={styles.subsection}>
              <h3 className={styles.subsectionTitle}>What You Get</h3>
              <ul className={styles.list}>
                {service.deliverables.map((deliverable, i) => (
                  <li key={i}>{deliverable}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className={styles.imageContent}
            initial={{
              opacity: 0,
              x: prefersReducedMotion ? 0 : isEven ? 30 : -30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.6,
              delay: prefersReducedMotion ? 0 : 0.2,
            }}
          >
            <div className={styles.imagePlaceholder}>
              {service.imageAlt || `${service.title} illustration`}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

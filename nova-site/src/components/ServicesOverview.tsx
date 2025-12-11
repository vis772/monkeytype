"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { Service } from "@/data/home";
import styles from "./ServicesOverview.module.css";

interface ServicesOverviewProps {
  services: Service[];
}

export function ServicesOverview({ services }: ServicesOverviewProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className={styles.services}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6 }}
        >
          <h2>Our Services</h2>
          <p>
            Comprehensive digital solutions tailored to help your business grow
            and thrive in the modern marketplace.
          </p>
        </motion.div>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.1,
              }}
            >
              <Link href={service.href} className={styles.card}>
                <div className={styles.icon}>{service.icon}</div>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.description}>{service.description}</p>
                <span className={styles.learnMore}>Learn more →</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

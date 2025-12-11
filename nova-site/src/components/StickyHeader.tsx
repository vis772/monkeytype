"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Container } from "./Container";
import { Button } from "./Button";

export function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 shadow-md backdrop-blur-lg"
          : "bg-white/50 backdrop-blur-sm"
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.svg"
              alt="Monkeytype Nova"
              width={40}
              height={40}
              className="h-8 w-8 md:h-10 md:w-10"
            />
            <span className="text-xl font-bold text-primary-dark md:text-2xl">
              Monkeytype Nova
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className="font-medium text-gray-700 transition-colors hover:text-primary"
            >
              Home
            </Link>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>

          <button
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Toggle menu"
          >
            <span className="h-0.5 w-6 bg-primary-dark" />
            <span className="h-0.5 w-6 bg-primary-dark" />
            <span className="h-0.5 w-6 bg-primary-dark" />
          </button>
        </nav>
      </Container>
    </header>
  );
}

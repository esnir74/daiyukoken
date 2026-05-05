"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

type Variant = "fadeUp" | "fadeIn" | "slideRight" | "slideLeft";

const variantMap = { fadeUp, fadeIn, slideRight, slideLeft };

interface MotionWrapperProps {
  children: React.ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
}

export default function MotionWrapper({
  children,
  variant = "fadeUp",
  delay = 0,
  className,
}: MotionWrapperProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const selected = variantMap[variant];
  const withDelay = {
    ...selected,
    visible: {
      ...selected.visible,
      transition: {
        ...(selected.visible as { transition: Record<string, unknown> }).transition,
        delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={withDelay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

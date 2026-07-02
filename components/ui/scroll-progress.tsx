'use client';
import { motion, useScroll } from 'framer-motion';
export function ScrollProgress() { const { scrollYProgress } = useScroll(); return <motion.div aria-hidden className="fixed left-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-brand via-secondary to-accent" style={{ scaleX: scrollYProgress }} />; }

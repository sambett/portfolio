'use client';

import { motion } from 'framer-motion';
import { Boxes, Database, Workflow, type LucideIcon } from 'lucide-react';

interface FloatingIcon {
  icon: LucideIcon;
  label: string;
  /** Tailwind classes positioning the chip relative to the parent (the hero photo). */
  position: string;
  /** Seconds before this chip appears and starts floating, so they don't move in sync. */
  delay: number;
}

/**
 * The three things the work is built on: data storage, pipelines, Kubernetes.
 * Edit this list to change, add or remove chips.
 */
const ICONS: FloatingIcon[] = [
  { icon: Database, label: 'Data storage', position: '-top-3 -left-5 lg:-top-6 lg:-left-6', delay: 0.9 },
  { icon: Workflow, label: 'Data pipelines', position: 'top-1/3 -right-7', delay: 1.1 },
  { icon: Boxes, label: 'Kubernetes', position: '-bottom-6 right-16', delay: 1.3 },
];

const FLOAT = {
  distance: 8, // px the chips drift up and down
  duration: 5, // seconds per float cycle
};

/**
 * Small icon chips that drift gently around the hero photo.
 * Decorative only (hidden from screen readers); framer-motion's
 * MotionConfig in _app turns the float off for reduced-motion users.
 */
export function FloatingIcons() {
  return (
    <>
      {ICONS.map(({ icon: Icon, label, position, delay }) => (
        <motion.div
          key={label}
          aria-hidden="true"
          title={label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -FLOAT.distance, 0] }}
          transition={{
            opacity: { delay, duration: 0.5 },
            scale: { delay, duration: 0.5 },
            y: { delay, duration: FLOAT.duration, repeat: Infinity, ease: 'easeInOut' },
          }}
          className={`absolute ${position} z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/60 bg-white/80 shadow-lg backdrop-blur-md dark:border-neutral-700/60 dark:bg-neutral-800/80`}
        >
          <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" strokeWidth={1.75} />
        </motion.div>
      ))}
    </>
  );
}

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { SceneMount } from '../three/SceneMount';
import { MORPH_STAGES } from '../three/stages';
import { Boxes, Database, Activity, Brain, Code2, Workflow, type LucideIcon } from 'lucide-react';
import TechBadge from '../ui/TechBadge';
import { techCategories, type TechCategoryIcon } from '../../data/techCategories';
import { EASE_OUT } from '../../hooks/useAnimations';

const StackMorph = dynamic(() => import('../three/StackMorph'), { ssr: false });

const ICONS: Record<TechCategoryIcon, LucideIcon> = {
  infra: Boxes,
  mlops: Database,
  quality: Workflow,
  observability: Activity,
  ai: Brain,
  languages: Code2,
};

export default function Skills() {
  const [stage, setStage] = useState(0);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: EASE_OUT },
    },
  };

  return (
    <section id="skills" className="section-padding bg-white dark:bg-neutral-900">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-display-lg mb-6 gradient-text">Skills &amp; Tech Stack</h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent mx-auto mb-6" />
            <p className="text-body max-w-2xl mx-auto">
              The tools behind the projects above, grouped by where they sit in the stack.
            </p>

            {/* 3D: one particle cloud morphing database → lakehouse layers → Kubernetes cluster */}
            <SceneMount className="mx-auto mt-6 h-64 w-full max-w-md">
              {(active) => <StackMorph active={active} onStage={setStage} />}
            </SceneMount>
            <div className="h-6 text-label" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={stage}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block"
                >
                  {MORPH_STAGES[stage]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((category) => {
              const Icon = ICONS[category.icon];
              return (
                <motion.div
                  key={category.name}
                  variants={itemVariants}
                  className="card card-hover p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-heading-sm">{category.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.tools.map((tool) => (
                      <TechBadge key={tool} label={tool} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

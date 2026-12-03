'use client';

import { motion } from 'framer-motion';
import { Experience as ExperienceType } from '../../types';
import { EASE_OUT } from '../../hooks/useAnimations';
import { ExperienceEntry } from './Experience';

interface VolunteeringProps {
  volunteerExperiences: ExperienceType[];
}

export function Volunteering({ volunteerExperiences }: VolunteeringProps) {
  if (volunteerExperiences.length === 0) return null;

  return (
    <section id="volunteering" className="section-padding bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-display-lg gradient-text mb-6">Volunteering</h2>
          <p className="text-gray-600 dark:text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            Teaching adults in Turkey and caring for children in Morocco through AIESEC —
            experiences that taught me to explain things simply and adapt to whoever
            I&apos;m working with.
          </p>
        </motion.div>

        <div className="divide-y divide-gray-100 dark:divide-neutral-800">
          {volunteerExperiences.map((exp, index) => (
            <ExperienceEntry key={exp.id} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

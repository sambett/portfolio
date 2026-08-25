'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Experience as ExperienceType } from '../../types';
import { EASE_OUT } from '../../hooks/useAnimations';

interface ExperienceProps {
  technicalExperiences: ExperienceType[];
  volunteerExperiences: ExperienceType[];
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname.includes('youtu.be')
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get('v');
    return id ? `https://www.youtube.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

function ExperienceEntry({ exp, index }: { exp: ExperienceType; index: number }) {
  const embedUrl = exp.videoUrl ? getYouTubeEmbedUrl(exp.videoUrl) : null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      transition={{ duration: 0.4, delay: index * 0.09, ease: EASE_OUT }}
      viewport={{ once: true, margin: '-60px' }}
      className="grid lg:grid-cols-3 gap-8 items-start py-10 px-4 -mx-4 sm:px-6 sm:-mx-6 first:pt-0 last:pb-0 rounded-2xl transition-[background-color,box-shadow] duration-200 hover:shadow-lg hover:bg-gray-50 dark:hover:bg-neutral-800/50"
    >
      <div className="flex lg:flex-col items-center lg:items-start gap-4 lg:gap-3 text-sm text-gray-500 dark:text-neutral-400">
        <div className="w-11 h-11 rounded-full bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <div className="font-medium text-gray-900 dark:text-white">{exp.country}</div>
          <div>{exp.year}</div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-4">
        <h3 className="text-xl font-medium text-gray-900 dark:text-white">{exp.role}</h3>
        <p className="text-gray-600 dark:text-neutral-300 leading-relaxed">{exp.description}</p>
        <div className="flex items-center space-x-4 text-sm">
          <span className="px-3 py-1 bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-neutral-200 rounded-full">
            {exp.stats}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs ${
            exp.status === 'completed'
              ? 'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400'
              : 'bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400'
          }`}>
            {exp.status === 'completed' ? 'Completed' : 'Upcoming'}
          </span>
        </div>

        {embedUrl && (
          <div className="aspect-video rounded-xl overflow-hidden border border-gray-200 dark:border-neutral-700 shadow-sm max-w-2xl">
            <iframe
              src={embedUrl}
              title={`${exp.role} - video`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function Experience({ technicalExperiences, volunteerExperiences }: ExperienceProps) {
  return (
    <section id="experience" className="min-h-screen bg-white dark:bg-neutral-900 flex items-center">
      <div className="max-w-6xl mx-auto px-6 section-padding">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          viewport={{ once: true }}
          className="text-display-lg gradient-text mb-16 text-center"
        >
          Experience
        </motion.h2>

        {technicalExperiences.length > 0 && (
          <div className="mb-20">
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              viewport={{ once: true }}
              className="text-label text-primary-600 dark:text-primary-400 mb-8 text-center"
            >
              Technical Experience
            </motion.h3>
            <div className="divide-y divide-gray-100 dark:divide-neutral-800">
              {technicalExperiences.map((exp, index) => (
                <ExperienceEntry key={exp.id} exp={exp} index={index} />
              ))}
            </div>
          </div>
        )}

        {volunteerExperiences.length > 0 && (
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              viewport={{ once: true }}
              className="text-label mb-8 text-center"
            >
              Global &amp; Volunteer Experience
            </motion.h3>
            <div className="divide-y divide-gray-100 dark:divide-neutral-800">
              {volunteerExperiences.map((exp, index) => (
                <ExperienceEntry key={exp.id} exp={exp} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
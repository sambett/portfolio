'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { SceneMount } from '../three/SceneMount';
import projectsData from '../../data/projects.json';
import experiencesData from '../../data/experiences.json';
import { useAnimations } from '../../hooks/useAnimations';
import { useMagnetic } from '../../hooks/useMagnetic';

const MedallionRings = dynamic(() => import('../three/MedallionRings'), { ssr: false });

const allExperiences = [...experiencesData.technical, ...experiencesData.volunteer];
const countriesCount = new Set(allExperiences.map((exp) => exp.country)).size;

const heroStats: { numeric?: number; suffix?: string; display?: string; label: string }[] = [
  { numeric: projectsData.projects.length, label: 'Shipped Projects' },
  { display: 'K8s', label: 'Governed GPU Platform (Thesis)' },
  { numeric: 2, suffix: '+', label: 'Years Building' },
  { numeric: countriesCount, label: 'Countries Worked In' },
];

// Ease-out cubic: fast start, gentle settle into the final count.
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function AnimatedStat({ numeric, suffix = '', display, label }: { numeric?: number; suffix?: string; display?: string; label: string }) {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useAnimations<HTMLDivElement>();

  useEffect(() => {
    if (numeric === undefined || !isVisible) return;
    const duration = 1200;
    let start: number | null = null;
    let raf: number;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.round(easeOutCubic(progress) * numeric));
      if (progress < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [numeric, isVisible]);

  return (
    <div ref={ref}>
      <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
        {numeric !== undefined ? `${count}${suffix}` : display}
      </div>
      <div className="text-xs md:text-sm text-gray-500 dark:text-neutral-400 leading-snug mt-1">{label}</div>
    </div>
  );
}

export default function Hero() {
  const magneticPrimary = useMagnetic<HTMLButtonElement>();
  const magneticSecondary = useMagnetic<HTMLAnchorElement>();

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 50 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  const imageVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen bg-white dark:bg-neutral-900 flex items-center relative overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950" />

      {/* Floating gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-32 -left-32 w-96 h-96 bg-primary-300/25 dark:bg-primary-600/20 rounded-full blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/3 -right-24 w-80 h-80 bg-blue-300/25 dark:bg-blue-600/15 rounded-full blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen py-20"
        >
          {/* Left Content */}
          <div className="order-2 lg:order-1 space-y-8">
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 dark:text-white leading-tight"
                style={{ letterSpacing: '-0.02em' }}
              >
                Hello, I&apos;m{' '}
                <motion.span
                  className="text-blue-600 dark:text-blue-400 relative inline-block"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Selma
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-xl sm:text-2xl text-gray-600 dark:text-neutral-300 max-w-prose leading-relaxed"
                variants={itemVariants}
              >
                Data Engineer who builds pipelines end to end — from Spark and
                Delta Lake to the models and Kubernetes platforms that use the data.
              </motion.p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              {['Data Pipelines', 'Spark & Delta Lake', 'ML & Deep Learning', 'Kubernetes & MLOps'].map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  className="px-4 py-2 bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-neutral-200 text-sm font-medium rounded-full hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <motion.button
                ref={magneticPrimary.ref}
                onMouseMove={magneticPrimary.onMouseMove}
                onMouseLeave={magneticPrimary.onMouseLeave}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToAbout}
                className="group bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-4 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:shadow-primary-500/20"
              >
                <span style={magneticPrimary.style} className="inline-flex items-center gap-2">
                  View My Work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>

              <motion.a
                ref={magneticSecondary.ref}
                onMouseMove={magneticSecondary.onMouseMove}
                onMouseLeave={magneticSecondary.onMouseLeave}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:selmabettaieb9@gmail.com"
                className="border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white px-8 py-4 rounded-lg font-medium hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span style={magneticSecondary.style} className="inline-flex items-center gap-2">
                  Get In Touch
                  <Mail className="w-4 h-4" />
                </span>
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-6 pt-8">
              <motion.a
                href="https://github.com/sambett"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/sambett/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="mailto:selmabettaieb9@gmail.com"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-gray-600 dark:text-neutral-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-gray-200 dark:border-neutral-800"
            >
              {heroStats.map((stat) => (
                <AnimatedStat key={stat.label} {...stat} />
              ))}
            </motion.div>
          </div>

          {/* Right Content - Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              variants={imageVariants}
              className="relative"
            >
              {/* 3D: Bronze → Silver → Gold rings orbiting behind the photo */}
              <SceneMount className="absolute -inset-[50%] -z-10 pointer-events-none">
                {(active) => <MedallionRings active={active} />}
              </SceneMount>

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
                className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px]"
              >
                <Image
                  src="/profile.jpg"
                  alt="Selma Bettaieb - Data Engineer"
                  fill
                  className="object-cover rounded-2xl shadow-2xl"
                  priority
                  sizes="(max-width: 768px) 320px, (max-width: 1024px) 384px, 450px"
                />
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent rounded-2xl" />
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full shadow-lg"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-yellow-400 rounded-full shadow-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 dark:text-neutral-500 hover:text-gray-600 dark:hover:text-neutral-300 transition-colors focus-ring"
        aria-label="Scroll to about section"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}

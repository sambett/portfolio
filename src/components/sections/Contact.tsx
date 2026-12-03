import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MapPin, Download, FileText } from 'lucide-react';
import { useState } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

type CvVariant = 'data' | 'mlops' | 'ai';

const CV_FILES: Record<CvVariant, { file: string; filename: string; label: string }> = {
  data: {
    file: '/Selma_Bettaieb_Data_Engineer_CV.pdf',
    filename: 'Selma_Bettaieb_Data_Engineer_CV.pdf',
    label: 'Data Engineer CV',
  },
  mlops: {
    file: '/Selma_Bettaieb_MLOps_CV.pdf',
    filename: 'Selma_Bettaieb_MLOps_CV.pdf',
    label: 'MLOps Engineer CV',
  },
  ai: {
    file: '/Selma_Bettaieb_AiMl_CV.pdf',
    filename: 'Selma_Bettaieb_AiMl_CV.pdf',
    label: 'AI Engineer CV',
  },
};

export default function Contact() {
  const [downloading, setDownloading] = useState<CvVariant | null>(null);
  const [downloadStatus, setDownloadStatus] = useState<{ variant: CvVariant; status: 'success' | 'error' } | null>(null);

  // One magnetic-hover instance per CV button - CV_FILES has a fixed, known set of keys.
  const magneticData = useMagnetic<HTMLButtonElement>();
  const magneticMlops = useMagnetic<HTMLButtonElement>();
  const magneticAi = useMagnetic<HTMLButtonElement>();
  const magneticByVariant: Record<CvVariant, ReturnType<typeof useMagnetic<HTMLButtonElement>>> = {
    data: magneticData,
    mlops: magneticMlops,
    ai: magneticAi,
  };

  const handleDownloadCV = async (variant: CvVariant) => {
    setDownloading(variant);
    setDownloadStatus(null);

    // Download CV with success animation
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Brief loading for UX

      // Create and trigger download
      const { file, filename } = CV_FILES[variant];
      const link = document.createElement('a');
      link.href = file;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadStatus({ variant, status: 'success' });
    } catch {
      setDownloadStatus({ variant, status: 'error' });
    } finally {
      setDownloading(null);
      setTimeout(() => setDownloadStatus(null), 4000);
    }
  };

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'selmabettaieb9@gmail.com',
      href: 'mailto:selmabettaieb9@gmail.com',
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      icon: Mail,
      label: 'Alternate Email',
      value: 'sbettaie56@gmail.com',
      href: 'mailto:sbettaie56@gmail.com',
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/sambett',
      href: 'https://www.linkedin.com/in/sambett/',
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/sambett',
      href: 'https://github.com/sambett',
      color: 'text-gray-700 dark:text-neutral-300 hover:text-gray-900 dark:hover:text-white'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Monastir, Tunisia',
      href: null,
      color: 'text-gray-700 dark:text-neutral-300 hover:text-gray-900 dark:hover:text-white'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1]
      }
    }
  };

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-display-lg mb-6 gradient-text">Let&apos;s Work Together</h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-neutral-600 to-transparent mx-auto mb-6"></div>
            <p className="text-body-lg max-w-3xl mx-auto">
              I&apos;m always interested in new opportunities and collaborations. 
              Whether you have a project idea, job opportunity, or just want to connect, 
              I&apos;d love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="card surface-subtle p-8">
                <h3 className="text-heading-md mb-6">Get In Touch</h3>
                <p className="text-body leading-relaxed mb-8">
                  I&apos;m currently open to Data Engineering, Machine Learning and MLOps
                  roles. I&apos;m happiest building pipelines end to end — from ingestion
                  and data quality to the models and infrastructure that use the data.
                  My projects are on GitHub, and I&apos;m always happy to talk.
                </p>

                <div className="space-y-6">
                  {contactLinks.map((link, index) => (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-12 h-12 bg-white dark:bg-neutral-800 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md border border-gray-100 dark:border-neutral-700">
                        <link.icon className={`w-6 h-6 ${link.color}`} />
                      </div>
                      <div>
                        <div className="text-label mb-1">{link.label}</div>
                        {link.href ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${link.color} transition-colors font-medium focus-ring`}
                          >
                            {link.value}
                          </a>
                        ) : (
                          <div className="text-gray-900 dark:text-white font-medium">{link.value}</div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Availability Status */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="mt-8 bg-green-50 dark:bg-green-500/10 rounded-lg p-6 border border-green-200 dark:border-green-500/20"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-900 dark:text-green-400 font-medium">Currently Available</span>
                  </div>
                  <p className="text-green-700 dark:text-green-400/80 text-sm">
                    Open to new opportunities starting immediately. 
                    Interested in remote, hybrid, or on-site positions.
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <div className="card p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 border border-blue-100 dark:border-blue-500/20">
                <div className="text-center mb-8">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                  >
                    <FileText className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Download My CV</h3>
                  <p className="text-gray-600 dark:text-neutral-300 mb-6 max-w-md mx-auto">
                    Same experience, different emphasis — pick the CV that matches the role
                    you&apos;re looking to fill.
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mb-8 text-xs">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 rounded-full font-medium">Data Engineering</span>
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 rounded-full font-medium">MLOps</span>
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 rounded-full font-medium">Applied AI</span>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 rounded-full font-medium">Full-Stack Dev</span>
                    <span className="px-3 py-1 bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 rounded-full font-medium">Global Experience</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(Object.keys(CV_FILES) as CvVariant[]).map((variant) => {
                      const isDownloading = downloading === variant;
                      const status = downloadStatus?.variant === variant ? downloadStatus.status : null;
                      const magnetic = magneticByVariant[variant];
                      return (
                        <motion.button
                          key={variant}
                          ref={magnetic.ref}
                          style={variant === 'data' ? { gridColumn: '1 / -1' } : undefined}
                          onMouseMove={magnetic.onMouseMove}
                          onMouseLeave={magnetic.onMouseLeave}
                          onClick={() => handleDownloadCV(variant)}
                          disabled={isDownloading}
                          whileHover={{ scale: isDownloading ? 1 : 1.02 }}
                          whileTap={{ scale: isDownloading ? 1 : 0.98 }}
                          className={`flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-base transition-all focus-ring shadow-lg hover:shadow-xl ${
                            isDownloading
                              ? 'bg-blue-400 text-white cursor-not-allowed'
                              : status === 'success'
                              ? 'bg-green-500 text-white scale-105'
                              : status === 'error'
                              ? 'bg-red-500 text-white'
                              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:scale-105'
                          }`}
                        >
                          <span style={magnetic.style} className="inline-flex items-center justify-center gap-2">
                            {isDownloading ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Preparing...
                              </>
                            ) : status === 'success' ? (
                              <>
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1, rotate: 360 }}
                                  transition={{ duration: 0.5 }}
                                  className="w-5 h-5 text-white"
                                >
                                  ✓
                                </motion.div>
                                Downloaded!
                              </>
                            ) : status === 'error' ? (
                              <>
                                <div className="w-5 h-5 text-white">✗</div>
                                Failed
                              </>
                            ) : (
                              <>
                                <Download className="w-5 h-5" />
                                {CV_FILES[variant].label}
                              </>
                            )}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {downloadStatus?.status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 rounded-xl p-6 text-center"
                    >
                      <motion.div
                        animate={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl mb-3"
                      >
                        📄✨
                      </motion.div>
                      <p className="text-green-700 dark:text-green-400 font-bold text-lg mb-2">
                        {CV_FILES[downloadStatus.variant].label} Downloaded!
                      </p>
                      <p className="text-green-600 dark:text-green-400/80">
                        Thanks for your interest! Feel free to reach out via email or LinkedIn.
                      </p>
                    </motion.div>
                  )}

                  {downloadStatus?.status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-600 dark:text-red-400 text-center bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl p-4"
                    >
                      <p className="font-medium mb-1">Download failed!</p>
                      <p className="text-sm">Please try again or email me directly for my CV.</p>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-gray-200 dark:border-neutral-800 text-center"
          >
            <p className="text-gray-500 dark:text-neutral-500 text-sm">
              © {new Date().getFullYear()} Selma Bettaieb. Built with Next.js, TypeScript, and Tailwind CSS.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

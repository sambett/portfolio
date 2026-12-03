import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, MapPin, type LucideIcon } from 'lucide-react';
import { CopyButton } from '../ui/CopyButton';

interface ContactLink {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string | null;
  color: string;
  /** Show a "Copy" button next to the value. */
  copyable?: boolean;
}

export default function Contact() {
  const contactLinks: ContactLink[] = [
    {
      icon: Mail,
      label: 'Email',
      value: 'selmabettaieb9@gmail.com',
      href: 'mailto:selmabettaieb9@gmail.com',
      copyable: true,
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      icon: Mail,
      label: 'Alternate Email',
      value: 'sbettaie56@gmail.com',
      href: 'mailto:sbettaie56@gmail.com',
      copyable: true,
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+216 50 164 963',
      href: 'tel:+21650164963',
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

          <div className="max-w-4xl mx-auto">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                          <div className="flex flex-wrap items-center gap-x-2">
                            <a
                              href={link.href}
                              {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                              className={`${link.color} transition-colors font-medium focus-ring`}
                            >
                              {link.value}
                            </a>
                            {link.copyable && (
                              <CopyButton value={link.value} label="email address" />
                            )}
                          </div>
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

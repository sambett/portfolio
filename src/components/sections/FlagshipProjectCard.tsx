import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, Github, PlayCircle } from 'lucide-react';
import { Project } from '../../types';
import TechBadge from '../ui/TechBadge';
import VideoEmbed, { getYouTubeWatchUrl } from '../ui/VideoEmbed';
import { EASE_OUT } from '../../hooks/useAnimations';

interface FlagshipProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function FlagshipProjectCard({ project, onClick }: FlagshipProjectCardProps) {
  const handleLinkClick = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const watchUrl = project.videoUrl ? getYouTubeWatchUrl(project.videoUrl) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${project.title}`}
      className="mb-10 cursor-pointer rounded-2xl border-2 border-blue-500/30 bg-gradient-to-br from-blue-950/40 via-gray-900 to-indigo-950/30 p-6 md:p-10 hover:border-blue-400/50 hover:shadow-2xl transition-[border-color,box-shadow] duration-200 group focus-ring"
    >
      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wide rounded-full mb-6">
        Flagship Project
      </span>

      <div className="space-y-4">
        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-gray-200 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300 leading-relaxed max-w-3xl">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 8).map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {watchUrl && (
            <button
              onClick={(e) => handleLinkClick(e, watchUrl)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm font-medium focus-ring"
            >
              <PlayCircle className="w-4 h-4" />
              Watch demo
            </button>
          )}
          {project.githubUrl && (
            <button
              onClick={(e) => handleLinkClick(e, project.githubUrl!)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium focus-ring"
            >
              <Github className="w-4 h-4" />
              Source
            </button>
          )}
          {project.demoUrl && (
            <button
              onClick={(e) => handleLinkClick(e, project.demoUrl!)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm font-medium focus-ring"
            >
              <ExternalLink className="w-4 h-4" />
              Demo
            </button>
          )}
        </div>
      </div>

      {project.videoUrl && (
        <div className="mt-8 pt-6 border-t border-gray-800" onClick={(e) => e.stopPropagation()}>
          <p className="text-label mb-4">Project Demo</p>
          <VideoEmbed embedUrl={project.videoUrl} title={`${project.title} demo`} className="max-w-2xl" />
          {project.videoCaveat && (
            <p className="text-xs text-gray-500 mt-2 max-w-2xl">{project.videoCaveat}</p>
          )}
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-gray-800">
        <p className="text-label mb-4">System Architecture</p>
        <div className="rounded-xl bg-white p-2 md:p-3">
          <Image
            src="/ai-workbench-architecture.png"
            alt="AI Workbench as a Service architecture: a platform administrator deploys the cluster via the AI Workbench Launcher (FastAPI + Ansible) and configures it through the workbench-admin Flask dashboard; a researcher authenticates via GitLab OAuth through JupyterHub, KubeSpawner builds the pod spec, Kyverno enforces admission policy, and the pod is scheduled on an NVIDIA GPU worker node with Longhorn persistent storage attached; Prometheus, Grafana and the DCGM exporter observe GPU metrics."
            width={1536}
            height={1024}
            className="w-full h-auto rounded-lg"
          />
        </div>
      </div>
    </motion.div>
  );
}

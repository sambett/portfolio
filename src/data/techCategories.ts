export type TechCategoryIcon = 'infra' | 'mlops' | 'observability' | 'ai' | 'languages';

export interface TechCategory {
  name: string;
  icon: TechCategoryIcon;
  tools: string[];
}

// Every tool below appears in at least one project's techStack in projects.json.
export const techCategories: TechCategory[] = [
  {
    name: 'Infrastructure & Orchestration',
    icon: 'infra',
    tools: ['Kubernetes', 'Docker', 'Docker Compose', 'Ansible', 'Kyverno', 'JupyterHub', 'Longhorn'],
  },
  {
    name: 'MLOps & Data Engineering',
    icon: 'mlops',
    tools: ['Apache Spark', 'Delta Lake', 'MinIO', 'Trino', 'Apache Superset', 'Spark MLlib'],
  },
  {
    name: 'Observability',
    icon: 'observability',
    tools: ['Prometheus', 'Grafana'],
  },
  {
    name: 'AI & Machine Learning',
    icon: 'ai',
    tools: ['TensorFlow', 'Keras', 'scikit-learn', 'YOLOv8', 'OpenCV', 'Sentence Transformers', 'ChromaDB', 'LangChain', 'FAISS', 'DistilBERT'],
  },
  {
    name: 'Languages & Frameworks',
    icon: 'languages',
    tools: ['Python', 'TypeScript', 'Java', 'FastAPI', 'Flask', 'Spring Boot', 'React', 'Next.js', 'Express.js', 'MySQL'],
  },
];

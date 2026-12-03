export type TechCategoryIcon = 'infra' | 'mlops' | 'quality' | 'observability' | 'ai' | 'languages';

export interface TechCategory {
  name: string;
  icon: TechCategoryIcon;
  tools: string[];
}

// Tools come from projects.json techStacks, plus core data tools from coursework (Hadoop, Kafka, SQL).
export const techCategories: TechCategory[] = [
  {
    name: 'Data Engineering & SQL',
    icon: 'mlops',
    tools: ['Apache Spark', 'PySpark', 'Delta Lake', 'Hadoop (HDFS)', 'Apache Kafka', 'SQL', 'Trino', 'MySQL', 'MinIO / S3', 'Pandas'],
  },
  {
    name: 'MLOps & Data Quality',
    icon: 'quality',
    tools: ['MLflow', 'DVC', 'Deepchecks', 'Evidently', 'Jenkins', 'Spark MLlib'],
  },
  {
    name: 'Infrastructure & Orchestration',
    icon: 'infra',
    tools: ['Kubernetes', 'Docker', 'Docker Compose', 'Ansible', 'Kyverno', 'JupyterHub', 'Longhorn', 'Calico', 'Git'],
  },
  {
    name: 'Observability & Reporting',
    icon: 'observability',
    tools: ['Prometheus', 'Grafana', 'DCGM Exporter', 'Apache Superset'],
  },
  {
    name: 'AI & Machine Learning',
    icon: 'ai',
    tools: ['TensorFlow', 'Keras', 'scikit-learn', 'YOLOv8', 'OpenCV', 'Sentence Transformers', 'ChromaDB', 'LangChain', 'FAISS', 'DistilBERT'],
  },
  {
    name: 'Languages & Frameworks',
    icon: 'languages',
    tools: ['Python', 'TypeScript', 'Java', 'FastAPI', 'Flask', 'Spring Boot', 'React', 'Next.js', 'Express.js'],
  },
];

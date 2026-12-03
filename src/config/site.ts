/** Site-wide metadata used for the page title, search results and link previews. */
export const SITE = {
  url: 'https://portfolio-selma-bettaieb.vercel.app',
  title: 'Selma Bettaieb - Data Engineer',
  description:
    'Data Engineer building pipelines end to end with Spark and Delta Lake, training ML models on that data, and running them on Kubernetes.',
  /** 1200×630 preview image in /public. */
  ogImage: '/og-image.png',
  themeColor: '#fafafa',
} as const;

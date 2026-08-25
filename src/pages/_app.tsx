import type { AppProps } from 'next/app';
import Head from 'next/head';
import { MotionConfig } from 'framer-motion';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>Selma Bettaieb - MLOps Engineer</title>
        <meta name="description" content="MLOps Engineer who builds, deploys, and operates AI infrastructure - Kubernetes platforms, data pipelines, and applied AI systems." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />

        {/* OpenGraph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://selma-bettaieb.dev" />
        <meta property="og:title" content="Selma Bettaieb - MLOps Engineer" />
        <meta property="og:description" content="MLOps Engineer who builds, deploys, and operates AI infrastructure - Kubernetes platforms, data pipelines, and applied AI systems." />
        <meta property="og:image" content="/og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://selma-bettaieb.dev" />
        <meta property="twitter:title" content="Selma Bettaieb - MLOps Engineer" />
        <meta property="twitter:description" content="MLOps Engineer who builds, deploys, and operates AI infrastructure - Kubernetes platforms, data pipelines, and applied AI systems." />
        <meta property="twitter:image" content="/og-image.jpg" />
        
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </Head>
      <Component {...pageProps} />
    </MotionConfig>
  );
}

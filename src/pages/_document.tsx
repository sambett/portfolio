import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#000000" />
        <meta name="description" content="Selma Bettaieb - Data Engineer building pipelines end to end - Spark, Delta Lake, Kafka and Trino, ML models on that data, and the Kubernetes platforms they run on." />
        <meta property="og:title" content="Selma Bettaieb - Data Engineer" />
        <meta property="og:description" content="Data Engineer building pipelines end to end - Spark, Delta Lake, Kafka and Trino, ML models on that data, and the Kubernetes platforms they run on." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://selma-bettaieb.vercel.app" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

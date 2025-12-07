import Head from "next/head";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Hello Bro</title>
        <meta name="description" content="A friendly greeting page." />
      </Head>
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1 className={styles.title}>Hello, bro 👋</h1>
          <p className={styles.subtitle}>
            Welcome to your freshly built Next.js site—simple, fast, and ready to
            deploy.
          </p>
          <a className={styles.cta} href="https://nextjs.org/docs">
            Explore Next.js Docs
          </a>
        </section>
      </main>
    </>
  );
}

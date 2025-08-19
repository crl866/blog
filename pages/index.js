import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello everyone! I'm Carl Anton, and I enjoy designing user-friendly websites. I'm always looking for new opportunities to learn.</p>
        <p>I have a passion for all things peripherals and music. In my free time, I love playing online games.</p>
        <p>My favorite music genres are relaxing music and international songs, which I love for their meaningful lyrics and unique melodies. When it comes to food, I'm a big fan of kare-kare, sisig, and tokwat baboy.</p>
        <p>Looking ahead, my goal is to become a successful UI/UX designer and get into some coding jobs. I'm dedicated to honing my skills and learning new technologies to achieve this dream.</p>
        <p>(This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}
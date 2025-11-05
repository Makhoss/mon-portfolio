import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Image src="/profile.jpg" alt="photo de profil" width={200} height={200} />
        <h1>Bienvenue sur mon portfolio</h1>
        <p>Je suis Moustapha Daffe, développeur passionné par le web et les technologies modernes.</p>
      </main>
      <Footer />
    </>
  );
}

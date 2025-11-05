import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h1>À propos de moi</h1>
        <p>Je suis étudiant en master de mathématiques appliquées et passionné de développement web.</p>
        <p>J’aime créer des applications réactives et apprendre de nouvelles technologies.</p>
      </main>
      <Footer />
    </>
  );
}

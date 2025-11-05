import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h1>Contactez-moi</h1>
        <p>Email : moustapha@example.com</p>
        <p>LinkedIn : linkedin.com/in/moustaphadaffe</p>
        <p>GitHub : github.com/moustaphadaffe</p>
      </main>
      <Footer />
    </>
  );
}

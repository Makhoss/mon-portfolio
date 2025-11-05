import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const projects = [
    { title: 'E-commerce React', description: 'Boutique en ligne avec React et Redux', image: '/project1.jpg' },
    { title: 'Portfolio Next.js', description: 'Mon site personnel avec Next.js', image: '/project2.jpg' },
  ];

  return (
    <>
      <Navbar />
      <main style={{ display: 'flex', gap: '20px', padding: '2rem' }}>
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </main>
      <Footer />
    </>
  );
}

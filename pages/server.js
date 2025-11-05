export async function getServerSideProps() {
  const date = new Date().toLocaleString();
  return { props: { date } };
}

export default function ServerPage({ date }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h1>Page avec rendu côté serveur</h1>
      <p>Date du serveur : {date}</p>
    </div>
  );
}

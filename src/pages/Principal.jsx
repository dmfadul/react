import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase.js';

export default function Principal() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const cancelarObservador = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        navigate('/login');
        return;
      }

      const documento = await getDoc(doc(db, 'usuarios', user.uid));
      setUsuario(documento.exists() ? documento.data() : null);
      setCarregando(false);
    });

    return () => cancelarObservador();
  }, [navigate]);

  async function sair() {
    await signOut(auth);
    navigate('/login');
  }

  if (carregando) {
    return <main className="container"><p>Carregando...</p></main>;
  }

  return (
    <main className="container">
      <h1>Página Principal</h1>

      {usuario ? (
        <section className="card">
          <p><strong>Nome:</strong> {usuario.nome}</p>
          <p><strong>Sobrenome:</strong> {usuario.sobrenome}</p>
          <p><strong>Data de nascimento:</strong> {usuario.dataNascimento}</p>
        </section>
      ) : (
        <p className="erro">Dados do usuário não encontrados no Firestore.</p>
      )}

      <button onClick={sair}>Sair</button>
    </main>
  );
}

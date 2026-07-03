import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase.js';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  async function entrar(event) {
    event.preventDefault();
    setMensagem('');

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigate('/principal');
    } catch (error) {
      setMensagem('Usuário não cadastrado ou senha incorreta.');
    }
  }

  return (
    <main className="container">
      <h1>Login</h1>

      <form onSubmit={entrar}>
        <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        <button type="submit">Acessar página Principal</button>
      </form>

      {mensagem && <p className="erro">{mensagem}</p>}
      <p>Não possui cadastro? <Link to="/cadastro">Cadastrar</Link></p>
    </main>
  );
}

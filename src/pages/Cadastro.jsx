import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase.js';

export default function Cadastro() {
  const navigate = useNavigate();
  const [mensagem, setMensagem] = useState('');
  const [form, setForm] = useState({
    email: '',
    senha: '',
    nome: '',
    sobrenome: '',
    dataNascimento: '',
  });

  function alterarCampo(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function cadastrar(event) {
    event.preventDefault();
    setMensagem('');

    try {
      const credencial = await createUserWithEmailAndPassword(auth, form.email, form.senha);
      const uid = credencial.user.uid;

      await setDoc(doc(db, 'usuarios', uid), {
        uid,
        email: form.email,
        nome: form.nome,
        sobrenome: form.sobrenome,
        dataNascimento: form.dataNascimento,
      });

      navigate('/principal');
    } catch (error) {
      setMensagem('Erro ao cadastrar. Verifique os dados informados.');
    }
  }

  return (
    <main className="container">
      <h1>Cadastro</h1>

      <form onSubmit={cadastrar}>
        <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={alterarCampo} required />
        <input name="senha" type="password" placeholder="Senha" value={form.senha} onChange={alterarCampo} required />
        <input name="nome" type="text" placeholder="Nome" value={form.nome} onChange={alterarCampo} required />
        <input name="sobrenome" type="text" placeholder="Sobrenome" value={form.sobrenome} onChange={alterarCampo} required />
        <input name="dataNascimento" type="date" value={form.dataNascimento} onChange={alterarCampo} required />
        <button type="submit">Cadastrar</button>
      </form>

      {mensagem && <p className="erro">{mensagem}</p>}
      <p>Já possui cadastro? <Link to="/login">Entrar</Link></p>
    </main>
  );
}

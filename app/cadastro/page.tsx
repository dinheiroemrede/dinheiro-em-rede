"use client";
import { useState } from "react";
import Link from "next/link";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";

export default function CadastroPage() {
  const [nome, setNome] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState("");

  async function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const usuario = username.trim().toLowerCase();
    if (!/^[a-z0-9_]{3,24}$/.test(usuario)) {
      setErro("Nome de usuário: 3 a 24 caracteres, só letras minúsculas, números e _.");
      return;
    }
    const { data, error } = await createClient().auth.signUp({
      email,
      password: senha,
      options: { data: { username: usuario, display_name: nome.trim() } },
    });
    if (error) {
      setErro(
        error.message.includes("already")
          ? "Este e-mail já tem conta. Faça login."
          : "Não foi possível cadastrar. Confira os dados e tente de novo."
      );
    } else if (data.session) {
      window.location.href = "/";
    } else {
      setOk("Conta criada! Confira seu e-mail para confirmar e depois faça login.");
    }
  }

  if (!supabaseConfigured())
    return <div className="card">O cadastro abre assim que o banco de dados for conectado (veja o README).</div>;

  return (
    <>
      <h1 className="page">Criar conta grátis</h1>
      <form className="card" onSubmit={cadastrar}>
        <label>Seu nome</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={60} />
        <label>Nome de usuário (sem espaços)</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="ex.: maria_mei" />
        <label>E-mail</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Senha (mínimo 6 caracteres)</label>
        <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required minLength={6} />
        {erro && <div className="error">{erro}</div>}
        {ok && <div className="ok">{ok}</div>}
        <button className="btn" type="submit">Criar conta</button>
        <p className="muted" style={{ marginTop: 12 }}>
          Já tem conta? <Link href="/login" style={{ color: "var(--accent)" }}>Entrar</Link>
        </p>
      </form>
    </>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await createClient().auth.signInWithPassword({ email, password: senha });
    if (error) setErro("E-mail ou senha incorretos.");
    else window.location.href = "/";
  }

  if (!supabaseConfigured())
    return <div className="card">O login abre assim que o banco de dados for conectado (veja o README).</div>;

  return (
    <>
      <h1 className="page">Entrar</h1>
      <form className="card" onSubmit={entrar}>
        <label>E-mail</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>Senha</label>
        <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        {erro && <div className="error">{erro}</div>}
        <button className="btn" type="submit">Entrar</button>
        <p className="muted" style={{ marginTop: 12 }}>
          Ainda não tem conta? <Link href="/cadastro" style={{ color: "var(--accent)" }}>Criar conta grátis</Link>
        </p>
      </form>
    </>
  );
}

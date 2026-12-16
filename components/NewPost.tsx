"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";

export default function NewPost() {
  const [meuId, setMeuId] = useState<string | null>(null);
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!supabaseConfigured()) return;
    createClient().auth.getUser().then(({ data }) => setMeuId(data.user?.id ?? null));
  }, []);

  if (!supabaseConfigured()) {
    return (
      <div className="card">
        <strong>Comunidade em preparação 🚧</strong>
        <p className="muted">
          O cadastro de membros abre assim que o banco de dados for conectado
          (veja o README do projeto). Enquanto isso, conheça os e-books na aba ao lado.
        </p>
      </div>
    );
  }

  if (!meuId) {
    return (
      <div className="card">
        <strong>Participe da conversa 💬</strong>
        <p className="muted" style={{ marginBottom: 12 }}>
          Crie sua conta gratuita para postar, curtir e comentar.
        </p>
        <Link href="/cadastro" className="btn">Criar conta grátis</Link>{" "}
        <Link href="/login" className="btn ghost">Já tenho conta</Link>
      </div>
    );
  }

  async function publicar(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    const { error } = await createClient()
      .from("posts")
      .insert({ author_id: meuId, content: texto.trim() });
    if (error) setErro("Não foi possível publicar. Tente de novo.");
    else window.location.reload();
  }

  return (
    <form className="card" onSubmit={publicar}>
      <label htmlFor="novo-post">Compartilhe uma dica, dúvida ou conquista</label>
      <textarea
        id="novo-post"
        rows={3}
        maxLength={1000}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Ex.: Como vocês organizam o dinheiro do MEI no fim do mês?"
      />
      {erro && <div className="error">{erro}</div>}
      <button className="btn" type="submit">Publicar</button>
    </form>
  );
}
